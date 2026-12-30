'use client';

import { useEffect, useState } from 'react';
import CurrencyPairIcon from './CurrencyPairIcon';

function formatPrice(price, symbol) {
  if (price === null || price === undefined) return null;
  if (symbol.includes('/') && !symbol.startsWith('BTC') && !symbol.startsWith('USD/INR')) {
    return price.toFixed(4);
  }
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function MarketTicker() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let active = true;

    async function loadMarket() {
      try {
        const res = await fetch('/api/market', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (active && Array.isArray(data.items)) {
          setItems(data.items.filter((item) => item.price !== null));
        }
      } catch {
        // Keep current state on network error
      }
    }

    loadMarket();
    const timer = setInterval(loadMarket, 60_000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  const tickerItems = [...items, ...items, ...items];

  return (
    <div
      aria-label="Market Ticker"
      className="w-full bg-dark-surface-container-lowest/90 border-t border-dark-outline-variant/50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-1.5 overflow-hidden">
        <div className="animate-ticker flex items-center">
          {tickerItems.map((item, idx) => {
            const isPositive = typeof item.changePercent === 'number' && item.changePercent >= 0;

            return (
              <div
                key={`${item.symbol}-${idx}`}
                className="flex items-center gap-gutter-sm shrink-0 font-mono text-mono-md pr-gutter-lg mr-gutter-lg border-r border-dark-outline-variant/40"
              >
                <CurrencyPairIcon symbol={item.symbol} />
                <span className="text-dark-on-surface-variant font-medium tracking-wide">
                  {item.symbol}
                </span>
                <span className="text-white font-medium">
                  {formatPrice(item.price, item.symbol)}
                </span>
                {item.changePercent !== null && (
                  <span
                    className={`inline-flex items-center gap-0.5 ${item.changePercent > 0
                        ? 'text-bullish'
                        : item.changePercent < 0
                          ? 'text-bearish'
                          : 'text-dark-on-surface-variant'
                      }`}
                  >
                    {item.changePercent > 0 ? '▲' : item.changePercent < 0 ? '▼' : ''}
                    {item.changePercent > 0 ? '+' : ''}
                    {item.changePercent.toFixed(2)}%
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
