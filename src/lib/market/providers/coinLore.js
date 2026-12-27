import { MARKET_CONFIG } from '../marketConfig';
import { createUnavailableItem, normalizeMarketItem } from '../marketNormalizer';

/**
 * CoinLore public API adapter for BTC/USD.
 * Endpoint: https://api.coinlore.net/api/v2/price/?ids=bitcoin&include=change_24h
 * Attribution: Data provided by CoinLore (https://www.coinlore.com/)
 */
export async function fetchCoinLoreCrypto() {
  const metas = MARKET_CONFIG.symbols.crypto;

  try {
    const res = await fetch(
      'https://api.coinlore.net/api/v2/price/?ids=bitcoin&include=change_24h',
      {
        signal: AbortSignal.timeout(MARKET_CONFIG.requestTimeoutMs),
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      throw new Error(`CoinLore HTTP ${res.status}`);
    }

    const json = await res.json();
    const entry = json?.bitcoin || (Array.isArray(json?.data) ? json.data[0] : null);

    const rawPrice = entry?.usd ?? entry?.price_usd ?? entry?.price;
    const price = typeof rawPrice === 'number' ? rawPrice : Number.parseFloat(rawPrice);

    const rawChange = entry?.usd_24h_change ?? entry?.percent_change_24h ?? entry?.change_24h;
    const changePercent =
      typeof rawChange === 'number' ? rawChange : Number.parseFloat(rawChange);

    if (!Number.isFinite(price)) {
      return metas.map((meta) => createUnavailableItem(meta, 'CoinLore'));
    }

    const validChangePct = Number.isFinite(changePercent) ? changePercent : null;
    const change = validChangePct !== null ? (price * validChangePct) / 100 : null;

    return metas.map((meta) =>
      normalizeMarketItem({
        symbol: meta.symbol,
        name: meta.name,
        price,
        change,
        changePercent: validChangePct,
        currency: meta.currency,
        timestamp: new Date().toISOString(),
        provider: 'Data provided by CoinLore',
        delayType: 'delayed',
        status: 'delayed',
      })
    );
  } catch {
    return metas.map((meta) => createUnavailableItem(meta, 'CoinLore'));
  }
}
