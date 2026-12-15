import { useMemo } from "react";
import { useExperienceStore, type ZoneId } from "../store/useExperienceStore";
import { usePreferencesStore } from "../store/usePreferencesStore";

const scale = 10; // minimap scale factor

function PerfToggle() {
  const perfMode = usePreferencesStore((s) => s.perfMode);
  const setPerfMode = usePreferencesStore((s) => s.setPerfMode);

  return (
    <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs text-sand shadow-lg">
      <span className="uppercase tracking-[0.16em] text-mist">Graphics</span>
      <button
        type="button"
        className={`rounded-full px-2 py-1 ${perfMode === "low" ? "bg-accent text-ink" : "bg-white/10 text-mist"}`}
        onClick={() => setPerfMode("low")}
      >
        Low
      </button>
      <button
        type="button"
        className={`rounded-full px-2 py-1 ${perfMode === "high" ? "bg-accent text-ink" : "bg-white/10 text-mist"}`}
        onClick={() => setPerfMode("high")}
      >
        High
      </button>
    </div>
  );
}

function MiniMap() {
  const zones = useExperienceStore((s) => s.zones);
  const active = useExperienceStore((s) => s.activeZone);
  const setActive = useExperienceStore((s) => s.setActiveZone);

  const entries = useMemo(
    () => Object.entries(zones).map(([id, z]) => ({ id: id as ZoneId, position: z.position, label: z.label })),
    [zones]
  );

  return (
    <div className="pointer-events-auto w-48 rounded-xl border border-white/15 bg-black/60 p-3 text-xs text-sand shadow-lg">
      <div className="flex items-center justify-between pb-2 text-[11px] uppercase tracking-[0.16em] text-mist">
        <span>Minimap</span>
        <span className="text-[10px] text-white/50">Top-down</span>
      </div>
      <div className="relative h-32 w-full rounded-lg border border-white/10 bg-white/5">
        {entries.map((item) => {
          const [x, _y, z] = item.position;
          const px = 50 + x * scale;
          const py = 50 + z * scale;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${px}%`, top: `${py}%` }}
              onClick={() => setActive(item.id)}
            >
              <span
                className={`block h-3 w-3 rounded-full border ${
                  isActive ? "border-accent bg-accent" : "border-white/40 bg-white/30"
                }`}
                aria-label={item.label}
                title={item.label}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FloatingNav() {
  const zones = useExperienceStore((s) => s.zones);
  const active = useExperienceStore((s) => s.activeZone);
  const setActive = useExperienceStore((s) => s.setActiveZone);

  return (
    <div className="pointer-events-auto mx-auto mt-6 flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs text-sand shadow-2xl backdrop-blur-xl backdrop-saturate-150">
      <div className="group relative overflow-hidden rounded-full border border-white/25 bg-white/5 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.2em] font-mono shadow-[0_14px_38px_-18px_rgba(255,255,255,0.65)]">
        <span
          className="absolute inset-0 bg-[conic-gradient(from_140deg_at_15%_50%,rgba(251,191,36,0.35),rgba(125,211,252,0.28),rgba(52,211,153,0.22),rgba(251,191,36,0.35))] opacity-60 transition duration-500 group-hover:opacity-90"
          aria-hidden="true"
        />
        <span
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.16),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(56,189,248,0.12),transparent_40%)] backdrop-blur-[2px]"
          aria-hidden="true"
        />
        <div className="relative flex items-center gap-3">
          <span className="grid grid-cols-2 gap-[2px] rounded-[6px] bg-white/8 p-[4px] shadow-[0_8px_20px_-12px_rgba(255,255,255,0.6)]" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-amber-200 via-amber-100 to-amber-300" />
            <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-sky-200 via-sky-100 to-cyan-200" />
            <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-emerald-200 via-emerald-100 to-emerald-300" />
            <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-indigo-200 via-indigo-100 to-indigo-300" />
          </span>
          <span className="bg-gradient-to-r from-amber-100 via-white to-sky-200 bg-clip-text text-transparent drop-shadow-[0_6px_20px_rgba(255,255,255,0.32)]">
            Alex Morgan
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(zones).map(([id, z]) => (
          <button
            key={id}
            type="button"
            className={`rounded-full px-4 py-2 uppercase tracking-[0.16em] transition duration-200 ${
              active === id
                ? "bg-white text-slate-900 shadow-[0_10px_30px_-12px_rgba(255,255,255,0.8)]"
                : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
            }`}
            onClick={() => setActive(id as ZoneId)}
          >
            {z.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function TooltipStrip() {
  return (
    <div className="pointer-events-none flex flex-wrap gap-2 text-[11px] text-mist">
      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">Drag to orbit</span>
      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">Scroll to zoom</span>
      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">Click nodes to expand</span>
    </div>
  );
}

function OverlayHUD() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-4 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1" />
        <FloatingNav />
        <PerfToggle />
      </div>
      <div className="flex items-end justify-between gap-3">
        <TooltipStrip />
        <MiniMap />
      </div>
    </div>
  );
}

export default OverlayHUD;
