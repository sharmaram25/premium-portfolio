import { useEffect, useRef } from "react";
import type { Group } from "three";
import type { ZoneId } from "../store/useExperienceStore";
import { useZoneRegistry, type HotspotSpec } from "../store/useZoneRegistry";

export function useRegisterZone(id: ZoneId, hotspots: HotspotSpec[] = []) {
  const ref = useRef<Group>(null);
  const registerZone = useZoneRegistry((s) => s.registerZone);
  const unregisterZone = useZoneRegistry((s) => s.unregisterZone);
  const updateHotspots = useZoneRegistry((s) => s.updateHotspots);

  useEffect(() => {
    registerZone({ id, ref, hotspots });
    return () => unregisterZone(id);
  }, [id, registerZone, unregisterZone, hotspots]);

  useEffect(() => {
    updateHotspots(id, hotspots);
  }, [id, hotspots, updateHotspots]);

  return ref;
}
