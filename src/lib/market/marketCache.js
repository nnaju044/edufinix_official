const cacheStore = new Map();

export function getCachedEntry(key) {
  const entry = cacheStore.get(key);
  if (!entry) return null;

  const isFresh = Date.now() - entry.updatedAt < entry.ttlMs;
  return {
    ...entry,
    isFresh,
  };
}

export function setCachedEntry(key, data, ttlMs) {
  cacheStore.set(key, {
    data,
    updatedAt: Date.now(),
    ttlMs,
  });
}

export function markItemsStale(items) {
  return items.map((item) => ({
    ...item,
    status: item.price !== null ? 'stale' : 'unavailable',
  }));
}
