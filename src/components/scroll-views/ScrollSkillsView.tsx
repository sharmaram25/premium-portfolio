import { useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import SectionHeader from '../SectionHeader';
import { profile, sectionMeta, type Skill } from '../../content';

const groups = profile.skills.filter((g) => g.items.length > 0);
const hasDetail = (s: Skill) => !!(s.summary || s.detail);
const anyDetails = groups.some((g) => g.items.some(hasDetail));
const slug = (s: string) => s.replace(/\W+/g, '-').toLowerCase();

const easeCurve: [number, number, number, number] = [0.16, 1, 0.3, 1];

const categoryVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeCurve, staggerChildren: 0.035, delayChildren: 0.1 }
  }
};

const pillVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: easeCurve } }
};

export default function ScrollSkillsView() {
  // Keyed by "category::skill" so identical skill names in two groups don't collide.
  const [expanded, setExpanded] = useState<string | null>(null);
  const meta = sectionMeta('skills');

  return (
    <section
      id="skills"
      className="min-h-screen py-24 sm:py-32 px-4 sm:px-8 relative bg-pure-black overflow-hidden"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Parallax speed={20}>
          <div className="glow absolute top-1/4 right-[10%] w-[600px] h-[600px]" style={{ ['--glow-color' as string]: 'rgb(var(--color-primary) / 0.14)' }} />
        </Parallax>
        <Parallax speed={-15}>
          <div className="glow absolute top-[60vh] left-[5%] w-[500px] h-[500px]" style={{ ['--glow-color' as string]: 'rgb(var(--color-accent) / 0.12)' }} />
        </Parallax>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="What I work with"
          title={meta?.title ?? 'Skills & Technologies'}
          subtitle={meta?.subtitle ?? (anyDetails ? 'Expertise across the modern development stack. Tap a skill for details.' : 'Expertise across the modern development stack.')}
        />

        <div className={`grid gap-5 sm:gap-6 ${groups.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'}`}>
          {groups.map((group, gi) => {
            const selected = group.items.find((s) => expanded === `${group.category}::${s.name}`);
            const panelId = `skill-detail-${slug(group.category)}`;
            // An odd last card spans both columns so the grid never ends with a gap.
            const spanFull = groups.length > 1 && groups.length % 2 === 1 && gi === groups.length - 1;

            return (
              <motion.div
                key={group.category}
                variants={categoryVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className={`p-5 sm:p-8 bg-gradient-to-br from-white/[0.05] to-white/[0.08] rounded-2xl border border-white/10 hover:border-primary/40 transition-colors duration-500 ${spanFull ? 'lg:col-span-2' : ''}`}
              >
                <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
                  <div className="flex items-center gap-3 min-w-0">
                    {group.icon && <span className="text-xl sm:text-2xl text-primary-text" aria-hidden="true">{group.icon}</span>}
                    <h3 className="text-lg sm:text-2xl font-bold gradient-text uppercase tracking-wide truncate">
                      {group.category}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-mono text-white/65" aria-label={`${group.items.length} skills`}>
                    {group.items.length}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2 sm:gap-3">
                  {group.items.map((skill) => {
                    const key = `${group.category}::${skill.name}`;
                    const isOpen = expanded === key;
                    const base = 'block px-3.5 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-[15px] rounded-lg border transition-colors duration-300';
                    return (
                      <motion.li key={skill.name} variants={pillVariants}>
                        {hasDetail(skill) ? (
                          <motion.button
                            type="button"
                            onClick={() => setExpanded(isOpen ? null : key)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className={`${base} ${
                              isOpen
                                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30'
                                : 'bg-white/[0.06] text-white border-white/20 hover:border-accent hover:text-accent'
                            }`}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {skill.name}
                          </motion.button>
                        ) : (
                          <span className={`${base} bg-white/[0.04] text-white/90 border-white/15`}>{skill.name}</span>
                        )}
                      </motion.li>
                    );
                  })}
                </ul>

                <AnimatePresence initial={false}>
                  {selected && (
                    <motion.div
                      key="detail"
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: easeCurve }}
                      className="overflow-hidden"
                      aria-live="polite"
                    >
                      <div className="relative mt-5 sm:mt-6 p-5 sm:p-6 bg-black/50 rounded-xl border border-accent/30">
                        <button
                          type="button"
                          onClick={() => setExpanded(null)}
                          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                          aria-label={`Close ${selected.name} details`}
                        >
                          ✕
                        </button>
                        <p className="text-white font-semibold mb-1 pr-8">{selected.name}</p>
                        {selected.summary && <p className="text-accent text-sm mb-2">{selected.summary}</p>}
                        {selected.detail && <p className="text-white/75 text-sm leading-relaxed">{selected.detail}</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
