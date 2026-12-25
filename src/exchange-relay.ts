import { relayBinanceFutures, relayOrigin } from './binance-data.ts';

interface PublicExchange {
  urls?: unknown;
  fetch?(url: string, method?: string, headers?: Record<string, string>, body?: string): Promise<unknown>;
  client?(url: string): unknown;
}

const streamed = new Set(['binanceusdm', 'bybit', 'okx', 'kraken', 'bitget']);

export function relaySupportsExchangeStreams(id: string, origin?: string): boolean {
  return !origin || streamed.has(id);
}

/** Install only on chart-data clients that do not hold exchange credentials. */
export function relayExchangeData(id: string, exchange: PublicExchange, origin = relayOrigin): void {
  if (!origin) return;
  const relay = new URL(origin);
  if (relay.protocol !== 'https:' || relay.username || relay.password) return;
  relayBinanceFutures(id, exchange.urls, relay.origin);

  const fetch = exchange.fetch?.bind(exchange);
  if (fetch) exchange.fetch = (url, method = 'GET', _headers, body) => {
    const target = new URL(url);
    if (target.origin === relay.origin) return fetch(target.href, method, undefined, body);
    if (target.protocol !== 'https:' || target.username || target.password || target.port) {
      return Promise.reject(new Error('Invalid public exchange URL'));
    }
    if (method === 'POST' && ['api.hyperliquid.xyz', 'trade.cex.io', 'api.derive.xyz', 'market-data.grvt.io'].includes(target.host)) {
      return fetch(`${relay.origin}/exchanges/${target.host}${target.pathname}`, 'POST', { 'Content-Type': 'text/plain' }, body ?? '{}');
    }
    if (method !== 'GET' || body) return Promise.reject(new Error('Market data relay accepts read-only exchange requests'));
    return fetch(`${relay.origin}/exchanges/${target.host}${target.pathname}${target.search}`, 'GET');
  };

  const client = exchange.client?.bind(exchange);
  if (!client || !streamed.has(id)) return;
  exchange.client = url => {
    const target = new URL(url);
    if (target.host === relay.host) return client(url);
    if (target.protocol !== 'wss:' || target.username || target.password || target.port || target.search || target.hash) {
      throw new Error('Invalid public exchange WebSocket URL');
    }
    return client(`${relay.origin.replace(/^https:/, 'wss:')}/exchanges/${target.host}${target.pathname}`);
  };
}
