import exchangeHosts from './exchange-hosts.json' with { type: 'json' };
import { mt5Market } from './mt5.js';
import { futuresPaths, futuresStream, signedParam } from './futures-routes.js';

const api = 'https://data-api.binance.vision';
const stream = 'https://data-stream.binance.vision';
const publicPaths = new Set([
  '/api/v3/klines', '/api/v3/ticker/24hr', '/api/v3/ticker/price',
  '/api/v3/aggTrades', '/api/v3/depth',
]);
const cors = { 'Access-Control-Allow-Origin': '*' };
const singleStream = /^\/ws\/[a-z0-9]{1,30}@(kline_\d{1,2}[smhdwM]|aggTrade|depth@100ms)$/;
const miniTickerStreams = /^[a-z0-9]{1,30}@miniTicker(?:\/[a-z0-9]{1,30}@miniTicker)*$/;
const allowedHosts = new Set(exchangeHosts);
const otherPublicFeeds = {
  'query1.finance.yahoo.com': /^\/v8\/finance\/chart\/[^/]+$/,
  'api.nobitex.ir': /^\/(market|v2\/orderbook|v2\/trades)\//,
  'api.tgju.org': /^\/v1\//,
  'cdn.tsetmc.com': /^\/api\//,
};
const exchangeRoute = /^\/exchanges\/([a-z0-9.-]+)(\/.*)$/;
const futuresArchive = /^\/futures\/archive\/([A-Z0-9]{1,30})\/(1m|3m|5m|15m|30m|1h|2h|4h|6h|8h|12h|1d|3d|1w|1M)\/(\d{4}-\d{2}-\d{2}|\d{4}-\d{2})\.zip$/;
const livePaths = {
  'stream.bybit.com': /^\/v5\/public\/(spot|inverse|linear|option)$/,
  'ws.okx.com': /^\/ws\/v5\/(public|business)$/,
  'ws.kraken.com': /^\/(?:v2)?$/,
  'ws.bitget.com': /^\/v[23]\/ws\/public$/,
};

const hyperliquidReads = new Set([
  'meta', 'spotMeta', 'metaAndAssetCtxs', 'spotMetaAndAssetCtxs', 'allMids',
  'candleSnapshot', 'l2Book', 'recentTrades', 'fundingHistory', 'perpDexs',
]);
const publicPostPaths = new Set([
  ...['get_pairs_info', 'get_currencies_info', 'get_processing_info', 'get_server_time', 'get_ticker', 'get_trade_history', 'get_order_book', 'get_candles']
    .map(path => `/exchanges/trade.cex.io/api/spot/rest-public/${path}`),
  ...['get_all_currencies', 'get_all_instruments', 'get_all_live_instruments', 'get_ticker', 'get_tickers', 'get_index_chart_data',
    'get_tradingview_chart_data', 'get_trade_history', 'get_funding_rate_history', 'get_liquidation_history']
    .map(path => `/exchanges/api.derive.xyz/v3/public/${path}`),
  ...['instrument', 'all_instruments', 'instruments', 'currency', 'mini', 'ticker', 'book', 'trade', 'trade_history', 'kline', 'funding', 'supported_assets']
    .map(path => `/exchanges/market-data.grvt.io/full/v1/${path}`),
]);

async function readJsonBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4096) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function exchangeJson(res) {
  const headers = new Headers(cors);
  headers.set('Content-Type', 'application/json');
  headers.set('X-Content-Type-Options', 'nosniff');
  const retry = res.headers.get('Retry-After');
  if (retry) headers.set('Retry-After', retry);
  return new Response(res.body, { status: res.status, headers });
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const hyperliquid = url.pathname === '/exchanges/api.hyperliquid.xyz/info';
    const nobitex = url.pathname === '/exchanges/api.nobitex.ir/market/stats';
    const isPost = request.method === 'POST' && (hyperliquid || nobitex || publicPostPaths.has(url.pathname)) && !url.search;
    if (request.method !== 'GET' && !isPost) return new Response('Method not allowed', { status: 405, headers: cors });
    if (url.search.length > 8192) return new Response('Query too long', { status: 414, headers: cors });
    if (url.pathname === '/health' && !url.search) return Response.json({ ok: true }, { headers: cors });
    if (url.pathname.startsWith('/mt5/market/')) return mt5Market(request, url, env);

    const archive = futuresArchive.exec(url.pathname);
    if (archive && !url.search) {
      const [, symbol, interval, date] = archive;
      const period = date.length === 7 ? 'monthly' : 'daily';
      const target = `https://data.binance.vision/data/futures/um/${period}/klines/${symbol}/${interval}/${symbol}-${interval}-${date}.zip`;
      try {
        const upstream = await fetch(target, { redirect: 'manual' });
        if (upstream.ok) {
          return new Response(upstream.body, { headers: { ...cors, 'Content-Type': 'application/zip', 'X-Content-Type-Options': 'nosniff' } });
        }
        if (upstream.status === 404) return new Response('Archive file unavailable', { status: 404, headers: cors });
      } catch {
        // The official archive could not be contacted.
      }
      return new Response('Archive unavailable', { status: 502, headers: cors });
    }

    const exchange = exchangeRoute.exec(url.pathname);
    if (exchange) {
      const [, host, path] = exchange;
      const ws = request.headers.get('Upgrade')?.toLowerCase() === 'websocket';
      const publicFeed = Object.hasOwn(otherPublicFeeds, host) && otherPublicFeeds[host].test(path);
      if (ws ? !Object.hasOwn(livePaths, host) || !livePaths[host].test(path) || url.search
        : (!allowedHosts.has(host) && !publicFeed) || [...url.searchParams.keys()].some(key => signedParam.test(key))) {
        return new Response('Route not found', { status: 404, headers: cors });
      }
      const target = new URL(`https://${host}`);
      target.pathname = path;
      target.search = url.search;
      try {
        const headers = ws ? { Upgrade: 'websocket' } : { Accept: 'application/json' };
        if (host === 'query1.finance.yahoo.com') headers['User-Agent'] = 'Mozilla/5.0';
        if (host === 'cdn.tsetmc.com') headers.Referer = 'https://main.tsetmc.com/';
        let body;
        if (isPost) {
          const parsed = await readJsonBody(request);
          let valid = parsed && typeof parsed === 'object' && !Array.isArray(parsed);
          if (hyperliquid) valid = hyperliquidReads.has(parsed?.type);
          if (nobitex) valid = typeof parsed?.srcCurrency === 'string' && typeof parsed?.dstCurrency === 'string' &&
            /^[a-z0-9,]+$/i.test(parsed.srcCurrency) && /^[a-z0-9,]+$/i.test(parsed.dstCurrency);
          if (!valid) return new Response('Read-only market data request required', { status: 400, headers: cors });
          body = JSON.stringify(nobitex ? { srcCurrency: parsed.srcCurrency, dstCurrency: parsed.dstCurrency } : parsed);
          headers['Content-Type'] = 'application/json';
        }
        const upstream = await fetch(target, { redirect: 'manual', method: request.method, headers, body });
        if (ws && upstream.webSocket) return upstream;
        if (!ws && (upstream.status < 300 || upstream.status >= 400)) return exchangeJson(upstream);
      } catch {
        // The configured exchange could not be contacted.
      }
      return new Response('Market data unavailable', { status: 502, headers: cors });
    }

    const spotStream = (singleStream.test(url.pathname) && !url.search) ||
      (url.pathname === '/stream' && url.searchParams.size === 1 &&
       miniTickerStreams.test(url.searchParams.get('streams') ?? ''));
    const futureStream = !url.search && futuresStream.test(url.pathname);
    const isStream = spotStream || futureStream;
    let targetOrigin;
    if (publicPaths.has(url.pathname)) targetOrigin = api;
    else if (futuresPaths.has(url.pathname)) targetOrigin = 'https://fapi.binance.com';
    else if (spotStream) targetOrigin = stream;
    else if (futureStream) targetOrigin = 'https://fstream.binance.com';
    else return new Response('Route not found', { status: 404, headers: cors });
    const futures = futureStream || futuresPaths.has(url.pathname);
    if (futures && [...url.searchParams.keys()].some(key => signedParam.test(key))) {
      return new Response('Public market parameters required', { status: 400, headers: cors });
    }
    if (isStream && request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
      return new Response('WebSocket required', { status: 426, headers: cors });
    }

    const target = new URL(targetOrigin);
    target.pathname = futureStream ? url.pathname.slice('/futures'.length) : url.pathname;
    target.search = url.search;
    try {
      const forward = {
        redirect: 'manual',
        headers: isStream ? { Upgrade: 'websocket' } : { Accept: 'application/json' },
      };
      // When configured, this origin uses its own network connection to the public exchange.
      // Keep the tunnel credentials at the Worker and never forward client credentials.
      let upstream;
      if (futures && env.FUTURES_DIRECT) {
        try {
          upstream = await env.FUTURES_DIRECT.fetch(new Request(url, forward));
          const refused = futureStream ? !upstream.webSocket
            : [403, 404, 451].includes(upstream.status) || upstream.status >= 500;
          if (refused) {
            await upstream.body?.cancel();
            upstream = undefined;
          }
        } catch {
          // Other configured public transports may still be reachable.
        }
      }
      if (!upstream && futures && env.FUTURES_UPSTREAM_ORIGIN && env.FUTURES_UPSTREAM_TOKEN) {
        const origin = new URL(env.FUTURES_UPSTREAM_ORIGIN);
        if (origin.protocol !== 'https:' || origin.username || origin.password) throw new Error('Invalid futures origin');
        origin.pathname = url.pathname;
        origin.search = url.search;
        try {
          upstream = await fetch(origin, { ...forward, headers: { ...forward.headers, 'x-ct-futures-token': env.FUTURES_UPSTREAM_TOKEN } });
          if (isStream ? !upstream.webSocket : !upstream.ok) {
            await upstream.body?.cancel();
            upstream = undefined;
          }
        } catch {
          upstream = undefined;
        }
      }
      upstream ??= await fetch(target, forward);
      if (targetOrigin === api && [403, 451].includes(upstream.status)) {
        await upstream.body?.cancel();
        const fallback = new URL('https://api-gcp.binance.com');
        fallback.pathname = target.pathname;
        fallback.search = target.search;
        upstream = await fetch(fallback, { redirect: 'manual', headers: { Accept: 'application/json' } });
      }
      if (targetOrigin === 'https://fapi.binance.com' && [403, 451].includes(upstream.status)) {
        await upstream.body?.cancel();
        const fallback = new URL('https://www.binance.com');
        fallback.pathname = target.pathname;
        fallback.search = target.search;
        upstream = await fetch(fallback, { redirect: 'manual', headers: { Accept: 'application/json' } });
      }
      if (isStream && upstream.webSocket) return upstream;
      if (isStream || upstream.status >= 300 && upstream.status < 400) {
        return new Response('Market data unavailable', { status: 502, headers: cors });
      }
      const headers = new Headers(cors);
      for (const name of ['Content-Type', 'Retry-After']) {
        const value = upstream.headers.get(name);
        if (value) headers.set(name, value);
      }
      return new Response(upstream.body, { status: upstream.status, headers });
    } catch {
      return new Response('Market data unavailable', { status: 502, headers: cors });
    }
  },
};
