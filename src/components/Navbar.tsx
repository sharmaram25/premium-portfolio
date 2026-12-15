import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { SECTIONS, scrollToSection, type SectionId } from "../lib/scroll";
import { profile } from "../content";

/** Tracks which section is in the middle band of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      // A thin band just above the vertical centre: whichever section crosses it is "current".
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return active;
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      aria-label={`${profile.person.name} — back to top`}
      className="group relative pointer-events-auto flex h-12 sm:h-[52px] shrink-0 items-center gap-3 overflow-hidden rounded-full border border-white/25 bg-black/40 px-4 sm:px-5 text-[11px] sm:text-sm font-mono font-semibold uppercase tracking-[0.2em] shadow-[0_14px_38px_-18px_rgba(255,255,255,0.65)] backdrop-blur-xl"
    >
      <span
        className="absolute inset-0 bg-[conic-gradient(from_140deg_at_15%_50%,rgba(251,191,36,0.22),rgba(125,211,252,0.18),rgba(52,211,153,0.18),rgba(251,191,36,0.22))] opacity-60 transition duration-500 group-hover:opacity-90"
        aria-hidden="true"
      />
      <span className="relative grid grid-cols-2 gap-[2px] rounded-[6px] bg-white/8 p-[4px] shadow-[0_8px_20px_-12px_rgba(255,255,255,0.6)] transition-transform duration-500 group-hover:rotate-90" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-amber-200 via-amber-100 to-amber-300" />
        <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-sky-200 via-sky-100 to-cyan-200" />
        <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-emerald-200 via-emerald-100 to-emerald-300" />
        <span className="h-2.5 w-2.5 rounded-[4px] bg-gradient-to-br from-indigo-200 via-indigo-100 to-indigo-300" />
      </span>
      <span className="relative max-w-[11rem] truncate sm:max-w-none bg-gradient-to-r from-amber-100 via-white to-sky-200 bg-clip-text text-transparent">
        <span className="max-[359px]:hidden">{profile.person.name}</span>
        <span className="hidden max-[359px]:inline">{profile.person.name.split(/s+/).map((w) => w[0]).join("")}</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 100;
      setVisible((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape, and if the navbar hides.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  useEffect(() => {
    if (!visible) setMenuOpen(false);
  }, [visible]);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  // "Home" is reachable via the logo, so the link list skips it.
  const links = SECTIONS.filter((s) => s.id !== "home");

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          key="header"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-6"
        >
          {/* Reading progress */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-ocean-blue via-white to-gold"
            style={{ scaleX: progress }}
            aria-hidden="true"
          />

          <nav aria-label="Primary" className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
            <Logo onClick={() => go("home")} />

            {/* Desktop links */}
            <ul className="pointer-events-auto hidden h-[52px] items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl backdrop-saturate-150 lg:flex">
              {links.map((s) => {
                const isActive = active === s.id;
                return (
                  <li key={s.id} className="relative">
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(s.id);
                      }}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative block rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                        isActive ? "text-white" : "text-white/70 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full border border-white/15 bg-white/10"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative">{s.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Mobile / tablet: current section + menu button */}
            <div className="pointer-events-auto flex items-center gap-2 lg:hidden">
              <span className="hidden sm:inline-flex h-12 items-center rounded-full border border-white/15 bg-black/40 px-4 text-xs uppercase tracking-[0.18em] text-white/70 backdrop-blur-xl">
                {SECTIONS.find((s) => s.id === active)?.label}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-xl transition-colors hover:bg-white/10"
              >
                <span className="sr-only">Menu</span>
                <span aria-hidden="true" className="relative block h-3.5 w-5">
                  <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-white transition-transform duration-300 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
                  <span className={`absolute left-0 top-[6px] h-0.5 w-5 rounded bg-white transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
                  <span className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-white transition-transform duration-300 ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </nav>

          {/* Mobile menu panel */}
          <AnimatePresence>
            {menuOpen && (
                <motion.div
                  key="panel"
                  id="mobile-menu"
                  initial={{ opacity: 0, y: -12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="pointer-events-auto mx-4 mt-3 origin-top rounded-3xl border border-white/15 bg-neutral-950/95 p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:ml-auto sm:mr-6 sm:w-72 lg:hidden"
                >
                  <ul className="flex flex-col">
                    {SECTIONS.map((s, i) => {
                      const isActive = active === s.id;
                      return (
                        <motion.li
                          key={s.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.03 * i }}
                        >
                          <a
                            href={`#${s.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              go(s.id);
                            }}
                            aria-current={isActive ? "true" : undefined}
                            className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition-colors ${
                              isActive ? "bg-white/10 text-white" : "text-white/75 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <span>{s.label}</span>
                            <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-gold" : "bg-white/15"}`} aria-hidden="true" />
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
      {/* Scrim lives outside the (transformed) header so `fixed` covers the viewport */}
      {visible && menuOpen && (
        <motion.div
          key="scrim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}
