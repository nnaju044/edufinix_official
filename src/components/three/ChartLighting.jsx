'use client';

export default function ChartLighting({ isMobile = false }) {
  return (
    <>
      <ambientLight intensity={isMobile ? 0.85 : 0.7} color="#C7D2FE" />
      <directionalLight
        position={[6, 10, 8]}
        intensity={isMobile ? 1.1 : 1.4}
        color="#FFFFFF"
      />
      {!isMobile && (
        <pointLight position={[-6, 4, 4]} intensity={1.2} color="#269BD0" distance={22} />
      )}
      <pointLight position={[4, -2, 6]} intensity={0.8} color="#43B9A5" distance={18} />
    </>
  );
}
