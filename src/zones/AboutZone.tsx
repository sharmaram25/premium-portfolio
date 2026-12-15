import { Float, Tube } from "@react-three/drei";
import { CatmullRomCurve3, Vector3 } from "three";
import { useMemo } from "react";
import { useRegisterZone } from "../hooks/useRegisterZone";
import { useExperienceStore, type ZoneId } from "../store/useExperienceStore";
import Hotspot from "../canvas/Hotspot";

type Props = { isMobile: boolean };

function AboutZone({ isMobile }: Props) {
  const setActiveZone = useExperienceStore((s) => s.setActiveZone);
  const hotspots = useMemo(
    () => [
      { id: "about-skills", label: "Skills", to: "skills", position: [-0.8, 0.2, -0.6] },
      { id: "about-connect", label: "Connect", to: "connect", position: [0.9, 0.2, 0.7] },
    ],
    []
  );
  const ref = useRegisterZone("about", hotspots);

  const curve = useMemo(() => {
    const points = [
      new Vector3(-1.2, 0.2, -1),
      new Vector3(0, 0.6, 0),
      new Vector3(1.1, 0.1, 1.1),
      new Vector3(-0.4, -0.05, 1.4),
    ];
    return new CatmullRomCurve3(points, true, "catmullrom", 0.8);
  }, []);

  const go = (zone: ZoneId) => setActiveZone(zone);

  return (
    <group ref={ref} name="zone-about">
      <Float speed={0.9} floatIntensity={0.25} rotationIntensity={0.15}>
        <Tube args={[curve, 80, isMobile ? 0.05 : 0.08, 12, true]}>
          <meshStandardMaterial color="#f5e9d7" roughness={0.35} metalness={0.25} opacity={0.9} transparent />
        </Tube>
      </Float>
      <mesh position={[0, -0.45, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[1.2, 1.9, 48, 1, 0, Math.PI * 1.4]} />
        <meshBasicMaterial color="#0f0f14" transparent opacity={0.65} />
      </mesh>
      <Hotspot label="Skills" position={[-0.8, 0.2, -0.6]} onSelect={() => go("skills")} />
      <Hotspot label="Connect" position={[0.9, 0.2, 0.7]} onSelect={() => go("connect")} />
    </group>
  );
}

export default AboutZone;
