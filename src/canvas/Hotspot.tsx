import { Html } from "@react-three/drei";
import { memo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type Mesh, type MeshStandardMaterial } from "three";

type Props = {
  label: string;
  position: [number, number, number];
  onSelect: () => void;
};

function Hotspot({ label, position, onSelect }: Props) {
  const meshRef = useRef<Mesh>(null);
  const hoveredRef = useRef(false);
  const pulseRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = hoveredRef.current ? 1.06 : 1;
    const material = meshRef.current.material as MeshStandardMaterial;
    const targetEmissive = hoveredRef.current ? 0.8 : 0.5;
    const pulseScale = pulseRef.current > 0.001 ? 1 + pulseRef.current * 0.08 : 1;

    const nextScale = MathUtils.damp(meshRef.current.scale.x, targetScale * pulseScale, 6, delta);
    meshRef.current.scale.setScalar(nextScale);

    material.emissiveIntensity = MathUtils.damp(material.emissiveIntensity, targetEmissive, 8, delta);
    if (pulseRef.current > 0) pulseRef.current = MathUtils.damp(pulseRef.current, 0, 5, delta);
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={onSelect}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoveredRef.current = true;
        }}
        onPointerOut={(e) => {
          hoveredRef.current = false;
        }}
        onPointerDown={() => (pulseRef.current = 1)}
      >
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#b83bff" emissive="#b83bff" emissiveIntensity={0.5} transparent opacity={0.85} />
      </mesh>
      <Html distanceFactor={8} position={[0, 0.25, 0]} center style={{ pointerEvents: "none" }}>
        <div className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs uppercase tracking-[0.2em] text-sand">
          {label}
        </div>
      </Html>
    </group>
  );
}

export default memo(Hotspot);
