const providers = new Set([
  'query1.finance.yahoo.com', 'api.nobitex.ir', 'api.tgju.org', 'cdn.tsetmc.com',
]);

/** Route built-in public feeds. Local overrides and authenticated feeds retain their own transport. */
export function publicMarketFetch(url: string, init?: RequestInit): Promise<Response> {
  const origin = process.env.CT_MARKET_DATA_URL;
  if (!origin) return fetch(url, init);
  const target = new URL(url);
  const postStats = init?.method === 'POST' && target.hostname === 'api.nobitex.ir' && target.pathname === '/market/stats';
  if (!postStats && (init?.body || (init?.method && init.method !== 'GET'))) return fetch(url, init);
  if (target.protocol !== 'https:' || target.port || !providers.has(target.hostname)) return fetch(url, init);
  const relay = new URL(origin);
  if (relay.protocol !== 'https:' || relay.username || relay.password) return fetch(url, init);
  return fetch(`${relay.origin}/exchanges/${target.hostname}${target.pathname}${target.search}`, {
    ...(postStats ? { method: 'POST', body: init?.body, headers: { 'Content-Type': 'application/json' } } : {}),
    signal: init?.signal,
    redirect: 'error',
  });
}
