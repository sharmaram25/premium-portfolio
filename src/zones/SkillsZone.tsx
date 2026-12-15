import { Html } from "@react-three/drei";
import { useMemo, useState } from "react";
import { Color, Vector3 } from "three";
import { useRegisterZone } from "../hooks/useRegisterZone";
import { useExperienceStore } from "../store/useExperienceStore";
import skillsData from "../data/skills.json";

type Props = { isMobile: boolean };

type SkillSpec = {
  id: string;
  label: string;
  weight: number; // 0..1 proficiency, influences scale/radius
  summary: string;
  detail: string;
};

function SkillsZone({ isMobile }: Props) {
  const skills = skillsData as SkillSpec[];
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const setActiveZone = useExperienceStore((s) => s.setActiveZone);

  const hotspots = useMemo(
    () => [
      { id: "skills-projects", label: "Projects", to: "projects", position: [1.4, 0.15, -1.1] as [number, number, number] },
      { id: "skills-experience", label: "Experience", to: "experience", position: [-1.3, 0.18, 0.9] as [number, number, number] },
    ],
    []
  );
  const ref = useRegisterZone("skills", hotspots);

  const nodes = useMemo(() => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const baseRadius = isMobile ? 1.4 : 1.8;
    return skills.map((skill, i) => {
      const radius = baseRadius + skill.weight * 0.8;
      const y = (i % 3) * 0.25 - 0.3;
      const theta = i * golden;
      const pos = new Vector3(
        Math.cos(theta) * radius,
        y,
        Math.sin(theta) * radius * 0.9
      );
      return { skill, position: pos };
    });
  }, [isMobile, skills]);

  const colorBase = useMemo(() => new Color("#7bdff2"), []);
  const colorHighlight = useMemo(() => new Color("#b83bff"), []);

  return (
    <group ref={ref} name="zone-skills" rotation={[0, Math.PI * 0.12, 0]}>
      {nodes.map(({ skill, position }) => {
        const scale = 0.4 + skill.weight * 0.5;
        const isHovered = hovered === skill.id;
        const isSelected = selected === skill.id;
        return (
          <group key={skill.id} position={position.toArray()}>
            <mesh
              scale={scale}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(skill.id);
              }}
              onPointerOut={() => setHovered((prev) => (prev === skill.id ? null : prev))}
              onClick={(e) => {
                e.stopPropagation();
                setSelected((prev) => (prev === skill.id ? null : skill.id));
              }}
            >
              <sphereGeometry args={[0.35, 24, 24]} />
              <meshStandardMaterial
                color={isHovered || isSelected ? colorHighlight : colorBase}
                emissive={isHovered || isSelected ? colorHighlight : colorBase}
                emissiveIntensity={isHovered || isSelected ? 0.7 : 0.25}
                roughness={0.35}
                metalness={0.25}
                transparent
                opacity={0.95}
              />
            </mesh>

            {isHovered && (
              <Html center distanceFactor={8} position={[0, 0.55, 0]}>
                <div className="rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-xs text-sand shadow-lg">
                  <div className="font-semibold uppercase tracking-[0.12em]">{skill.label}</div>
                  <div className="text-[11px] text-mist">{skill.summary}</div>
                </div>
              </Html>
            )}

            {isSelected && (
              <Html center distanceFactor={10} position={[0, 1.1, 0]}>
                <div className="w-52 rounded-xl border border-white/15 bg-black/75 px-4 py-3 text-xs text-sand shadow-2xl">
                  <div className="flex items-center justify-between pb-1">
                    <span className="font-semibold uppercase tracking-[0.12em]">{skill.label}</span>
                    <span className="text-[10px] text-mist">{Math.round(skill.weight * 100)}%</span>
                  </div>
                  <div className="text-[11px] leading-relaxed text-mist">{skill.detail}</div>
                  <button
                    type="button"
                    className="mt-2 rounded-full border border-white/20 bg-white/5 px-2 py-1 text-[11px] text-mist hover:border-white/35"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(null);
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

      {/* Navigational hotspots remain for inter-zone movement */}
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

export default SkillsZone;
