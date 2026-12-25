// The optional relay serves the same public Binance HTTP and WebSocket paths.
const configuredRelay = import.meta.env?.VITE_MARKET_DATA_URL as string | undefined;
export const relayOrigin = (() => {
  if (!configuredRelay) return undefined;
  const url = new URL(configuredRelay);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('VITE_MARKET_DATA_URL must be an HTTPS origin');
  }
  return url.origin;
})();

export const binanceApi = relayOrigin ? `${relayOrigin}/api/v3` : 'https://data-api.binance.vision/api/v3';
export const binanceSocket = relayOrigin ? relayOrigin.replace(/^https:/, 'wss:') : 'wss://data-stream.binance.vision';

/** Call only on the unauthenticated exchanges that supply the chart. */
export function relayBinanceFutures(
  exchangeId: string, urls: unknown, origin = relayOrigin,
): void {
  if (exchangeId !== 'binanceusdm' || !origin) return;
  const relay = new URL(origin);
  if (relay.protocol !== 'https:' || relay.username || relay.password) return;
  const api = (urls as { api?: Record<string, unknown> } | undefined)?.api;
  if (!api) return;
  api.fapiPublic = `${relay.origin}/fapi/v1`;
  api.fapiPublicV2 = `${relay.origin}/fapi/v2`;
  const sockets = api.ws as Record<string, string> | undefined;
  if (sockets?.future) sockets.future = `${relay.origin.replace(/^https:/, 'wss:')}/futures/ws`;
}
