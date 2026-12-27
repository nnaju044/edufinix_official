'use client';

export default function ChartGrid({ isMobile = false }) {
  const width = isMobile ? 22 : 38;
  const height = isMobile ? 26 : 28;
  const divisions = isMobile ? 16 : 28;

  return (
    <group position={[0, 0, -2.5]}>
      {/* Vertical & horizontal TradingView-style background grid */}
      <gridHelper
        args={[width, divisions, '#269BD0', '#1C2454']}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#151D46" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}
