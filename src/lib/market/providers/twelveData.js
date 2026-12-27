import { MARKET_CONFIG } from '../marketConfig';
import { createUnavailableItem, normalizeMarketItem } from '../marketNormalizer';

export async function fetchTwelveDataForex() {
  const apiKey = process.env.TWELVE_DATA_API_KEY;
  const metas = MARKET_CONFIG.symbols.forex;

  if (!apiKey) {
    return metas.map((meta) => createUnavailableItem(meta, 'PROVIDER NOT CONFIGURED'));
  }

  try {
    const symbolsParam = metas.map((m) => m.providerSymbol).join(',');
    const url = `https://api.twelvedata.com/quote?symbol=${encodeURIComponent(
      symbolsParam
    )}&apikey=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url, {
      signal: AbortSignal.timeout(MARKET_CONFIG.requestTimeoutMs),
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Twelve Data HTTP ${res.status}`);
    }

    const json = await res.json();

    return metas.map((meta) => {
      const entry = json[meta.providerSymbol] || (metas.length === 1 ? json : null);
      if (!entry || entry.status === 'error' || !entry.close) {
        return createUnavailableItem(meta, 'Twelve Data');
      }

      const price = Number.parseFloat(entry.close);
      const change = Number.parseFloat(entry.change);
      const changePercent = Number.parseFloat(entry.percent_change);

      return normalizeMarketItem({
        symbol: meta.symbol,
        name: meta.name,
        price,
        change: Number.isFinite(change) ? change : null,
        changePercent: Number.isFinite(changePercent) ? changePercent : null,
        currency: meta.currency,
        timestamp: entry.datetime ? new Date(entry.datetime).toISOString() : new Date().toISOString(),
        provider: 'Twelve Data',
        delayType: 'delayed',
        status: entry.is_market_open === false ? 'delayed' : 'delayed',
      });
    });
  } catch {
    return metas.map((meta) => createUnavailableItem(meta, 'Twelve Data'));
  }
}
