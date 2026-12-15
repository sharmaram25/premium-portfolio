import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useCameraStore } from "../store/useCameraStore";

function CameraController() {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { position, target, setCamera } = useCameraStore();
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    camera.position.set(...position);
    camera.lookAt(...target);
  }, [camera, position, target]);

  const syncState = useCallback(() => {
    if (!controlsRef.current) return;
    const nextPosition: [number, number, number] = [
      controlsRef.current.object.position.x,
      controlsRef.current.object.position.y,
      controlsRef.current.object.position.z,
    ];
    const nextTarget: [number, number, number] = [
      controlsRef.current.target.x,
      controlsRef.current.target.y,
      controlsRef.current.target.z,
    ];
    setCamera({ position: nextPosition, target: nextTarget });
  }, [setCamera]);

  const handleChange = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(syncState);
  }, [syncState]);

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <OrbitControls
      ref={controlsRef}
      args={[camera, gl.domElement]}
      enableDamping
      dampingFactor={0.05}
      rotateSpeed={0.4}
      panSpeed={0.5}
      zoomSpeed={0.6}
      minDistance={3}
      maxDistance={13}
      minPolarAngle={0.2 * Math.PI}
      maxPolarAngle={0.85 * Math.PI}
      enableZoom
      enablePan
      onChange={handleChange}
      makeDefault
    />
  );
}

export default CameraController;
