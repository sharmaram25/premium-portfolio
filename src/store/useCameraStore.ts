import { create } from "zustand";

export type CameraState = {
  position: [number, number, number];
  target: [number, number, number];
  setCamera: (state: Partial<Pick<CameraState, "position" | "target">>) => void;
};

const defaultPosition: CameraState["position"] = [0, 1.5, 7.5];
const defaultTarget: CameraState["target"] = [0, 0.5, 0];

export const useCameraStore = create<CameraState>((set) => ({
  position: defaultPosition,
  target: defaultTarget,
  setCamera: (state) =>
    set((prev) => ({
      position: state.position ?? prev.position,
      target: state.target ?? prev.target,
    })),
}));
