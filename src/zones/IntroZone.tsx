import { Float, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

function IntroZone({ isMobile }: { isMobile: boolean }) {
  const coreRef = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.25;
      coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
  });

  return (
    <group position={[0, isMobile ? -0.4 : -0.1, 0]}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={coreRef} castShadow scale={isMobile ? 1.1 : 1.6}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial color="#b83bff" roughness={0.2} metalness={0.65} />
        </mesh>
      </Float>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]} receiveShadow>
        <cylinderGeometry args={[8, 8, 0.2, 64, 1, true]} />
        <meshBasicMaterial color="#0f0f14" transparent opacity={0.7} side={2} />
      </mesh>
      <Sparkles count={80} speed={0.6} opacity={0.6} scale={6} size={2} color="#cdd6f4" />
    </group>
  );
}

export default IntroZone;
