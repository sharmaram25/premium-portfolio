import { Float, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Mesh } from "three";
import { useRegisterZone } from "../hooks/useRegisterZone";
import { useExperienceStore, type ZoneId } from "../store/useExperienceStore";
import Hotspot from "../canvas/Hotspot";

function HomeZone({ isMobile }: { isMobile: boolean }) {
  const setActiveZone = useExperienceStore((s) => s.setActiveZone);
  const hotspots = useMemo(
    () => [
      { id: "home-about", label: "About", to: "about", position: [1.4, 0.4, -1.2] },
      { id: "home-projects", label: "Projects", to: "projects", position: [-1.2, 0.3, -1.6] },
    ],
    []
  );
  const ref = useRegisterZone("home", hotspots);

  const coreRef = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.15;
      coreRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    }
  });

  const go = (zone: ZoneId) => setActiveZone(zone);

  return (
    <group ref={ref} name="zone-home" position={[0, 0, 0]}>
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh ref={coreRef} castShadow scale={isMobile ? 1.1 : 1.5}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial color="#b83bff" roughness={0.25} metalness={0.6} />
        </mesh>
      </Float>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]} receiveShadow>
        <cylinderGeometry args={[7, 7, 0.18, 64, 1, true]} />
        <meshBasicMaterial color="#0f0f14" transparent opacity={0.7} side={2} />
      </mesh>
      <Sparkles count={40} speed={0.4} opacity={0.35} scale={5} size={1.5} color="#cdd6f4" />
      <Hotspot label="About" position={[1.4, 0.35, -1.2]} onSelect={() => go("about")} />
      <Hotspot label="Projects" position={[-1.2, 0.3, -1.6]} onSelect={() => go("projects")} />
    </group>
  );
}

export default HomeZone;
