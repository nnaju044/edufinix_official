'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import CandlestickChart from './CandlestickChart';
import ChartGrid from './ChartGrid';
import ChartLighting from './ChartLighting';
import MarketCamera from './MarketCamera';
import ScrollController from './ScrollController';

function checkWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function MarketScene() {
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollStateRef = useRef({
    mode: 'bullish',
    lastSpawnMode: 'bullish',
    progress: 0,
    pendingSpawns: 0,
    targetY: 0,
  });

  useEffect(() => {
    setWebglSupported(checkWebGLAvailable());

    const mobileMq = window.matchMedia('(max-width: 767px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    setIsMobile(mobileMq.matches);
    setReducedMotion(motionMq.matches);

    const onMobileChange = (e) => setIsMobile(e.matches);
    const onMotionChange = (e) => setReducedMotion(e.matches);

    mobileMq.addEventListener('change', onMobileChange);
    motionMq.addEventListener('change', onMotionChange);

    return () => {
      mobileMq.removeEventListener('change', onMobileChange);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-dark-navy perspective-grid"
      />
    );
  }

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <ScrollController scrollStateRef={scrollStateRef} reducedMotion={reducedMotion} />
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{
          fov: isMobile ? 54 : 45,
          position: [0, 0.3, isMobile ? 11.5 : 9.0],
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: isMobile ? 'low-power' : 'high-performance',
        }}
      >
        <color attach="background" args={['#151D46']} />
        <fog attach="fog" args={['#151D46', 10, 26]} />
        <ChartLighting isMobile={isMobile} />
        <ChartGrid isMobile={isMobile} />
        <CandlestickChart scrollStateRef={scrollStateRef} isMobile={isMobile} />
        <MarketCamera scrollStateRef={scrollStateRef} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
