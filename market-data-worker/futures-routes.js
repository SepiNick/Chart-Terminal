export const futuresPaths = new Set([
  '/fapi/v1/exchangeInfo', '/fapi/v1/klines', '/fapi/v1/aggTrades',
  '/fapi/v1/trades', '/fapi/v1/depth', '/fapi/v1/ticker/24hr',
  '/fapi/v1/ticker/price', '/fapi/v2/ticker/price', '/fapi/v1/ticker/bookTicker',
  '/fapi/v1/time', '/fapi/v1/ping',
]);

export const futuresStream = /^\/futures\/(public|market)\/ws(?:\/\d+)?$/;
export const signedParam = /^(api[_-]?key|access[_-]?key|access[_-]?token|secret|signature|listen[_-]?key|passphrase)$/i;
