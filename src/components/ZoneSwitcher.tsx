import { useMemo } from "react";
import { useExperienceStore } from "../store/useExperienceStore";

function ZoneSwitcher() {
  const { zones, activeZone, setActiveZone } = useExperienceStore();
  const items = useMemo(() => Object.entries(zones), [zones]);

  return (
    <nav className="flex flex-wrap gap-2 max-w-md justify-end">
      {items.map(([key, zone]) => (
        <button
          key={key}
          onClick={() => setActiveZone(key)}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
            activeZone === key
              ? 'bg-ocean-blue text-white'
              : 'text-deep-navy hover:bg-gray-100'
          }`}
        >
          {zone.label}
        </button>
      ))}
    </nav>
  );
}

export default ZoneSwitcher;
