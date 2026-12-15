import { Canvas } from "@react-three/fiber";
import { Loader, Preload } from "@react-three/drei";
import Scene from "./Scene";
import CameraController from "./CameraController";
import type { ZoneId } from "../store/useExperienceStore";
import { usePreferencesStore } from "../store/usePreferencesStore";
import { Stats } from "@react-three/drei";

type Props = {
  activeZone: ZoneId;
  isMobile: boolean;
};

function SceneCanvas({ activeZone, isMobile }: Props) {
  const perfMode = usePreferencesStore((s) => s.perfMode);
  const isDev = import.meta.env.DEV;

  return (
    <div className="relative h-screen w-full">
      <Canvas
        camera={{ position: [0, 1.5, 6], fov: isMobile ? 60 : 50, near: 0.1, far: 120 }}
        gl={{ antialias: perfMode === "high", alpha: true, powerPreference: "high-performance" }}
        dpr={perfMode === "low" ? [1, 1.4] : [1, 2]}
      >
        <color attach="background" args={["#0c0c0f"]} />
        <fog attach="fog" color="#0c0c0f" near={10} far={70} />
        <Scene activeZone={activeZone} isMobile={isMobile} perfMode={perfMode} />
        <CameraController />
        {perfMode === "high" && <Preload all />}
        {isDev && <Stats className="stats" />}
      </Canvas>
      <Loader barStyles={{ background: "#b83bff" }} containerStyles={{ background: "#0c0c0fcc" }} />
    </div>
  );
}

export default SceneCanvas;
