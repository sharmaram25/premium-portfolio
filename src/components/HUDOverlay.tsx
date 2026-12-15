import StatusPill from "../ui/StatusPill";
import SurfaceButton from "../ui/SurfaceButton";
import { useExperienceStore } from "../store/useExperienceStore";

function HUDOverlay() {
  const meta = useExperienceStore((s) => s.meta);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <StatusPill label={meta.tagline} />
        <div className="flex flex-wrap gap-2">
          <SurfaceButton label="Play narrative" onClick={() => meta.onPrimary()} />
          <SurfaceButton label="Toggle music" variant="ghost" onClick={() => meta.onSecondary()} />
        </div>
      </div>
    </div>
  );
}

export default HUDOverlay;
