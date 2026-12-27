/**
 * Normalizes provider responses into the unified EduFinix market ticker schema.
 */
export function normalizeMarketItem({
  symbol,
  name,
  price = null,
  change = null,
  changePercent = null,
  currency = 'USD',
  timestamp = new Date().toISOString(),
  provider = 'PROVIDER NOT CONFIGURED',
  delayType = 'delayed',
  status = 'unavailable',
}) {
  return {
    symbol,
    name,
    price: typeof price === 'number' && Number.isFinite(price) ? price : null,
    change: typeof change === 'number' && Number.isFinite(change) ? change : null,
    changePercent:
      typeof changePercent === 'number' && Number.isFinite(changePercent) ? changePercent : null,
    currency,
    timestamp,
    provider,
    delayType,
    status,
  };
}

export function createUnavailableItem(meta, providerName = 'PROVIDER NOT CONFIGURED') {
  return normalizeMarketItem({
    symbol: meta.symbol,
    name: meta.name,
    currency: meta.currency,
    provider: providerName,
    delayType: 'delayed',
    status: 'unavailable',
    timestamp: new Date().toISOString(),
  });
}
