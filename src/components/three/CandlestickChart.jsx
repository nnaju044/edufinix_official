'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createNextCandle, generateInitialCandles } from './Candle';

const BULLISH_COLOR = new THREE.Color('#22C55E');
const BEARISH_COLOR = new THREE.Color('#EF4444');

export default function CandlestickChart({ scrollStateRef, isMobile = false }) {
  const count = isMobile ? 16 : 28;
  const candlesRef = useRef(generateInitialCandles(count));
  const nextIndexRef = useRef(count);
  const slideOffsetRef = useRef(0);

  const bodyMeshRef = useRef(null);
  const wickMeshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Initialize instanceColor on mount so Three.js compiles USE_INSTANCING_COLOR
  useEffect(() => {
    if (!bodyMeshRef.current || !wickMeshRef.current) return;
    const list = candlesRef.current;
    for (let i = 0; i < list.length; i++) {
      const color = list[i].bullish ? BULLISH_COLOR : BEARISH_COLOR;
      bodyMeshRef.current.setColorAt(i, color);
      wickMeshRef.current.setColorAt(i, color);
    }
    if (bodyMeshRef.current.instanceColor) bodyMeshRef.current.instanceColor.needsUpdate = true;
    if (wickMeshRef.current.instanceColor) wickMeshRef.current.instanceColor.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    if (!bodyMeshRef.current || !wickMeshRef.current) return;

    const scroll = scrollStateRef.current;
    const spacing = isMobile ? 0.42 : 0.44;

    // Spawn one candle per threshold crossing and slide previous candles left
    if (scroll.pendingSpawns > 0) {
      scroll.pendingSpawns -= 1;
      const list = candlesRef.current;
      const lastCandle = list[list.length - 1];
      const nextCandle = createNextCandle(
        lastCandle.close,
        nextIndexRef.current++,
        scroll.lastSpawnMode || scroll.mode
      );

      list.shift();
      list.push(nextCandle);
      slideOffsetRef.current = spacing;
    }

    // Smoothly glide newly shifted candles into the anchor position
    slideOffsetRef.current = THREE.MathUtils.lerp(
      slideOffsetRef.current,
      0,
      Math.min(1, delta * 8)
    );

    const list = candlesRef.current;
    const latestClose = list[list.length - 1].close;
    scroll.targetY = latestClose;

    // Anchor latest candle at ~52-55% of viewport width (slightly right of 0),
    // leaving ~30% open future space on the right and historical candles on the left.
    const anchorX = isMobile ? 0.25 : 0.55;

    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const distFromLatest = list.length - 1 - i;
      const x = anchorX - distFromLatest * spacing + slideOffsetRef.current;

      dummy.position.set(x, c.bodyCenterY, 0);
      dummy.scale.set(1, c.bodyHeight, 1);
      dummy.updateMatrix();
      bodyMeshRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, c.wickCenterY, 0);
      dummy.scale.set(1, c.totalWickHeight, 1);
      dummy.updateMatrix();
      wickMeshRef.current.setMatrixAt(i, dummy.matrix);

      const color = c.bullish ? BULLISH_COLOR : BEARISH_COLOR;
      bodyMeshRef.current.setColorAt(i, color);
      wickMeshRef.current.setColorAt(i, color);
    }

    bodyMeshRef.current.instanceMatrix.needsUpdate = true;
    wickMeshRef.current.instanceMatrix.needsUpdate = true;
    if (bodyMeshRef.current.instanceColor) bodyMeshRef.current.instanceColor.needsUpdate = true;
    if (wickMeshRef.current.instanceColor) wickMeshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={bodyMeshRef} args={[null, null, count]} frustumCulled={false}>
        <boxGeometry args={[0.25, 1, 0.25]} />
        <meshStandardMaterial roughness={0.38} metalness={0.15} />
      </instancedMesh>
      <instancedMesh ref={wickMeshRef} args={[null, null, count]} frustumCulled={false}>
        <boxGeometry args={[0.036, 1, 0.036]} />
        <meshStandardMaterial roughness={0.45} metalness={0.15} />
      </instancedMesh>
    </group>
  );
}
