import { MARKET_CONFIG } from '../marketConfig';
import { createUnavailableItem, normalizeMarketItem } from '../marketNormalizer';

/**
 * CoinGecko Public API adapter for BTC/USD.
 * - Cost: Free public tier (no API key required; optional COINGECKO_API_KEY supported).
 * - Rate limit: Protected by 60s server-side cache.
 */
export async function fetchCoinGeckoCrypto() {
  const commercialApproved = process.env.COINGECKO_COMMERCIAL_APPROVED === 'true';
  const apiKey = process.env.COINGECKO_API_KEY;
  const metas = MARKET_CONFIG.symbols.crypto;

  if (!commercialApproved) {
    return metas.map((meta) =>
      createUnavailableItem(meta, 'CoinGecko (Pending Commercial Approval)')
    );
  }

  try {
    const ids = metas.map((m) => m.providerSymbol).join(',');
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(
      ids
    )}&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true`;

    const headers = apiKey ? { 'x-cg-demo-api-key': apiKey } : {};

    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(MARKET_CONFIG.requestTimeoutMs),
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`CoinGecko HTTP ${res.status}`);
    }

    const json = await res.json();

    return metas.map((meta) => {
      const entry = json[meta.providerSymbol];
      if (!entry || typeof entry.usd !== 'number') {
        return createUnavailableItem(meta, 'CoinGecko');
      }

      const price = entry.usd;
      const changePercent =
        typeof entry.usd_24h_change === 'number' ? entry.usd_24h_change : null;
      const change =
        changePercent !== null ? (price * changePercent) / 100 : null;
      const timestamp = entry.last_updated_at
        ? new Date(entry.last_updated_at * 1000).toISOString()
        : new Date().toISOString();

      return normalizeMarketItem({
        symbol: meta.symbol,
        name: meta.name,
        price,
        change,
        changePercent,
        currency: meta.currency,
        timestamp,
        provider: 'CoinGecko',
        delayType: 'delayed',
        status: 'delayed',
      });
    });
  } catch {
    return metas.map((meta) => createUnavailableItem(meta, 'CoinGecko'));
  }
}
