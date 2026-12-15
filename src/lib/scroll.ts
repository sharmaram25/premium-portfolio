export { sections as SECTIONS } from "../content";
export type { SectionId } from "../content";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smoothly scroll to a section (nav offset handled by CSS scroll-padding-top) and keep the URL hash in sync. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  if (window.location.hash !== `#${id}`) {
    history.replaceState(null, "", id === "home" ? window.location.pathname + window.location.search : `#${id}`);
  }
}
