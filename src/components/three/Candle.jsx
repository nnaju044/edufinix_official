'use client';

/**
 * Deterministic procedural OHLC candle generator.
 * Produces coherent Open, High, Low, Close relationships.
 * Visual simulation only — not real market data.
 */
export function createNextCandle(prevClose, index, directionMode = 'neutral') {
  const seed = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  const rand = seed - Math.floor(seed); // [0, 1)
  const rand2 = Math.abs(Math.cos(index * 4.17)) % 1;

  const open = prevClose;
  const bodyMagnitude = 0.18 + rand * 0.65;

  let isBullish;
  if (directionMode === 'bearish') {
    isBullish = rand2 > 0.82; // Mostly bearish red candles on downward scroll
  } else if (directionMode === 'bullish') {
    isBullish = rand2 > 0.18; // Mostly bullish green candles on upward scroll
  } else {
    isBullish = rand2 > 0.45;
  }

  const close = isBullish ? open + bodyMagnitude : open - bodyMagnitude;
  const bodyTop = Math.max(open, close);
  const bodyBottom = Math.min(open, close);
  const bodyHeight = Math.max(0.14, bodyTop - bodyBottom);

  const upperWick = 0.1 + rand * 0.45;
  const lowerWick = 0.1 + rand2 * 0.45;
  const high = bodyTop + upperWick;
  const low = bodyBottom - lowerWick;

  return {
    index,
    open,
    high,
    low,
    close,
    bullish: close >= open,
    bodyHeight,
    bodyCenterY: bodyBottom + bodyHeight / 2,
    totalWickHeight: high - low,
    wickCenterY: low + (high - low) / 2,
  };
}

export function generateInitialCandles(count = 44) {
  const candles = [];
  let prevClose = 0;

  for (let i = 0; i < count; i++) {
    const c = createNextCandle(prevClose, i, 'neutral');
    candles.push(c);
    // Gentle mean reversion so initial chart stays centered
    prevClose = c.close * 0.94;
  }

  return candles;
}
