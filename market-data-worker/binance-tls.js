import { connect } from 'cloudflare:sockets';
import { Buffer } from 'node:buffer';
import { createHash, randomBytes } from 'node:crypto';
import { Duplex } from 'node:stream';
import { HTTPParser } from 'http-parser-js';
import { Receiver, Sender } from './node_modules/ws/wrapper.mjs';

const HEADER_LIMIT = 32 * 1024;
const BODY_LIMIT = 4 * 1024 * 1024;
const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const API = 'fapi.binance.com';
const STREAM = 'fstream.binance.com';

function openSocket(host) {
  const socket = connect({ hostname: host, port: 443 }, { secureTransport: 'on' });
  const close = () => { void socket.close().catch(() => {}) };
  void socket.closed.catch(() => {});
  const timeout = setTimeout(close, 12_000);
  return { socket, close, clear: () => clearTimeout(timeout) };
}

async function writeRequest(socket, host, target, headers, method = 'GET', body) {
  if (!target.startsWith('/') || /[\s\u0000-\u001f]/.test(target)) throw new Error('Bad Binance request target');
  if (!['GET', 'POST', 'PUT', 'DELETE'].includes(method)) throw new Error('Unsupported request method');
  await socket.opened;
  const writer = socket.writable.getWriter();
  try {
    const lines = body ? [...headers, `Content-Length: ${body.byteLength}`] : headers;
    await writer.write(Buffer.from(
      `${method} ${target} HTTP/1.1\r\nHost: ${host}\r\n${lines.join('\r\n')}\r\n\r\n`,
    ));
    if (body?.byteLength) await writer.write(body);
  } finally {
    writer.releaseLock();
  }
}

export async function fetchTlsResponse(host, path, query, method = 'GET', requestHeaders = new Headers(), body) {
  const conn = openSocket(host);
  const parser = new HTTPParser(HTTPParser.RESPONSE);
  parser.maxHeaderSize = HEADER_LIMIT;
  let status = 0, headers = new Headers(), complete = false, size = 0;
  const chunks = [];
  parser[HTTPParser.kOnHeadersComplete] = info => {
    status = info.statusCode;
    headers = new Headers();
    for (let i = 0; i < info.headers.length; i += 2) headers.append(info.headers[i], info.headers[i + 1]);
  };
  parser[HTTPParser.kOnBody] = (chunk, offset, length) => {
    size += length;
    if (size > BODY_LIMIT) throw new Error('Binance response too large');
    chunks.push(chunk.subarray(offset, offset + length));
  };
  parser[HTTPParser.kOnMessageComplete] = () => { complete = true };
  try {
    const headersForWire = [...requestHeaders].filter(([key]) => !['accept-encoding', 'connection', 'content-length', 'host'].includes(key));
    if (!requestHeaders.has('accept')) headersForWire.push(['accept', 'application/json']);
    await writeRequest(conn.socket, host, path + query, [
      'Accept-Encoding: identity', 'Connection: close', ...headersForWire.map(([key, value]) => `${key}: ${value}`),
    ], method, body);
    const reader = conn.socket.readable.getReader();
    try {
      while (!complete) {
        const { done, value } = await reader.read();
        if (done) {
          const error = parser.finish();
          if (error) throw error;
          break;
        }
        const result = parser.execute(Buffer.from(value));
        if (result instanceof Error) throw result;
      }
    } finally { reader.releaseLock() }
    if (!complete || status < 200 || status > 599) throw new Error('Incomplete Binance response');
    if (status >= 300 && status < 400) return new Response(null, { status: 502 });
    const responseHeaders = new Headers();
    for (const key of ['Content-Type', 'Retry-After']) {
      const value = headers.get(key);
      if (value) responseHeaders.set(key, value);
    }
    const encoding = headers.get('Content-Encoding');
    let responseBody = size ? new Blob(chunks).stream() : null;
    if (responseBody && encoding && encoding !== 'identity') {
      if (encoding !== 'gzip' && encoding !== 'deflate') throw new Error('Unsupported Binance encoding');
      responseBody = responseBody.pipeThrough(new DecompressionStream(encoding));
    }
    return new Response(responseBody, { status, headers: responseHeaders });
  } finally { conn.clear(); conn.close() }
}

export const fetchBinanceFutures = (path, query) => fetchTlsResponse(API, path, query);

async function websocketHead(socket, key) {
  const reader = socket.readable.getReader();
  let chunk = Buffer.alloc(0);
  try {
    for (;;) {
      const next = await reader.read();
      if (next.done) throw new Error('Binance closed the handshake');
      chunk = Buffer.concat([chunk, next.value]);
      const boundary = chunk.indexOf('\r\n\r\n');
      if (boundary < 0 && chunk.length <= HEADER_LIMIT) continue;
      if (boundary < 0 || boundary > HEADER_LIMIT) throw new Error('Binance handshake headers too large');
      const [status, ...lines] = chunk.subarray(0, boundary).toString('ascii').split('\r\n');
      const headers = new Headers();
      for (const line of lines) {
        const colon = line.indexOf(':');
        if (colon < 1) throw new Error('Invalid Binance handshake header');
        headers.append(line.slice(0, colon).trim(), line.slice(colon + 1).trim());
      }
      const accept = createHash('sha1').update(key + WS_GUID).digest('base64');
      if (!/^HTTP\/1\.1 101(?: |$)/.test(status) ||
        headers.get('upgrade')?.toLowerCase() !== 'websocket' ||
        !headers.get('connection')?.toLowerCase().split(/\s*,\s*/).includes('upgrade') ||
        headers.get('sec-websocket-accept') !== accept ||
        headers.has('sec-websocket-extensions') || headers.has('sec-websocket-protocol')) {
        throw new Error('Binance rejected the WebSocket handshake');
      }
      return chunk.subarray(boundary + 4);
    }
  } finally { reader.releaseLock() }
}

export async function streamBinanceFutures(path) {
  const conn = openSocket(STREAM);
  try {
    const key = randomBytes(16).toString('base64');
    await writeRequest(conn.socket, STREAM, path, [
      'Connection: Upgrade', 'Upgrade: websocket', 'Sec-WebSocket-Version: 13', `Sec-WebSocket-Key: ${key}`,
    ]);
    const head = await websocketHead(conn.socket, key);
    const upstream = Duplex.fromWeb({ readable: conn.socket.readable, writable: conn.socket.writable });
    const [client, downstream] = Object.values(new WebSocketPair());
    const receiver = new Receiver({ isServer: false, maxPayload: BODY_LIMIT });
    const sender = new Sender(upstream);
    downstream.accept();
    let closed = false;
    const stop = (code = 1011) => {
      if (closed) return;
      closed = true;
      upstream.destroy();
      conn.close();
      try { downstream.close(code) } catch { /* The client disconnected first. */ }
    };
    const sent = error => { if (error) stop() };
    upstream.on('error', () => stop());
    upstream.on('close', () => stop());
    receiver.on('error', () => stop());
    receiver.on('conclude', () => stop(1000));
    receiver.on('ping', payload => sender.pong(payload, true, sent));
    receiver.on('message', (payload, binary) => {
      if (closed) return;
      try { downstream.send(binary ? new Uint8Array(payload) : payload.toString('utf8')) } catch { stop() }
    });
    downstream.addEventListener('message', ({ data }) => {
      if (closed || typeof data !== 'string' || data.length > 16_384) return;
      try {
        const message = JSON.parse(data);
        if (!['SUBSCRIBE', 'UNSUBSCRIBE', 'LIST_SUBSCRIPTIONS'].includes(message?.method)) return;
        sender.send(data, { binary: false, compress: false, fin: true, mask: true }, sent);
      } catch { stop(1007) }
    });
    downstream.addEventListener('close', () => stop(1000));
    downstream.addEventListener('error', () => stop());
    if (head.length) receiver.write(head);
    upstream.pipe(receiver);
    return new Response(null, { status: 101, webSocket: client });
  } catch (error) {
    conn.close();
    throw error;
  } finally { conn.clear() }
}
