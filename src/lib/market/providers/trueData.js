import { MARKET_CONFIG } from '../marketConfig';
import { createUnavailableItem } from '../marketNormalizer';

/**
 * TrueData adapter for Indian indices (SENSEX, NIFTY 50).
 * Kept disabled/unavailable until licensed TrueData credentials and
 * public exchange display rights are configured on the server.
 */
export async function fetchTrueDataIndices() {
  const apiKey = process.env.TRUEDATA_API_KEY;
  const apiSecret = process.env.TRUEDATA_API_SECRET;
  const metas = MARKET_CONFIG.symbols.indices;

  if (!apiKey || !apiSecret) {
    return metas.map((meta) => createUnavailableItem(meta, 'PROVIDER NOT CONFIGURED'));
  }

  // TrueData REST/Auth integration requires licensed account credentials & public display approval.
  // Return unavailable rather than fabricating exchange data.
  return metas.map((meta) => createUnavailableItem(meta, 'TrueData (Pending License)'));
}
