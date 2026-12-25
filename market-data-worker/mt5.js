const routes = new Set(['/symbols', '/bars', '/tick']);

async function matchesToken(actual, expected) {
  if (!actual || actual.length !== expected.length) return false;
  const enc = new TextEncoder();
  const hashes = await Promise.all([actual, expected].map(value => crypto.subtle.digest('SHA-256', enc.encode(value))));
  const a = new Uint8Array(hashes[0]);
  const b = new Uint8Array(hashes[1]);
  let different = 0;
  for (let i = 0; i < a.length; i++) different |= a[i] ^ b[i];
  return different === 0;
}

export async function mt5Market(request, url, env) {
  const path = url.pathname.slice('/mt5/market'.length);
  if (!routes.has(path)) return new Response('Route not found', { status: 404 });
  const { MT5_MARKET_ORIGIN, MT5_RELAY_TOKEN, MT5_ACCESS_CLIENT_ID, MT5_ACCESS_CLIENT_SECRET } = env;
  if (!MT5_MARKET_ORIGIN || !MT5_RELAY_TOKEN || !MT5_ACCESS_CLIENT_ID || !MT5_ACCESS_CLIENT_SECRET) {
    return new Response('MT5 market gateway is not configured', { status: 503 });
  }
  if (!await matchesToken(request.headers.get('x-ct-mt5-token'), MT5_RELAY_TOKEN)) {
    return new Response('Authentication required', { status: 401 });
  }
  try {
    const origin = new URL(MT5_MARKET_ORIGIN);
    if (origin.protocol !== 'https:' || origin.username || origin.password) throw new Error('Invalid origin');
    const target = new URL(path, origin);
    target.search = url.search;
    const result = await fetch(target, {
      redirect: 'manual',
      headers: {
        Accept: 'application/json',
        'CF-Access-Client-Id': MT5_ACCESS_CLIENT_ID,
        'CF-Access-Client-Secret': MT5_ACCESS_CLIENT_SECRET,
      },
    });
    if (!result.ok || !result.headers.get('content-type')?.includes('application/json')) {
      await result.body?.cancel();
      return new Response('MT5 market gateway rejected the request', { status: 502 });
    }
    return new Response(result.body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  } catch {
    return new Response('MT5 market gateway unavailable', { status: 502 });
  }
}
