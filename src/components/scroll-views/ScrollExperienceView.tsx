import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '../SectionHeader';
import { profile, sectionMeta } from '../../content';

const experiences = profile.experience;
/** Roles shown before the "show more" button. */
const INITIAL_VISIBLE = 4;
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ScrollExperienceView() {
  const meta = sectionMeta('experience');
  // Most recent role starts open so the section has substance at first glance.
  const [expanded, setExpanded] = useState<Set<number>>(() => new Set(experiences.length ? [0] : []));
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? experiences : experiences.slice(0, INITIAL_VISIBLE);
  const hidden = experiences.length - visible.length;

  const toggle = (i: number) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section
      id="experience"
      className="min-h-screen py-24 sm:py-32 px-4 sm:px-8 relative bg-gradient-to-br from-pure-black to-gray-900"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Where I've worked"
          title={meta?.title ?? 'Professional Experience'}
          subtitle={meta?.subtitle}
        />

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-[11px] md:left-8 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20"
            aria-hidden="true"
          />

          <ol className="space-y-5 sm:space-y-6">
            <AnimatePresence initial={false}>
              {visible.map((exp, index) => {
                const isOpen = expanded.has(index);
                const panelId = `exp-panel-${index}`;
                return (
                  <motion.li
                    key={`${exp.company}-${exp.role}-${index}`}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease, delay: Math.min(index, 3) * 0.08 }}
                    className="relative group pl-9 md:pl-20"
                  >
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-[5px] md:left-[26px] top-8 h-3.5 w-3.5 rounded-full border-[3px] border-black z-10 transition-all duration-300 ${
                        isOpen ? 'bg-primary scale-125 shadow-[0_0_0_4px_rgb(var(--color-primary)/0.25)]' : 'bg-accent group-hover:scale-125'
                      }`}
                      aria-hidden="true"
                    />

                    <div
                      className={`relative bg-gradient-to-br from-white/[0.08] to-white/[0.04] rounded-2xl border transition-colors duration-500 overflow-hidden ${
                        isOpen ? 'border-primary/40' : 'border-white/10 hover:border-primary/40'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-accent/0 group-hover:from-primary/[0.07] group-hover:to-accent/[0.07] transition-all duration-500" aria-hidden="true" />

                      <button
                        type="button"
                        onClick={() => toggle(index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="relative z-10 block w-full text-left p-5 sm:p-7 rounded-2xl"
                      >
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 md:gap-6">
                          <div className="min-w-0">
                            <h3 className="text-lg sm:text-2xl font-bold text-white mb-1 transition-colors group-hover:text-primary-text">
                              {exp.role}
                            </h3>
                            <p className="text-accent font-semibold text-base sm:text-lg">{exp.company}</p>
                            {(exp.location || exp.type) && (
                              <p className="mt-1 text-sm text-white/65">
                                {[exp.type, exp.location].filter(Boolean).join(' · ')}
                              </p>
                            )}
                          </div>
                          <span className="self-start shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1.5 bg-black/40 text-primary-text border border-primary/40 rounded-full whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>

                        <span className="mt-4 text-sm font-medium text-accent inline-flex items-center gap-2">
                          {isOpen ? 'Hide details' : `Show ${exp.highlights.length} highlight${exp.highlights.length === 1 ? '' : 's'}`}
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="inline-block"
                            aria-hidden="true"
                          >
                            ↓
                          </motion.span>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="details"
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease }}
                            className="relative z-10 overflow-hidden"
                          >
                            <div className="mx-5 sm:mx-7 mb-5 sm:mb-7 border-t border-white/10 pt-5">
                              <ul className="space-y-3">
                                {exp.highlights.map((detail, i) => (
                                  <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 + i * 0.06 }}
                                    className="flex gap-3 text-white/80 text-sm sm:text-base"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
                                    <span className="leading-relaxed">{detail}</span>
                                  </motion.li>
                                ))}
                              </ul>
                              {exp.tech && exp.tech.length > 0 && (
                                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                                  {exp.tech.map((t) => (
                                    <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
                                      {t}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>

          {(hidden > 0 || showAll) && experiences.length > INITIAL_VISIBLE && (
            <div className="mt-8 pl-9 md:pl-20">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10 active:scale-[0.98]"
              >
                {showAll ? 'Show fewer roles' : `Show ${hidden} earlier role${hidden === 1 ? '' : 's'}`}
                <span className={`transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} aria-hidden="true">↓</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
