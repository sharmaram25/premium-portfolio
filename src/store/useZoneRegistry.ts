import { create } from "zustand";
import type { Group } from "three";
import type { ZoneId } from "./useExperienceStore";

export type HotspotSpec = {
  id: string;
  label: string;
  to: ZoneId;
  position: [number, number, number];
};

export type ZoneRegistration = {
  id: ZoneId;
  ref: React.RefObject<Group>;
  hotspots: HotspotSpec[];
};

type RegistryState = {
  zones: Partial<Record<ZoneId, ZoneRegistration>>;
  registerZone: (payload: ZoneRegistration) => void;
  unregisterZone: (id: ZoneId) => void;
  updateHotspots: (id: ZoneId, hotspots: HotspotSpec[]) => void;
};

export const useZoneRegistry = create<RegistryState>((set) => ({
  zones: {},
  registerZone: (payload) =>
    set((state) => ({
      zones: { ...state.zones, [payload.id]: payload },
    })),
  unregisterZone: (id) =>
    set((state) => {
      const next = { ...state.zones };
      delete next[id];
      return { zones: next };
    }),
  updateHotspots: (id, hotspots) =>
    set((state) => {
      const zone = state.zones[id];
      if (!zone) return state;
      return {
        zones: {
          ...state.zones,
          [id]: { ...zone, hotspots },
        },
      };
    }),
}));
