// Only hosts used by the demo adapters may receive authenticated REST requests.
const paths = new Map([
  ['testnet.binance.vision', /^\/api\/v3\//],
  ['demo-api.binance.com', /^\/api\/v3\//],
  ['demo-fapi.binance.com', /^\/fapi\/v[123]\//],
  ['demo-dapi.binance.com', /^\/dapi\/v[12]\//],
  ['api-testnet.bybit.com', /^\/v5\//],
  ['www.okx.com', /^\/api\/v5\//],
  ['testnetapiv2.nobitex.ir', /^\/(?:users\/wallets\/list|market\/(?:stats|orders\/(?:list|status|add|update-status)|trades\/list))$/],
]);
const methods = new Set(['GET', 'POST', 'PUT', 'DELETE']);

export function brokerTargetAllowed(url, method, okxDemo) {
  const u = new URL(url);
  return u.protocol === 'https:' && !u.port && !u.username && !u.password && !u.hash &&
    methods.has(method) && !!paths.get(u.hostname)?.test(u.pathname) &&
    (u.hostname !== 'www.okx.com' || okxDemo) &&
    !/\b(?:withdraw[a-z-]*|transfer[a-z-]*)\b/i.test(decodeURIComponent(u.pathname));
}
