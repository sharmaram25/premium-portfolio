import { Html, Float } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import { Color } from "three";
import { inSphere } from "maath/random";
import { useRegisterZone } from "../hooks/useRegisterZone";
import { useExperienceStore } from "../store/useExperienceStore";
import type { ZoneId } from "../store/useExperienceStore";

type Props = { isMobile: boolean };

type ContactLink = {
  id: string;
  label: string;
  value: string;
  href: string;
};

function ConnectZone({ isMobile }: Props) {
  const setActiveZone = useExperienceStore((s) => s.setActiveZone);
  const hotspots = useMemo(
    () => [
      { id: "connect-home", label: "Home", to: "home", position: [0.4, 0.25, -0.7] as [number, number, number] },
      { id: "connect-about", label: "About", to: "about", position: [-0.4, 0.25, 0.7] as [number, number, number] },
    ],
    []
  );
  const ref = useRegisterZone("connect", hotspots);

  const count = isMobile ? 400 : 700;
  const positions = useMemo(() => {
    const buffer = new Float32Array(count * 3);
    inSphere(buffer, { radius: isMobile ? 2.1 : 2.6 });
    return buffer;
  }, [count, isMobile]);

  const baseColor = useMemo(() => new Color("#7bdff2"), []);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const contacts: ContactLink[] = [
    {
      id: "email",
      label: "Email",
      value: "hello@example.com",
      href: "mailto:hello@example.com",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/your-username",
      href: "https://github.com/your-username",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/your-profile",
      href: "https://www.linkedin.com/in/your-profile",
    },
  ];

  const copyValue = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedId(null), 1600);
    } catch (e) {
      // ignore clipboard errors silently
    }
  };

  const go = (zone: ZoneId) => setActiveZone(zone);

  return (
    <group ref={ref} name="zone-connect" rotation={[0, Math.PI * -0.1, 0]}>
      <Float speed={0.6} floatIntensity={0.15}>
        <mesh position={[0, 0, 0]} rotation={[0, Math.PI * 0.08, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            e.object.scale.setScalar(1.02);
          }}
          onPointerOut={(e) => {
            e.object.scale.setScalar(1);
          }}
        >
          <boxGeometry args={[1.8, 1, 0.08]} />
          <meshStandardMaterial color="#0f0f14" emissive="#0f0f1a" metalness={0.35} roughness={0.45} />
        </mesh>
        <Html center distanceFactor={10} position={[0, 0, 0.06]} style={{ pointerEvents: "auto" }}>
          <div className="w-72 max-w-[320px] rounded-xl border border-white/15 bg-black/80 p-4 text-xs text-sand shadow-2xl">
            <div className="flex items-center justify-between pb-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-mist">Connect</span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-mist">Terminal</span>
            </div>
            <div className="space-y-2">
              {contacts.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-2 py-2">
                  <div className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-mist">{c.label}</span>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] text-sand hover:text-accent"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {c.value}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] text-mist hover:border-accent"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyValue(c.id, c.value);
                    }}
                  >
                    {copiedId === c.id ? "Copied" : "Copy"}
                  </button>
                </div>
              ))}
            </div>
            <div className="pt-3 text-[11px] text-mist">
              No forms. Reach me via the links above.
            </div>
          </div>
        </Html>
      </Float>

      {/* ambient particles */}
      <group>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={isMobile ? 0.02 : 0.026}
            color={baseColor}
            opacity={0.75}
            transparent
            depthWrite={false}
            sizeAttenuation
          />
        </points>
      </group>

      {/* inter-zone hotspots */}
      <group position={[0, 0, 0]}>
        <Html position={[0.4, 0.25, -0.7]} center distanceFactor={12}>
          <button
            type="button"
            className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-sand hover:border-accent"
            onClick={() => go("home")}
          >
            Home
          </button>
        </Html>
        <Html position={[-0.4, 0.25, 0.7]} center distanceFactor={12}>
          <button
            type="button"
            className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-sand hover:border-accent"
            onClick={() => go("about")}
          >
            About
          </button>
        </Html>
      </group>
    </group>
  );
}

export default ConnectZone;
