import { brokerTargetAllowed } from '../../market-data-worker/broker-policy.js';

export function brokerRelayConfig(env = process.env) {
  const url = env.CT_BROKER_RELAY_URL;
  const token = env.CT_BROKER_RELAY_TOKEN;
  if (!url && !token) return undefined;
  if (!url || !token || token.length < 32) throw Error('Configure both the broker relay URL and its private token');
  const origin = new URL(url);
  if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) {
    throw Error('Broker relay needs an HTTPS origin');
  }
  return { origin: origin.origin, token };
}

type BrokerRelayConfig = NonNullable<ReturnType<typeof brokerRelayConfig>>;

/** CCXT signs the original demo URL before this transport is called. Preserve the exact path, query and body. */
export function brokerRelayRequest(config: BrokerRelayConfig, url: string, method: string, headers: HeadersInit = {}) {
  const target = new URL(url);
  const out = new Headers(headers);
  if (!brokerTargetAllowed(target, method, out.get('x-simulated-trading') === '1')) {
    throw Error('Refused a non-demo broker request');
  }
  out.set('x-ct-broker-token', config.token);
  if (target.search) out.set('x-ct-broker-query', target.search);
  return { url: `${config.origin}/testnet/${target.hostname}${target.pathname}`, headers: Object.fromEntries(out) };
}
