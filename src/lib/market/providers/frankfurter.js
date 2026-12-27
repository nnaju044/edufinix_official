import { MARKET_CONFIG } from '../marketConfig';
import { createUnavailableItem, normalizeMarketItem } from '../marketNormalizer';

const PAIR_ENDPOINTS = [
  {
    symbol: 'USD/INR',
    url: 'https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR',
    rateKey: 'INR',
  },
  {
    symbol: 'EUR/USD',
    url: 'https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD',
    rateKey: 'USD',
  },
  {
    symbol: 'GBP/USD',
    url: 'https://api.frankfurter.dev/v1/latest?base=GBP&symbols=USD',
    rateKey: 'USD',
  },
];

/**
 * Frankfurter (ECB Reference Rates) adapter for Forex.
 * - Cost: Free, no API key required.
 * - Update frequency: Daily (~16:00 CET on ECB working days).
 * - Delay type: 'daily' (Daily Reference Rate, not live forex price).
 */
export async function fetchFrankfurterForex() {
  const metas = MARKET_CONFIG.symbols.forex;

  const results = await Promise.all(
    PAIR_ENDPOINTS.map(async (pair) => {
      const meta = metas.find((m) => m.symbol === pair.symbol);
      if (!meta) return null;

      try {
        const res = await fetch(pair.url, {
          signal: AbortSignal.timeout(MARKET_CONFIG.requestTimeoutMs),
          cache: 'no-store',
        });

        if (!res.ok) {
          throw new Error(`Frankfurter HTTP ${res.status}`);
        }

        const json = await res.json();
        const price = json?.rates?.[pair.rateKey];
        if (typeof price !== 'number' || !Number.isFinite(price)) {
          return createUnavailableItem(meta, 'ECB / Frankfurter (Daily Reference Rate)');
        }

        const timestamp = json.date
          ? new Date(`${json.date}T16:00:00Z`).toISOString()
          : new Date().toISOString();

        return normalizeMarketItem({
          symbol: meta.symbol,
          name: meta.name,
          price,
          change: null,
          changePercent: null,
          currency: meta.currency,
          timestamp,
          provider: `ECB / Frankfurter (${json.date || 'Daily Ref'})`,
          delayType: 'daily',
          status: 'delayed',
        });
      } catch {
        return createUnavailableItem(meta, 'ECB / Frankfurter (Daily Reference Rate)');
      }
    })
  );

  return results.filter(Boolean);
}
