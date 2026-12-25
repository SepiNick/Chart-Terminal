import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../index.js';

const request = (path, init) => new Request(`https://relay.example${path}`, init);

test('futures relay submits public requests to the private service without forwarding client credentials', async () => {
  const res = await worker.fetch(request('/fapi/v1/klines?symbol=BTCUSDT&interval=1m', {
    headers: { Authorization: 'Bearer test', Cookie: 'session=test' },
  }), {
    FUTURES_DIRECT: {
      async fetch(req) {
        assert.equal(new URL(req.url).pathname, '/fapi/v1/klines');
        assert.equal(req.method, 'GET');
        assert.equal(req.headers.get('authorization'), null);
        assert.equal(req.headers.get('cookie'), null);
        return Response.json([[123, '1.0']]);
      },
    },
  });
  assert.equal(res.headers.get('access-control-allow-origin'), '*');
  assert.deepEqual(await res.json(), [[123, '1.0']]);
});

test('futures WebSocket upgrade is passed back directly and signed requests are refused', async () => {
  let calls = 0;
  const upstream = { webSocket: {} };
  const env = {
    FUTURES_DIRECT: {
      async fetch(req) {
        calls++;
        assert.equal(req.headers.get('upgrade'), 'websocket');
        return upstream;
      },
    },
  };
  const rejected = await worker.fetch(request('/fapi/v1/klines?signature=test'), env);
  assert.equal(rejected.status, 400);
  assert.equal((await worker.fetch(request('/fapi/v1/order'), env)).status, 404);
  const upgraded = await worker.fetch(request('/futures/market/ws', { headers: { Upgrade: 'websocket' } }), env);
  assert.equal(upgraded, upstream);
  assert.equal(calls, 1);
});
