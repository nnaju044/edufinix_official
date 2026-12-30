'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

function latLonToVec3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createFlagTexture(code) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 42;
  const ctx = canvas.getContext('2d');

  switch (code) {
    case 'US':
      ctx.fillStyle = '#B22234';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      for (let y = 6; y < 42; y += 6) ctx.fillRect(0, y, 64, 3);
      ctx.fillStyle = '#3C3B6E';
      ctx.fillRect(0, 0, 28, 22);
      break;
    case 'EU':
      ctx.fillStyle = '#003399';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFCC00';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(32 + Math.cos(a) * 12, 21 + Math.sin(a) * 12, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    case 'GB':
      ctx.fillStyle = '#012169';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(27, 0, 10, 42);
      ctx.fillRect(0, 16, 64, 10);
      ctx.fillStyle = '#C8102E';
      ctx.fillRect(29, 0, 6, 42);
      ctx.fillRect(0, 18, 64, 6);
      break;
    case 'JP':
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#BC002D';
      ctx.beginPath();
      ctx.arc(32, 21, 10, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'CH':
      ctx.fillStyle = '#D52B1E';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(27, 9, 10, 24);
      ctx.fillRect(20, 16, 24, 10);
      break;
    case 'CA':
      ctx.fillStyle = '#FF0000';
      ctx.fillRect(0, 0, 16, 42);
      ctx.fillRect(48, 0, 16, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(16, 0, 32, 42);
      ctx.fillStyle = '#FF0000';
      ctx.beginPath();
      ctx.arc(32, 21, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'AU':
    case 'NZ':
      ctx.fillStyle = '#00008B';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(12, 0, 4, 20);
      ctx.fillRect(0, 8, 28, 4);
      ctx.fillStyle = '#C8102E';
      ctx.fillRect(13, 0, 2, 20);
      ctx.fillRect(0, 9, 28, 2);
      ctx.fillStyle = code === 'AU' ? '#FFFFFF' : '#CC142B';
      ctx.beginPath();
      ctx.arc(48, 14, 2.5, 0, Math.PI * 2);
      ctx.arc(44, 28, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'CN':
      ctx.fillStyle = '#DE2910';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFDE00';
      ctx.beginPath();
      ctx.arc(14, 12, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'HK':
      ctx.fillStyle = '#DE2910';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(32, 21, 8, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'SG':
      ctx.fillStyle = '#EF3340';
      ctx.fillRect(0, 0, 64, 21);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 21, 64, 21);
      ctx.beginPath();
      ctx.arc(16, 11, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'IN':
      ctx.fillStyle = '#FF9933';
      ctx.fillRect(0, 0, 64, 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 14, 64, 14);
      ctx.fillStyle = '#138808';
      ctx.fillRect(0, 28, 64, 14);
      ctx.fillStyle = '#000080';
      ctx.beginPath();
      ctx.arc(32, 21, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'ZA':
      ctx.fillStyle = '#E03C31';
      ctx.fillRect(0, 0, 64, 14);
      ctx.fillStyle = '#007749';
      ctx.fillRect(0, 14, 64, 14);
      ctx.fillStyle = '#001489';
      ctx.fillRect(0, 28, 64, 14);
      break;
    case 'SE':
      ctx.fillStyle = '#006AA7';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FECC00';
      ctx.fillRect(18, 0, 8, 42);
      ctx.fillRect(0, 17, 64, 8);
      break;
    case 'NO':
      ctx.fillStyle = '#BA0C2F';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(17, 0, 10, 42);
      ctx.fillRect(0, 16, 64, 10);
      ctx.fillStyle = '#00205B';
      ctx.fillRect(19, 0, 6, 42);
      ctx.fillRect(0, 18, 64, 6);
      break;
    case 'DK':
      ctx.fillStyle = '#C8102E';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(18, 0, 7, 42);
      ctx.fillRect(0, 17, 64, 7);
      break;
    case 'MX':
      ctx.fillStyle = '#006847';
      ctx.fillRect(0, 0, 21, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(21, 0, 22, 42);
      ctx.fillStyle = '#CE1126';
      ctx.fillRect(43, 0, 21, 42);
      break;
    case 'BR':
      ctx.fillStyle = '#009C3B';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFDF00';
      ctx.beginPath();
      ctx.moveTo(32, 6);
      ctx.lineTo(54, 21);
      ctx.lineTo(32, 36);
      ctx.lineTo(10, 21);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#002776';
      ctx.beginPath();
      ctx.arc(32, 21, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'TR':
      ctx.fillStyle = '#E30A17';
      ctx.fillRect(0, 0, 64, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(26, 21, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E30A17';
      ctx.beginPath();
      ctx.arc(29, 21, 6.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'PL':
    default:
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 64, 21);
      ctx.fillStyle = '#DC143C';
      ctx.fillRect(0, 21, 64, 21);
      break;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const HUBS = [
  { lat: 40.7, lon: -74.0 },   // 0 New York
  { lat: 51.5, lon: -0.1 },    // 1 London
  { lat: 47.3, lon: 8.5 },     // 2 Zurich
  { lat: 35.6, lon: 139.7 },   // 3 Tokyo
  { lat: 19.0, lon: 72.8 },    // 4 Mumbai
  { lat: -33.8, lon: 151.2 },  // 5 Sydney
  { lat: 1.3, lon: 103.8 },    // 6 Singapore
  { lat: 22.3, lon: 114.2 },   // 7 Hong Kong
  { lat: 25.2, lon: 55.3 },    // 8 Dubai
  { lat: -26.2, lon: 28.0 },   // 9 Johannesburg
  { lat: -23.5, lon: -46.6 },  // 10 Sao Paulo
  { lat: 43.6, lon: -79.4 },   // 11 Toronto
];

const ARC_PAIRS = [
  [0, 1], [1, 2], [2, 8], [8, 4], [4, 6], [6, 7], [7, 3], [3, 5],
  [0, 11], [0, 10], [10, 9], [9, 8], [1, 9], [2, 4], [6, 5], [11, 1],
];

const FLAG_CODES = [
  'US', 'EU', 'GB', 'JP', 'CH', 'CA', 'AU', 'NZ', 'CN', 'HK',
  'SG', 'IN', 'ZA', 'SE', 'NO', 'DK', 'MX', 'BR', 'TR', 'PL',
];

function RotatingPlanet({ reducedMotion, interactionRef }) {
  const groupRef = useRef(null);
  const radius = 1.52;

  const [dayMap, nightMap] = useTexture([
    '/textures/earth-day.jpg',
    '/textures/earth-night-lights.jpg',
  ]);

  useEffect(() => {
    [dayMap, nightMap].forEach((tex) => {
      tex.anisotropy = 16;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
    });
  }, [dayMap, nightMap]);

  const flagTextures = useMemo(() => FLAG_CODES.map(createFlagTexture), []);

  useEffect(() => {
    return () => {
      flagTextures.forEach((t) => t.dispose());
    };
  }, [flagTextures]);

  const hubPositions = useMemo(
    () => HUBS.map((h) => latLonToVec3(h.lat, h.lon, radius + 0.02)),
    []
  );

  const arcGeometries = useMemo(() => {
    return ARC_PAIRS.map(([a, b]) => {
      const start = hubPositions[a];
      const end = hubPositions[b];
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(radius + 0.38);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return new THREE.TubeGeometry(curve, 32, 0.008, 6, false);
    });
  }, [hubPositions]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const ctrl = interactionRef.current;

    if (!ctrl.isDragging) {
      // Apply decaying inertia from swipe/drag
      groupRef.current.rotation.y += ctrl.vx;
      groupRef.current.rotation.x = THREE.MathUtils.clamp(
        groupRef.current.rotation.x + ctrl.vy,
        -0.65,
        0.65
      );
      ctrl.vx *= 0.94;
      ctrl.vy *= 0.94;

      // Smoothly resume automatic west-to-east rotation
      if (!reducedMotion && Math.abs(ctrl.vx) < 0.004) {
        groupRef.current.rotation.y += delta * 0.16;
      }
    }

    if (!reducedMotion) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.05;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.18, -0.6, 0]}>
      {/* Earth Sphere with NASA Blue Marble & Night Lights */}
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          map={dayMap}
          emissiveMap={nightMap}
          emissive="#D97706"
          emissiveIntensity={1.55}
          roughness={0.72}
          metalness={0.1}
        />
      </mesh>

      {/* Subtle Cyan Atmospheric Rim */}
      <mesh>
        <sphereGeometry args={[radius + 0.08, 32, 32]} />
        <meshBasicMaterial
          color="#0EA5E9"
          transparent
          opacity={0.18}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Metallic Golden Network Arcs */}
      {arcGeometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshStandardMaterial
            color="#D9AE52"
            emissive="#F5C96A"
            emissiveIntensity={0.65}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Golden Hub Nodes */}
      {hubPositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color="#FEF08A" />
        </mesh>
      ))}

      {/* 20 Orbital Forex Flag Markers */}
      {flagTextures.map((tex, idx) => {
        const angle = (idx / flagTextures.length) * Math.PI * 2;
        const ring = idx % 2 === 0 ? 0.42 : 0.56;
        const orbitR = radius + ring;
        const yPos = Math.sin(angle * 3) * 0.45;
        return (
          <mesh
            key={idx}
            position={[Math.cos(angle) * orbitR, yPos, Math.sin(angle) * orbitR]}
            rotation={[0, -angle + Math.PI / 2, 0]}
          >
            <boxGeometry args={[0.19, 0.125, 0.018]} />
            <meshBasicMaterial map={tex} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function ForexGlobeScene() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const interactionRef = useRef({
    isDragging: false,
    lastX: 0,
    lastY: 0,
    vx: 0,
    vy: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    interactionRef.current.isDragging = true;
    interactionRef.current.lastX = e.clientX;
    interactionRef.current.lastY = e.clientY;
    interactionRef.current.vx = 0;
    interactionRef.current.vy = 0;
  };

  const handlePointerMove = (e) => {
    const ctrl = interactionRef.current;
    if (!ctrl.isDragging) return;
    const dx = e.clientX - ctrl.lastX;
    const dy = e.clientY - ctrl.lastY;
    ctrl.lastX = e.clientX;
    ctrl.lastY = e.clientY;
    ctrl.vx = dx * 0.008;
    ctrl.vy = dy * 0.006;
  };

  const handlePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    interactionRef.current.isDragging = false;
  };

  return (
    <div
      className="w-full h-full"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.2, 4.7], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.95} color="#DBEAFE" />
        <hemisphereLight args={['#38BDF8', '#0F172A', 0.85]} />
        <directionalLight position={[5, 4, 5]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[-4, -2, 3]} intensity={1.4} color="#269BD0" />
        <Suspense fallback={null}>
          <RotatingPlanet reducedMotion={reducedMotion} interactionRef={interactionRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
