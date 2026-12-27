import { MARKET_CONFIG } from './marketConfig';
import { getCachedEntry, markItemsStale, setCachedEntry } from './marketCache';
import { fetchTrueDataIndices } from './providers/trueData';
import { fetchFrankfurterForex } from './providers/frankfurter';
import { fetchCoinLoreCrypto } from './providers/coinLore';

async function fetchWithCache(key, ttlMs, fetcher) {
  const cached = getCachedEntry(key);
  if (cached && cached.isFresh) {
    return cached.data;
  }

  try {
    const freshData = await fetcher();
    const hasAnyValidPrice = freshData.some((item) => item.price !== null);
    if (hasAnyValidPrice) {
      setCachedEntry(key, freshData, ttlMs);
      return freshData;
    }
    if (cached) {
      return markItemsStale(cached.data);
    }
    return freshData;
  } catch {
    if (cached) {
      return markItemsStale(cached.data);
    }
    return [];
  }
}

export async function getMarketSnapshot() {
  const [indices, forex, crypto] = await Promise.all([
    fetchWithCache('indices', MARKET_CONFIG.cacheTtlMs.indices, fetchTrueDataIndices),
    fetchWithCache('forex', MARKET_CONFIG.cacheTtlMs.forex, fetchFrankfurterForex),
    fetchWithCache('crypto', MARKET_CONFIG.cacheTtlMs.crypto, fetchCoinLoreCrypto),
  ]);

  return {
    items: [...indices, ...forex, ...crypto],
    mode: MARKET_CONFIG.mode,
    lastUpdated: new Date().toISOString(),
  };
}
