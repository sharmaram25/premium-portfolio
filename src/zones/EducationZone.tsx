import { Html } from "@react-three/drei";
import { useMemo, useState } from "react";
import { useRegisterZone } from "../hooks/useRegisterZone";
import { useExperienceStore } from "../store/useExperienceStore";

type Props = { isMobile: boolean };

type Milestone = {
  id: string;
  title: string;
  place: string;
  year: string;
  notes: string;
};

function EducationZone({ isMobile }: Props) {
  const setActiveZone = useExperienceStore((s) => s.setActiveZone);
  const hotspots = useMemo(
    () => [
      { id: "education-connect", label: "Connect", to: "connect", position: [0.6, 0.4, 0.4] as [number, number, number] },
      { id: "education-home", label: "Home", to: "home", position: [-0.7, 0.35, -0.6] as [number, number, number] },
    ],
    []
  );
  const ref = useRegisterZone("education", hotspots);

  const milestones = useMemo<Milestone[]>(
    () => [
      { id: "bachelor", title: "B.Tech CSE", place: "University of Lisbon", year: "2022 – 2026", notes: "Computer Science & Engineering. Building full-stack applications and exploring modern web technologies." },
    ],
    []
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <group ref={ref} name="zone-education" rotation={[0, Math.PI * 0.08, 0]}>
      {milestones.map((m, i) => {
        const y = i * 0.24;
        const isSelected = selectedId === m.id;
        return (
          <group key={m.id} position={[0, y, 0]}>
            <mesh
              castShadow
              receiveShadow
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId((prev) => (prev === m.id ? null : m.id));
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                e.object.scale.setScalar(1.02);
              }}
              onPointerOut={(e) => {
                e.object.scale.setScalar(1);
              }}
            >
              <boxGeometry args={[1.4 - i * 0.12, 0.18, 0.9 - i * 0.1]} />
              <meshStandardMaterial color={isSelected ? "#b83bff" : "#cdd6f4"} roughness={0.38} metalness={0.22} />
            </mesh>

            <Html center distanceFactor={10} position={[0, 0.16, 0]}>
              <div className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-sand">
                {m.title} — {m.year}
              </div>
            </Html>

            {isSelected && (
              <Html center distanceFactor={12} position={[0, 0.5, 0]} style={{ pointerEvents: "auto" }}>
                <div className="w-64 rounded-xl border border-white/20 bg-black/80 px-4 py-3 text-xs text-sand shadow-2xl">
                  <div className="flex items-center justify-between gap-2 pb-1">
                    <span className="font-semibold uppercase tracking-[0.12em]">{m.title}</span>
                    <span className="text-[10px] text-mist">{m.year}</span>
                  </div>
                  <div className="text-[11px] text-mist">{m.place}</div>
                  <div className="pt-2 text-[11px] leading-relaxed text-mist">{m.notes}</div>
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
          </group>
        );
      })}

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

export default EducationZone;
