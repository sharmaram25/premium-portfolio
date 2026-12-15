import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SunsetHeroProps {
  title?: string;
  eyebrow?: string;
  description?: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  onScrollCue?: () => void;
  scrollCueLabel?: string;
  /** Show a pulsing green dot in the eyebrow pill (e.g. "available for work") */
  showStatusDot?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function SunsetHero({
  title,
  eyebrow,
  description,
  primaryAction,
  secondaryAction,
  onScrollCue,
  scrollCueLabel = "Scroll down",
  showStatusDot = true,
  className,
  children,
}: SunsetHeroProps) {
  const titleWords = title?.split(/\s+/).filter(Boolean) || [];
  // Hyphenated names may wrap after the hyphen, so measure hyphen-separated chunks.
  const chunksOf = (word: string) => word.split(/(?<=-)/);
  const longestWord = Math.max(0, ...titleWords.flatMap(chunksOf).map((w) => w.length));
  // Long names get a smaller type scale so no single word overflows a phone screen.
  const titleSize =
    longestWord > 14
      ? "text-[1.75rem] sm:text-5xl md:text-6xl lg:text-7xl"
      : longestWord > 11
      ? "text-[2.25rem] sm:text-6xl md:text-7xl lg:text-8xl"
      : longestWord > 8
        ? "text-[2.75rem] sm:text-7xl md:text-8xl lg:text-[7rem]"
        : "text-[3.25rem] sm:text-7xl md:text-8xl lg:text-9xl";
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  // The animated background is the most expensive thing on the page;
  // stop it entirely while the hero is scrolled out of view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-pure-black",
        !onScreen && "hero-paused",
        className
      )}
      aria-label="Introduction"
    >
      {/* Sunset Gradient Background */}
      <div className="absolute inset-0 overflow-hidden opacity-40" aria-hidden="true">
        <div className="hero-sunset" />
        <div className="hero-bands" />
      </div>

      {/* Vignette Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.8) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content Layer */}
      {children ? (
        <div className="relative z-10 w-full">{children}</div>
      ) : (
        <div className="relative z-10 container mx-auto px-5 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-5xl mx-auto"
          >
            {eyebrow && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mx-auto mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em] text-white/85 backdrop-blur-sm"
              >
                {showStatusDot && (
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                  </span>
                )}
                {eyebrow}
              </motion.p>
            )}

            {/* Animated Title */}
            {title && (
              <h1
                className={cn(titleSize, "leading-[1.05] font-bold mb-6 tracking-tight text-white")}
                aria-label={title}
              >
                {titleWords.map((word, wordIndex) => (
                  <span key={wordIndex} className="inline-block mr-3 sm:mr-4 last:mr-0 mb-2" aria-hidden="true">
                    {chunksOf(word).map((chunk, chunkIndex, all) => {
                      const offset = all.slice(0, chunkIndex).join("").length;
                      return (
                    <span key={chunkIndex} className="inline-block whitespace-nowrap">
                    {chunk.split("").map((char, i) => ({ letter: char, letterIndex: offset + i })).map(({ letter, letterIndex }) => (
                      <motion.span
                        key={`${wordIndex}-${letterIndex}`}
                        initial={reduceMotion ? false : { y: 60, opacity: 0, filter: "blur(8px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        transition={{
                          delay: wordIndex * 0.04 + letterIndex * 0.015,
                          type: "spring",
                          stiffness: 120,
                          damping: 16,
                        }}
                        whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
                        className="inline-block text-transparent bg-clip-text bg-gradient-to-br from-amber-200 via-white to-blue-200 drop-shadow-[0_10px_25px_rgba(255,255,255,0.25)] cursor-default"
                      >
                        {letter}
                      </motion.span>
                    ))}
                    </span>
                      );
                    })}
                  </span>
                ))}
              </h1>
            )}

            {/* Description */}
            {description && (
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-base sm:text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed text-balance"
              >
                {description}
              </motion.p>
            )}

            {/* Action Buttons */}
            {(primaryAction || secondaryAction) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-xs sm:max-w-none mx-auto"
              >
                {primaryAction && (
                  <button
                    type="button"
                    onClick={primaryAction.onClick}
                    className="px-8 py-4 text-base sm:text-lg font-semibold rounded-full bg-amber-400 text-slate-900 shadow-[0_10px_40px_-12px_rgba(251,191,36,0.65)] hover:shadow-[0_12px_45px_-10px_rgba(251,191,36,0.8)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {primaryAction.label}
                  </button>
                )}

                {secondaryAction && (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    className="px-8 py-4 text-base sm:text-lg font-semibold rounded-full bg-white/90 text-slate-900 border border-white/70 shadow-[0_10px_40px_-12px_rgba(255,255,255,0.55)] hover:bg-white hover:shadow-[0_12px_45px_-10px_rgba(255,255,255,0.75)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {secondaryAction.label}
                  </button>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      )}

      {onScrollCue && (
        <motion.button
          type="button"
          onClick={onScrollCue}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 rounded-full px-3 py-2 text-[10px] uppercase tracking-[0.3em] text-white/65 hover:text-white transition-colors"
          aria-label={scrollCueLabel}
        >
          <span>Scroll</span>
          <span className="flex h-9 w-5 justify-center rounded-full border border-white/30 pt-1.5" aria-hidden="true">
            <span className="h-2 w-1 rounded-full bg-white/70 animate-scroll-cue" />
          </span>
        </motion.button>
      )}
    </section>
  );
}
