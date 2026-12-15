import { Float, Html } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Color, Euler, Vector3 } from "three";
import type { Mesh } from "three";
import { useRegisterZone } from "../hooks/useRegisterZone";
import { useExperienceStore, type ZoneId } from "../store/useExperienceStore";

type Props = { isMobile: boolean };

type ProjectSpec = {
  id: string;
  title: string;
  tech: string[];
  hostedUrl: string | null;
  summary: string;
  shots: string[];
  notes: string;
  deployable: boolean;
};

function ProjectsZone({ isMobile }: Props) {
  const setActiveZone = useExperienceStore((s) => s.setActiveZone);
  const [projects, setProjects] = useState<ProjectSpec[] | null>(null);
  const [selected, setSelected] = useState<ProjectSpec | null>(null);

  useEffect(() => {
    let mounted = true;
    import("../data/projects.json").then((mod) => {
      if (mounted) setProjects(mod.default as ProjectSpec[]);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const hotspots = useMemo(
    () =>
      [
        { id: "projects-education", label: "Education", to: "education" as ZoneId, position: [0.8, 0.25, -1.4] as [number, number, number] },
        { id: "projects-connect", label: "Connect", to: "connect" as ZoneId, position: [-1.2, 0.25, 1] as [number, number, number] },
      ],
    []
  );
  const ref = useRegisterZone("projects", hotspots);

  const palette = useMemo(() => ["#b83bff", "#f5e9d7", "#cdd6f4"].map((hex) => new Color(hex)), []);

  const layout = useMemo(() => {
    if (!projects) return [] as Array<{ project: ProjectSpec; position: Vector3; rotation: Euler }>;
    const baseRadius = isMobile ? 1.8 : 2.4;
    return projects.map((project, i) => {
      const angle = (i / projects.length) * Math.PI * 2;
      const y = (i % 2) * 0.35 - 0.3;
      const pos = new Vector3(Math.cos(angle) * baseRadius, y, Math.sin(angle) * baseRadius * 0.85);
      const rot = new Euler(0, angle + Math.PI, 0);
      return { project, position: pos, rotation: rot };
    });
  }, [isMobile, projects]);

  return (
    <group ref={ref} name="zone-projects" position={[0, isMobile ? -0.1 : 0, 0]}>
      <Suspense fallback={null}>
        {layout.map(({ project, position, rotation }, i) => {
          const color = palette[i % palette.length];
          return (
            <Float
              key={project.id}
              speed={0.7 + i * 0.01}
              floatIntensity={0.2}
              rotationIntensity={0.12}
              position={position.toArray() as [number, number, number]}
              rotation={rotation.toArray() as [number, number, number]}
            >
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(project);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  (e.object as Mesh).scale.setScalar(1.05);
                }}
                onPointerOut={(e) => {
                  (e.object as Mesh).scale.setScalar(1);
                }}
              >
                <boxGeometry args={[0.9, 0.55, 0.08]} />
                <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} emissive={color} emissiveIntensity={0.2} />
              </mesh>
              <Html distanceFactor={12} position={[0, 0.05, 0.08]} center>
                <div className="w-44 rounded-lg border border-white/15 bg-black/75 px-3 py-2 text-xs text-sand shadow-lg">
                  <div className="flex items-center justify-between pb-1">
                    <span className="font-semibold uppercase tracking-[0.12em]">{project.title}</span>
                    <span className="text-[10px] text-mist">{project.deployable ? "Hosted" : "Demo"}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 text-[10px] text-mist">
                    {project.tech.map((t) => (
                      <span key={t} className="rounded-full bg-white/10 px-2 py-0.5">{t}</span>
                    ))}
                  </div>
                </div>
              </Html>
            </Float>
          );
        })}
      </Suspense>

      {selected && (
        <Html center position={[0, 1.4, 0]} transform distanceFactor={10} style={{ pointerEvents: "auto" }}>
          <div className="w-80 max-w-[320px] rounded-2xl border border-white/20 bg-black/80 p-4 text-sm text-sand shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs uppercase tracking-[0.14em] text-mist">Project</div>
                <div className="text-lg font-semibold">{selected.title}</div>
              </div>
              <button
                type="button"
                className="rounded-full border border-white/20 px-2 py-1 text-xs text-mist hover:border-white/40"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(null);
                }}
              >
                Close
              </button>
            </div>
            <p className="pt-2 text-[13px] text-mist">{selected.summary}</p>
            <div className="pt-2 text-[12px] leading-relaxed text-mist">{selected.notes}</div>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-mist">
              {selected.tech.map((t) => (
                <span key={t} className="rounded-full border border-white/20 px-2 py-1">{t}</span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {selected.hostedUrl ? (
                <a
                  href={selected.hostedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink hover:bg-accent/90"
                  onClick={(e) => e.stopPropagation()}
                >
                  View Live
                </a>
              ) : (
                <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-mist">No live deploy</span>
              )}
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-mist">
                Screenshots: {selected.shots.length}
              </span>
            </div>
          </div>
        </Html>
      )}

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

export default ProjectsZone;
