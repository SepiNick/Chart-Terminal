import assert from 'node:assert/strict';
import { test } from 'node:test';
import { brokerRelayConfig, brokerRelayRequest } from './relay.ts';

test('broker relay config fails closed when incomplete or not HTTPS', () => {
  assert.equal(brokerRelayConfig({}), undefined);
  assert.throws(() => brokerRelayConfig({ CT_BROKER_RELAY_URL: 'https://relay.example' }));
  assert.throws(() => brokerRelayConfig({ CT_BROKER_RELAY_URL: 'http://relay.example', CT_BROKER_RELAY_TOKEN: 'x'.repeat(40) }));
});

test('signed URLs are carried without reserialization and production hosts are refused', () => {
  const relay = { origin: 'https://relay.example', token: 'x'.repeat(40) };
  const result = brokerRelayRequest(relay, 'https://demo-fapi.binance.com/fapi/v1/order?symbol=BTCUSDT&signature=a%2Bb', 'POST');
  assert.equal(result.url, 'https://relay.example/testnet/demo-fapi.binance.com/fapi/v1/order');
  assert.equal(result.headers['x-ct-broker-query'], '?symbol=BTCUSDT&signature=a%2Bb');
  assert.equal(result.headers['x-ct-broker-token'], relay.token);
  assert.throws(() => brokerRelayRequest(relay, 'https://fapi.binance.com/fapi/v1/order', 'POST'));
});
