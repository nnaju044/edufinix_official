import { MARKET_CONFIG } from '../marketConfig';
import { createUnavailableItem, normalizeMarketItem } from '../marketNormalizer';

const SIFTINGIO_SYMBOLS = [
  { symbol: 'EUR/USD', apiSymbol: 'EURUSD', name: 'Euro / US Dollar', currency: 'USD' },
  { symbol: 'GBP/USD', apiSymbol: 'GBPUSD', name: 'British Pound / US Dollar', currency: 'USD' },
  { symbol: 'USD/JPY', apiSymbol: 'USDJPY', name: 'US Dollar / Japanese Yen', currency: 'JPY' },
  { symbol: 'USD/CHF', apiSymbol: 'USDCHF', name: 'US Dollar / Swiss Franc', currency: 'CHF' },
  { symbol: 'AUD/USD', apiSymbol: 'AUDUSD', name: 'Australian Dollar / US Dollar', currency: 'USD' },
];

/**
 * SiftingIO REST adapter for Forex quotes.
 * Endpoint: https://api.sifting.io/v1/last/quote/forex/{SYMBOL}
 * Requires SIFTINGIO_API_KEY on the server.
 * Note: Free plan is for testing/internal use unless written public display permission is granted.
 */
export async function fetchSiftingIORestQuote(meta) {
  const apiKey = process.env.SIFTINGIO_API_KEY;
  if (!apiKey) {
    return createUnavailableItem(meta, 'SiftingIO (API Key Missing)');
  }

  const url = `https://api.sifting.io/v1/last/quote/forex/${encodeURIComponent(meta.apiSymbol)}`;

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'x-api-key': apiKey,
      },
      signal: AbortSignal.timeout(MARKET_CONFIG.requestTimeoutMs),
      cache: 'no-store',
    });

    if (!res.ok) {
      return createUnavailableItem(meta, `SiftingIO (HTTP ${res.status})`);
    }

    const json = await res.json();
    const bid = Number.parseFloat(json?.b ?? json?.bid);
    const ask = Number.parseFloat(json?.a ?? json?.ask);

    if (!Number.isFinite(bid) || !Number.isFinite(ask)) {
      return createUnavailableItem(meta, 'SiftingIO (Malformed Quote)');
    }

    const midpoint = (bid + ask) / 2;
    const rawTs = json?.t ?? json?.timestamp;
    const timestamp = rawTs ? new Date(rawTs).toISOString() : new Date().toISOString();

    return {
      ...normalizeMarketItem({
        symbol: meta.symbol,
        name: meta.name,
        price: midpoint,
        change: null,
        changePercent: null,
        currency: meta.currency,
        timestamp,
        provider: 'SiftingIO',
        delayType: 'realtime',
        status: 'live',
      }),
      bid,
      ask,
      midpoint,
    };
  } catch {
    return createUnavailableItem(meta, 'SiftingIO (Network Error)');
  }
}

export async function fetchSiftingIOForex() {
  const results = await Promise.all(SIFTINGIO_SYMBOLS.map(fetchSiftingIORestQuote));
  return results;
}
