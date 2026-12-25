import { createServer } from 'node:http';
import { timingSafeEqual } from 'node:crypto';
import { Readable } from 'node:stream';
import { WebSocket, WebSocketServer } from 'ws';
import { futuresPaths, futuresStream, signedParam } from './futures-routes.js';

const port = Number(process.env.CT_FUTURES_ORIGIN_PORT ?? 8791);
const token = Buffer.from(process.env.CT_FUTURES_ORIGIN_TOKEN ?? '');
if (token.length < 32) throw new Error('Set CT_FUTURES_ORIGIN_TOKEN to a private token of at least 32 bytes');

const permitted = request => {
  const supplied = Buffer.from(request.headers['x-ct-futures-token'] ?? '');
  return supplied.length === token.length && timingSafeEqual(supplied, token);
};
const local = 'http://127.0.0.1';
const requestUrl = url => {
  try { return new URL(url, local) } catch { return null }
};
const wsServer = new WebSocketServer({ noServer: true, maxPayload: 16_384 });
let httpInFlight = 0;
const server = createServer(async (req, res) => {
  if (!permitted(req)) { res.writeHead(401).end(); return }
  const url = requestUrl(req.url);
  if (!url || req.method !== 'GET' || !futuresPaths.has(url.pathname) || url.search.length > 8192 ||
    [...url.searchParams.keys()].some(key => signedParam.test(key))) {
    res.writeHead(404).end();
    return;
  }
  if (httpInFlight >= 32) { res.writeHead(503).end(); return }
  httpInFlight++;
  res.once('close', () => { httpInFlight-- });
  try {
    const target = new URL('https://fapi.binance.com');
    target.pathname = url.pathname;
    target.search = url.search;
    const upstream = await fetch(target, { redirect: 'manual', signal: AbortSignal.timeout(12_000), headers: { Accept: 'application/json' } });
    if (upstream.status >= 300 && upstream.status < 400) {
      await upstream.body?.cancel();
      res.writeHead(502).end();
      return;
    }
    const headers = { 'content-type': upstream.headers.get('content-type') ?? 'application/json' };
    const retry = upstream.headers.get('retry-after');
    if (retry) headers['retry-after'] = retry;
    res.writeHead(upstream.status, headers);
    if (upstream.body) {
      const body = Readable.fromWeb(upstream.body);
      body.on('error', () => res.destroy());
      res.once('close', () => body.destroy());
      body.pipe(res);
    } else res.end();
  } catch {
    if (!res.headersSent) res.writeHead(502);
    res.end();
  }
});

let opening = 0;
server.on('upgrade', (req, socket, head) => {
  const url = permitted(req) ? requestUrl(req.url) : null;
  if (!url || !!url.search || !futuresStream.test(url.pathname) || opening + wsServer.clients.size >= 32) {
    socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
    return;
  }
  const upstream = new WebSocket('wss://fstream.binance.com' + url.pathname.slice('/futures'.length), { handshakeTimeout: 10_000 });
  opening++;
  let attached = false;
  upstream.once('open', () => {
    opening--;
    attached = true;
    if (socket.destroyed) { upstream.close(); return }
    wsServer.handleUpgrade(req, socket, head, client => {
      client.on('message', data => {
        try {
          const message = JSON.parse(data.toString());
          if (['SUBSCRIBE', 'UNSUBSCRIBE', 'LIST_SUBSCRIPTIONS'].includes(message.method) && upstream.readyState === WebSocket.OPEN) {
            upstream.send(data.toString());
          }
        } catch { client.close(1007) }
      });
      upstream.on('message', (data, binary) => {
        if (client.readyState === WebSocket.OPEN) client.send(data, { binary });
      });
      client.on('error', () => upstream.terminate());
      client.once('close', () => upstream.close());
      upstream.once('close', () => client.close());
      upstream.on('error', () => client.close(1011));
    });
  });
  upstream.once('error', () => {
    if (!attached && !socket.destroyed) socket.end('HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\n\r\n');
  });
  upstream.once('close', () => { if (!attached) opening-- });
  socket.on('error', () => upstream.terminate());
  socket.once('close', () => upstream.close());
});
server.listen(port, '127.0.0.1', () => console.log(`Public USD-M market origin listening on loopback port ${port}`));
