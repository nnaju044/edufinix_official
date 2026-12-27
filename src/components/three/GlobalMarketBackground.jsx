'use client';

import dynamic from 'next/dynamic';

const MarketScene = dynamic(() => import('./MarketScene'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-dark-navy perspective-grid"
    />
  ),
});

export default function GlobalMarketBackground() {
  return <MarketScene />;
}
