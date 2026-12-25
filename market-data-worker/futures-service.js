import { fetchBinanceFutures, streamBinanceFutures } from './binance-tls.js';
import { futuresPaths, futuresStream, signedParam } from './futures-routes.js';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.search.length > 8192 ||
      [...url.searchParams.keys()].some(key => signedParam.test(key))) return new Response(null, { status: 400 });
    try {
      if (futuresPaths.has(url.pathname)) return await fetchBinanceFutures(url.pathname, url.search);
      if (!url.search && futuresStream.test(url.pathname) && request.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
        return await streamBinanceFutures(url.pathname.slice('/futures'.length));
      }
      return new Response(null, { status: 404 });
    } catch {
      return new Response(null, { status: 502 });
    }
  },
};
