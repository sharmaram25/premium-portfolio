import { create } from "zustand";

export type PerfMode = "high" | "low";

type PreferencesState = {
  perfMode: PerfMode;
  setPerfMode: (mode: PerfMode) => void;
};

export const usePreferencesStore = create<PreferencesState>((set) => ({
  perfMode: "high",
  setPerfMode: (mode) => set({ perfMode: mode }),
}));
