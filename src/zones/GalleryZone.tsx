import { Instances, Instance, Float, Trail } from "@react-three/drei";
import { useMemo } from "react";
import { Color } from "three";

type Props = { isMobile: boolean };

function GalleryZone({ isMobile }: Props) {
  const palette = useMemo(() => ["#b83bff", "#cdd6f4", "#f5e9d7"].map((hex) => new Color(hex)), []);

  return (
    <group position={[0, isMobile ? -0.2 : 0, 0]}>
      <Instances limit={20} range={20} castShadow receiveShadow>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial roughness={0.45} metalness={0.4} color="#f5e9d7" />
        {new Array(12).fill(0).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = isMobile ? 2.8 : 3.4;
          const y = (i % 3) * 0.6 - 0.6;
          const color = palette[i % palette.length];
          return (
            <Float key={i} speed={1.2 + i * 0.05} floatIntensity={0.8} rotationIntensity={0.4}>
              <Trail width={0.08} length={1.6} color={color} attenuation={(t) => t * t}>
                <Instance
                  position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}
                  scale={0.8 + (i % 4) * 0.08}
                  color={color}
                />
              </Trail>
            </Float>
          );
        })}
      </Instances>
    </group>
  );
}

export default GalleryZone;
