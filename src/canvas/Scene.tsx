import { lazy, Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import type { Group } from "three";
import Lights from "./Lights";
import { useExperienceStore, type LightProfile, type ZoneId } from "../store/useExperienceStore";
import type { PerfMode } from "../store/usePreferencesStore";

const HomeZone = lazy(() => import("../zones/HomeZone"));
const AboutZone = lazy(() => import("../zones/AboutZone"));
const SkillsZone = lazy(() => import("../zones/SkillsZone"));
const ProjectsZone = lazy(() => import("../zones/ProjectsZone"));
const ExperienceZone = lazy(() => import("../zones/ExperienceZone"));
const EducationZone = lazy(() => import("../zones/EducationZone"));
const ConnectZone = lazy(() => import("../zones/ConnectZone"));

const fallbackProfile: LightProfile = {
  ambient: 0.35,
  key: 1.1,
  fill: 0.4,
  accentColor: "#b83bff",
  fillColor: "#cdd6f4",
};

type Props = {
  activeZone: ZoneId;
  isMobile: boolean;
  perfMode: PerfMode;
};

function Scene({ activeZone, isMobile, perfMode }: Props) {
  const zones = useExperienceStore((s) => s.zones);
  const profile = zones[activeZone]?.lightProfile ?? fallbackProfile;
  const rootRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const { pointer } = state; // normalized -1..1
    const targetRotX = MathUtils.clamp(pointer.y * 0.02, -0.03, 0.03);
    const targetRotY = MathUtils.clamp(pointer.x * 0.03, -0.05, 0.05);
    rootRef.current.rotation.x = MathUtils.damp(rootRef.current.rotation.x, targetRotX, 8, delta);
    rootRef.current.rotation.y = MathUtils.damp(rootRef.current.rotation.y, targetRotY, 8, delta);

    const targetZ = MathUtils.damp(rootRef.current.position.z, pointer.y * -0.1, 6, delta);
    const targetX = MathUtils.damp(rootRef.current.position.x, pointer.x * 0.08, 6, delta);
    rootRef.current.position.set(targetX, rootRef.current.position.y, targetZ);
  });

  return (
    <>
      <Lights profile={profile} shadowsEnabled={perfMode === "high" && !isMobile} />
      <Suspense fallback={null}>
        <group name="zones-root" ref={rootRef}>
          <group name="zone-home" position={zones.home.position}>
            <HomeZone isMobile={isMobile} />
          </group>
          <group name="zone-about" position={zones.about.position}>
            <AboutZone isMobile={isMobile} />
          </group>
          <group name="zone-skills" position={zones.skills.position}>
            <SkillsZone isMobile={isMobile} />
          </group>
          <group name="zone-projects" position={zones.projects.position}>
            <ProjectsZone isMobile={isMobile} />
          </group>
          <group name="zone-experience" position={zones.experience.position}>
            <ExperienceZone isMobile={isMobile} />
          </group>
          <group name="zone-education" position={zones.education.position}>
            <EducationZone isMobile={isMobile} />
          </group>
          <group name="zone-connect" position={zones.connect.position}>
            <ConnectZone isMobile={isMobile} />
          </group>
        </group>
      </Suspense>
    </>
  );
}

export default Scene;
