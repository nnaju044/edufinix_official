'use client';

import dynamic from 'next/dynamic';

const ForexGlobeScene = dynamic(() => import('./ForexGlobeScene'), {
  ssr: false,
  loading: () => (
    <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[400px] lg:h-[400px] rounded-full bg-deep-navy/40 animate-pulse mx-auto" />
  ),
});

export default function ForexGlobe() {
  return (
    <div
      aria-label="Interactive 3D Global Forex Network"
      className="relative flex items-center justify-center w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[420px] h-[280px] sm:h-[340px] lg:h-[420px] mx-auto select-none touch-none cursor-grab active:cursor-grabbing"
    >
      {/* Soft blue atmospheric glow beneath the globe */}
      <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-12 rounded-full bg-cyan/25 blur-2xl" />
      <ForexGlobeScene />
    </div>
  );
}
