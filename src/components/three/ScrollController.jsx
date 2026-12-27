'use client';

import { useEffect } from 'react';

export default function ScrollController({ scrollStateRef, reducedMotion = false }) {
  useEffect(() => {
    if (reducedMotion) return;

    let lastScrollY = window.scrollY;
    let accumulatedDistance = 0;
    const threshold = 35; // px of scroll required before spawning next candle

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;

      if (deltaY === 0) return;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const state = scrollStateRef.current;
      state.progress = currentY / maxScroll;
      state.mode = deltaY > 0 ? 'bearish' : 'bullish';

      accumulatedDistance += Math.abs(deltaY);
      if (accumulatedDistance >= threshold) {
        const spawns = Math.min(3, Math.floor(accumulatedDistance / threshold));
        state.pendingSpawns = Math.min(6, state.pendingSpawns + spawns);
        state.lastSpawnMode = state.mode;
        accumulatedDistance = accumulatedDistance % threshold;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollStateRef, reducedMotion]);

  return null;
}
