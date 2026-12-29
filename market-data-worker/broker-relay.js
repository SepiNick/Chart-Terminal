import { brokerTargetAllowed } from './broker-policy.js';

const credentials = [
  'authorization', 'content-type', 'accept', 'x-mbx-apikey',
  'x-bapi-api-key', 'x-bapi-sign', 'x-bapi-sign-type', 'x-bapi-timestamp', 'x-bapi-recv-window',
  'ok-access-key', 'ok-access-sign', 'ok-access-timestamp', 'ok-access-passphrase', 'x-simulated-trading',
];
const noCache = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const failure = (status, error) => Response.json({ error }, { status, headers: noCache });
const directTlsHosts = new Set(['testnet.binance.vision', 'demo-fapi.binance.com']);

async function sameToken(value, secret) {
  if (!value || value.length !== secret.length) return false;
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([value, secret].map(s => crypto.subtle.digest('SHA-256', encoder.encode(s))));
  const left = new Uint8Array(a), right = new Uint8Array(b);
  let different = 0;
  for (let i = 0; i < left.length; i++) different |= left[i] ^ right[i];
  return different === 0;
}

async function limitedBody(stream) {
  if (!stream) return undefined;
  const reader = stream.getReader(), chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return new Blob(chunks);
      size += value.byteLength;
      if (size > 64 * 1024) {
        await reader.cancel();
        throw new RangeError('Broker body too large');
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock() }
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === '/health' && request.method === 'GET') return Response.json({ ok: true }, { headers: noCache });
    const secret = env.BROKER_RELAY_TOKEN;
    if (!secret || secret.length < 32) return failure(503, 'Broker relay is unconfigured');
    if (!await sameToken(request.headers.get('x-ct-broker-token'), secret)) return failure(401, 'Broker relay authentication required');
    const route = /^\/testnet\/([a-z0-9.-]+)(\/.*)$/.exec(url.pathname);
    const query = request.headers.get('x-ct-broker-query') ?? '';
    if (!route || url.search || (query && !query.startsWith('?')) || query.length > 8192) return failure(404, 'Unknown broker route');

    try {
      const [, host, path] = route;
      const selected = new URL(`https://${host}`);
      selected.pathname = path;
      selected.search = query;
      const okxDemo = request.headers.get('x-simulated-trading') === '1';
      if (selected.hostname !== host || !brokerTargetAllowed(selected, request.method, okxDemo)) {
        return failure(403, 'Only demo broker routes are permitted');
      }

      const headers = new Headers();
      for (const key of credentials) {
        const value = request.headers.get(key);
        if (value) headers.set(key, value);
      }
      const body = await limitedBody(request.body);
      if (host === 'www.okx.com') selected.hostname = 'openapi.okx.com';
      // Pick one transport before sending. Retrying a signed order on another path could send it twice.
      const upstream = directTlsHosts.has(host)
        ? await (await import('./binance-tls.js')).fetchTlsResponse(
          host, selected.pathname, selected.search, request.method, headers,
          body ? new Uint8Array(await body.arrayBuffer()) : undefined,
        )
        : await fetch(selected, { method: request.method, headers, body, redirect: 'manual', signal: AbortSignal.timeout(12_000) });
      if ((upstream.status >= 300 && upstream.status < 400) || !upstream.headers.get('content-type')?.includes('json')) {
        await upstream.body?.cancel();
        return failure(502, 'Demo exchange returned a non-API response');
      }
      const responseHeaders = new Headers(noCache);
      responseHeaders.set('Content-Type', 'application/json');
      const retry = upstream.headers.get('retry-after');
      if (retry) responseHeaders.set('Retry-After', retry);
      return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
    } catch (error) {
      return error instanceof RangeError ? failure(413, 'Broker payload too large') : failure(502, 'Demo exchange unavailable');
    }
  },
};
