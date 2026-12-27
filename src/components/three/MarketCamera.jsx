'use client';

import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function MarketCamera({ scrollStateRef, isMobile = false }) {
  const { camera } = useThree();
  const targetPos = new THREE.Vector3();

  useFrame((_, delta) => {
    const state = scrollStateRef.current;
    const baseZ = isMobile ? 10.5 : 8.8;
    const targetY = state.targetY ?? 0;

    // Keep horizontal framing stable; smoothly follow vertical price range
    targetPos.set(0, targetY, baseZ);
    camera.position.lerp(targetPos, Math.min(1, delta * 3.0));
    camera.lookAt(0, camera.position.y, 0);
  });

  return null;
}
