import { Points, PointMaterial } from "@react-three/drei";
import { useMemo } from "react";
import { Color } from "three";
import { inSphere } from "maath/random";

type Props = { isMobile: boolean };

function LabZone({ isMobile }: Props) {
  const count = isMobile ? 900 : 1400;
  const positions = useMemo(() => {
    const buffer = new Float32Array(count * 3);
    inSphere(buffer, { radius: isMobile ? 2.4 : 3.1 });
    return buffer;
  }, [count, isMobile]);

  const baseColor = useMemo(() => new Color("#7bdff2"), []);

  return (
    <group position={[0, isMobile ? -0.25 : 0, 0]} rotation={[0, Math.PI * 0.18, 0]} name="lab-particles">
      <Points positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color={baseColor}
          size={isMobile ? 0.02 : 0.028}
          sizeAttenuation
          depthWrite={false}
          opacity={0.85}
        />
      </Points>
    </group>
  );
}

export default LabZone;
