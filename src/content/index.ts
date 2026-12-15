// Swap this import to switch the whole site to another content file,
// e.g. `import { profile } from "./my-profile";`
import { profile } from "./profile";
import type { Portfolio, SectionId } from "./types";

export { profile };
export type * from "./types";

type SectionMeta = { id: SectionId; label: string; title?: string; subtitle?: string };

const DEFAULTS: Record<Exclude<SectionId, "home">, { label: string; hasContent: (p: Portfolio) => boolean }> = {
  about: { label: "About", hasContent: (p) => (Array.isArray(p.person.bio) ? p.person.bio.length > 0 : !!p.person.bio) },
  skills: { label: "Skills", hasContent: (p) => p.skills.some((g) => g.items.length > 0) },
  projects: { label: "Projects", hasContent: (p) => p.projects.length > 0 },
  experience: { label: "Experience", hasContent: (p) => p.experience.length > 0 },
  education: { label: "Education", hasContent: (p) => p.education.length > 0 },
  connect: { label: "Connect", hasContent: (p) => p.contact.links.length > 0 || !!p.contact.heading },
};

/** Sections that will actually render, in page order. Drives both the page and the navbar. */
export const sections: SectionMeta[] = [
  { id: "home", label: "Home" },
  ...(Object.keys(DEFAULTS) as Exclude<SectionId, "home">[])
    .filter((id) => DEFAULTS[id].hasContent(profile) && !profile.sections?.[id]?.hidden)
    .map((id) => ({
      id,
      label: profile.sections?.[id]?.label ?? DEFAULTS[id].label,
      title: profile.sections?.[id]?.title,
      subtitle: profile.sections?.[id]?.subtitle,
    })),
];

export const sectionMeta = (id: SectionId) => sections.find((s) => s.id === id);

/** Returns the section after `id` in page order (used by the hero scroll cue). */
export const nextSection = (id: SectionId) => sections[sections.findIndex((s) => s.id === id) + 1]?.id;

/** Convert "#0A6CFF" to "10 108 255" for use in `rgb(var(--x) / <alpha>)`. */
export function hexToRgbChannels(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export function applyTheme(theme = profile.theme) {
  const root = document.documentElement.style;
  root.setProperty("--color-primary", hexToRgbChannels(theme.primary));
  root.setProperty("--color-primary-text", hexToRgbChannels(theme.primaryText));
  root.setProperty("--color-accent", hexToRgbChannels(theme.accent));
}
