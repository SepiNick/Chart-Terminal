import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../broker-relay.js';

const token = 'qa-test-token-123456789012345678901';
const env = { BROKER_RELAY_TOKEN: token };
const req = (path, init = {}) => new Request('https://relay.example/testnet/' + path, init);

test('relay fails closed for anonymous, mainnet, withdrawal and OKX without the demo header', async () => {
  const headers = { 'x-ct-broker-token': token };
  assert.equal((await worker.fetch(req('testnet.binance.vision/api/v3/time'), env)).status, 401);
  assert.equal((await worker.fetch(req('api.binance.com/api/v3/account', { headers }), env)).status, 403);
  assert.equal((await worker.fetch(req('www.okx.com/api/v5/account/balance', { headers }), env)).status, 403);
  assert.equal((await worker.fetch(req('www.okx.com/api/v5/asset/withdrawal', {
    method: 'POST', headers: { ...headers, 'x-simulated-trading': '1' },
  }), env)).status, 403);
});

test('relay preserves signed query and request body and strips its own credentials', async t => {
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(String(url), 'https://api-testnet.bybit.com/v5/order/create?category=spot&encoded=%2B');
    assert.equal(init.redirect, 'manual');
    assert.equal(init.headers.get('x-bapi-sign'), 'demo-signature');
    assert.equal(init.headers.get('x-ct-broker-token'), null);
    assert.equal(init.headers.get('x-ct-broker-query'), null);
    assert.equal(init.headers.get('cookie'), null);
    assert.equal(await init.body.text(), '{"symbol":"BTCUSDT"}');
    return Response.json({ retCode: 0 });
  });
  const res = await worker.fetch(req('api-testnet.bybit.com/v5/order/create', {
    method: 'POST',
    headers: { 'x-ct-broker-token': token, 'x-ct-broker-query': '?category=spot&encoded=%2B', 'x-bapi-sign': 'demo-signature', cookie: 'local', 'content-type': 'application/json' },
    body: '{"symbol":"BTCUSDT"}',
  }), env);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'no-store');
});

test('OKX demo uses the documented API host and preserves signed account headers', async t => {
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(String(url), 'https://openapi.okx.com/api/v5/account/config');
    assert.equal(init.headers.get('x-simulated-trading'), '1');
    assert.equal(init.headers.get('ok-access-sign'), 'demo-signature');
    assert.equal(init.headers.get('x-ct-broker-token'), null);
    return Response.json({ code: '50111' }, { status: 401 });
  });
  const res = await worker.fetch(req('www.okx.com/api/v5/account/config', {
    headers: { 'x-ct-broker-token': token, 'x-simulated-trading': '1', 'ok-access-sign': 'demo-signature' },
  }), env);
  assert.equal(res.status, 401);
  assert.deepEqual(await res.json(), { code: '50111' });
});
