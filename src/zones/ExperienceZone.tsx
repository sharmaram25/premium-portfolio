import { Float, Html } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import { Color, MathUtils, Vector3 } from "three";
import { useFrame } from "@react-three/fiber";
import { useRegisterZone } from "../hooks/useRegisterZone";
import { useExperienceStore } from "../store/useExperienceStore";
import type { Mesh } from "three";

type Props = { isMobile: boolean };

type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
};

function ExperienceZone({ isMobile }: Props) {
  const setActiveZone = useExperienceStore((s) => s.setActiveZone);
  const hotspots = useMemo(
    () => [
      { id: "experience-skills", label: "Skills", to: "skills", position: [0.9, 0.3, -0.6] as [number, number, number] },
      { id: "experience-education", label: "Education", to: "education", position: [-0.8, 0.25, 0.6] as [number, number, number] },
    ],
    []
  );
  const ref = useRegisterZone("experience", hotspots);

  const experiences = useMemo<ExperienceItem[]>(
    () => [
      {
        id: "intern-1",
        role: "Operations Automation Intern",
        company: "Northwind Labs",
        period: "Jun 2025 – Sep 2025",
        summary: "Full-stack Alumni Portal (AlumniPulse) with Ruby on Rails, PostgreSQL. Docker + DigitalOcean deployment. Automation with Microsoft Copilot Studio & Power Automate." ,
      },
      {
        id: "intern-2",
        role: "Web Developer Intern",
        company: "Brightpath",
        period: "May – July 2024",
        summary: "Performance optimization and blog platform (WriteBing). Full frontend-backend deployment." ,
      },
    ],
    []
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const highlightRef = useRef<Mesh>(null);

  const nodes = useMemo(() => {
    const spacing = isMobile ? 1.6 : 2.1;
    return experiences.map((exp, idx) => {
      const z = -idx * spacing;
      const pos = new Vector3(0, 0, z);
      return { exp, position: pos };
    });
  }, [experiences, isMobile]);

  useFrame((_, delta) => {
    if (!highlightRef.current) return;
    const target = nodes[currentIdx]?.position;
    if (!target) return;
    highlightRef.current.position.z = MathUtils.damp(highlightRef.current.position.z, target.z, 6, delta);
    highlightRef.current.position.x = MathUtils.damp(highlightRef.current.position.x, target.x, 6, delta);
    highlightRef.current.position.y = MathUtils.damp(highlightRef.current.position.y, -0.05, 6, delta);
    const scaleTarget = 1.1;
    const nextScale = MathUtils.damp(highlightRef.current.scale.x, scaleTarget, 6, delta);
    highlightRef.current.scale.set(nextScale, nextScale, nextScale);
  });

  const colorBase = useMemo(() => new Color("#f5e9d7"), []);
  const colorAccent = useMemo(() => new Color("#b83bff"), []);

  const selectNext = () => setCurrentIdx((i) => Math.min(nodes.length - 1, i + 1));
  const selectPrev = () => setCurrentIdx((i) => Math.max(0, i - 1));

  return (
    <group ref={ref} name="zone-experience" rotation={[0, Math.PI * -0.12, 0]}>
      {/* corridor spine */}
      <mesh position={[0, -0.01, -((nodes.length - 1) * (isMobile ? 1.6 : 2.1)) / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.2, nodes.length * (isMobile ? 1.6 : 2.1) + 1.2]} />
        <meshStandardMaterial color="#0f0f14" transparent opacity={0.7} />
      </mesh>

      {/* highlight ring following selection */}
      <mesh ref={highlightRef} position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 0.52, 48]} />
        <meshBasicMaterial color="#b83bff" transparent opacity={0.6} />
      </mesh>

      {nodes.map(({ exp, position }, idx) => {
        const isSelected = selectedId === exp.id;
        const isActive = currentIdx === idx;
        return (
          <Float key={exp.id} position={position.toArray() as [number, number, number]} speed={0.6 + idx * 0.02} floatIntensity={0.12}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId((prev) => (prev === exp.id ? null : exp.id));
                setCurrentIdx(idx);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                (e.object as Mesh).scale.setScalar(1.08);
              }}
              onPointerOut={(e) => {
                (e.object as Mesh).scale.setScalar(1);
              }}
            >
              <sphereGeometry args={[0.24, 20, 20]} />
              <meshStandardMaterial
                color={isActive ? colorAccent : colorBase}
                emissive={isActive ? colorAccent : colorBase}
                emissiveIntensity={isActive ? 0.6 : 0.2}
                roughness={0.35}
                metalness={0.2}
                transparent
                opacity={0.95}
              />
            </mesh>

            <Html center distanceFactor={10} position={[0, 0.55, 0]}>
              <div className="rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-xs text-sand shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold uppercase tracking-[0.12em]">{exp.company}</span>
                  <span className="text-[10px] text-mist">{exp.period}</span>
                </div>
                <div className="text-[11px] text-mist">{exp.role}</div>
              </div>
            </Html>

            {isSelected && (
              <Html center distanceFactor={12} position={[0, 1.2, 0]} style={{ pointerEvents: "auto" }}>
                <div className="w-64 rounded-xl border border-white/20 bg-black/80 px-4 py-3 text-xs text-sand shadow-2xl">
                  <div className="flex items-center justify-between gap-2 pb-1">
                    <span className="font-semibold uppercase tracking-[0.12em]">{exp.role}</span>
                    <span className="text-[10px] text-mist">{exp.period}</span>
                  </div>
                  <div className="text-[11px] leading-relaxed text-mist">{exp.summary}</div>
                  <button
                    type="button"
                    className="mt-2 rounded-full border border-white/20 bg-white/5 px-2 py-1 text-[11px] text-mist hover:border-white/35"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(null);
                    }}
                  >
                    Close
                  </button>
                </div>
              </Html>
            )}
          </Float>
        );
      })}

      {/* navigation buttons */}
      <Html center position={[0, 0.4, 0.6]} distanceFactor={14}>
        <div className="flex items-center gap-2 text-[11px] text-mist">
          <button
            type="button"
            className="rounded-full border border-white/20 bg-white/10 px-3 py-1 uppercase tracking-[0.16em] hover:border-accent"
            onClick={(e) => {
              e.stopPropagation();
              selectPrev();
            }}
          >
            Prev
          </button>
          <span className="text-sand">{currentIdx + 1}/{nodes.length}</span>
          <button
            type="button"
            className="rounded-full border border-white/20 bg-white/10 px-3 py-1 uppercase tracking-[0.16em] hover:border-accent"
            onClick={(e) => {
              e.stopPropagation();
              selectNext();
            }}
          >
            Next
          </button>
        </div>
      </Html>

      {/* inter-zone hotspots */}
      <group position={[0, 0, 0]}>
        {hotspots.map((h) => (
          <Html key={h.id} position={h.position} center distanceFactor={12}>
            <button
              type="button"
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-sand hover:border-accent"
              onClick={() => setActiveZone(h.to)}
            >
              {h.label}
            </button>
          </Html>
        ))}
      </group>
    </group>
  );
}

export default ExperienceZone;
