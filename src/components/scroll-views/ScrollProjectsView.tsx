import { useState, useRef, useMemo } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import SectionHeader from '../SectionHeader';
import { scrollToSection } from '../../lib/scroll';
import { profile, sectionMeta, type ProjectStatus } from '../../content';

type AccentKey = 'blue' | 'emerald' | 'amber' | 'violet' | 'rose' | 'cyan';
type Filter = 'all' | 'hosted' | 'non-hosted';

const INITIAL_VISIBLE = 6;

const accentStyles: Record<AccentKey, {
  border: string;
  glow: string;
  chip: string;
  iconBg: string;
  link: string;
  thumb: string;
}> = {
  blue: {
    border: 'border-blue-400/35 hover:border-blue-300/70',
    glow: 'from-blue-500/15 via-cyan-500/10 to-blue-900/0',
    chip: 'bg-blue-500/12 text-blue-100 border-blue-300/30',
    iconBg: 'bg-blue-500/12 border border-blue-300/40 text-blue-50',
    link: 'text-blue-200',
    thumb: 'from-blue-500/40 via-slate-900/70 to-cyan-400/25',
  },
  emerald: {
    border: 'border-emerald-400/35 hover:border-emerald-300/70',
    glow: 'from-emerald-400/15 via-teal-500/10 to-emerald-900/0',
    chip: 'bg-emerald-500/12 text-emerald-50 border-emerald-300/30',
    iconBg: 'bg-emerald-500/12 border border-emerald-300/40 text-emerald-50',
    link: 'text-emerald-100',
    thumb: 'from-emerald-500/40 via-slate-900/70 to-teal-400/25',
  },
  amber: {
    border: 'border-amber-400/35 hover:border-amber-300/70',
    glow: 'from-amber-400/15 via-orange-500/10 to-amber-900/0',
    chip: 'bg-amber-500/12 text-amber-50 border-amber-300/30',
    iconBg: 'bg-amber-500/12 border border-amber-300/40 text-amber-50',
    link: 'text-amber-100',
    thumb: 'from-amber-500/40 via-slate-900/70 to-orange-400/25',
  },
  violet: {
    border: 'border-violet-400/35 hover:border-violet-300/70',
    glow: 'from-violet-500/15 via-purple-500/10 to-violet-900/0',
    chip: 'bg-violet-500/12 text-violet-50 border-violet-300/30',
    iconBg: 'bg-violet-500/12 border border-violet-300/40 text-violet-50',
    link: 'text-violet-100',
    thumb: 'from-violet-500/40 via-slate-900/70 to-fuchsia-400/25',
  },
  rose: {
    border: 'border-rose-400/35 hover:border-rose-300/70',
    glow: 'from-rose-500/15 via-pink-500/10 to-rose-900/0',
    chip: 'bg-rose-500/12 text-rose-50 border-rose-300/30',
    iconBg: 'bg-rose-500/12 border border-rose-300/40 text-rose-50',
    link: 'text-rose-100',
    thumb: 'from-rose-500/40 via-slate-900/70 to-pink-400/25',
  },
  cyan: {
    border: 'border-cyan-400/35 hover:border-cyan-300/70',
    glow: 'from-cyan-500/15 via-sky-500/10 to-cyan-900/0',
    chip: 'bg-cyan-500/12 text-cyan-50 border-cyan-300/30',
    iconBg: 'bg-cyan-500/12 border border-cyan-300/40 text-cyan-50',
    link: 'text-cyan-100',
    thumb: 'from-cyan-500/40 via-slate-900/70 to-sky-400/25',
  },
};

const ACCENT_CYCLE: AccentKey[] = ['blue', 'emerald', 'violet', 'amber', 'cyan', 'rose'];

const getVisualMeta = (tech: string[], index: number) => {
  const stack = tech.join(' ').toLowerCase();
  if (stack.includes('react') || stack.includes('three')) {
    return { accent: 'blue' as AccentKey };
  }
  if (stack.includes('python') || stack.includes('ml') || stack.includes('data')) {
    return { accent: 'emerald' as AccentKey };
  }
  if (stack.includes('api') || stack.includes('django')) {
    return { accent: 'amber' as AccentKey };
  }
  if (stack.includes('html') || stack.includes('css') || stack.includes('javascript')) {
    return { accent: 'violet' as AccentKey };
  }
  if (stack.includes('vault') || stack.includes('password') || stack.includes('secure')) {
    return { accent: 'rose' as AccentKey };
  }
  return { accent: ACCENT_CYCLE[index % ACCENT_CYCLE.length] };
};

const statusStyles: Record<ProjectStatus, { label: string; className: string; pulse?: boolean }> = {
  live: { label: 'Live', className: 'border-emerald-300/60 text-emerald-100 bg-emerald-500/15', pulse: true },
  prototype: { label: 'Prototype', className: 'border-amber-300/60 text-amber-100 bg-amber-500/15' },
  'in-progress': { label: 'In progress', className: 'border-sky-300/60 text-sky-100 bg-sky-500/15' },
  archived: { label: 'Archived', className: 'border-white/30 text-white/80 bg-white/10' },
};

const monogram = (title: string) =>
  title
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !/^(the|a|an|of)$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

// Featured projects first, original order otherwise (sort is stable).
const projectsData = [...profile.projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
const hostedCount = projectsData.filter((p) => !!p.liveUrl).length;
const filters: { id: Filter; label: string; count: number }[] = [
  { id: 'all', label: 'All', count: projectsData.length },
  { id: 'hosted', label: 'Live demo', count: hostedCount },
  { id: 'non-hosted', label: 'Code only', count: projectsData.length - hostedCount },
];
// Filters are only useful when both groups have something in them and there is enough to filter.
const showFilters = projectsData.length > 3 && hostedCount > 0 && hostedCount < projectsData.length;

export default function ScrollProjectsView() {
  const [filter, setFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);
  const meta = sectionMeta('projects');
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  const filteredProjects = useMemo(() => {
    if (filter === 'hosted') return projectsData.filter(p => !!p.liveUrl);
    if (filter === 'non-hosted') return projectsData.filter(p => !p.liveUrl);
    return projectsData;
  }, [filter]);

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_VISIBLE);
  const hiddenCount = filteredProjects.length - visibleProjects.length;

  return (
    <section
      ref={ref}
      id="projects"
      className="min-h-screen py-24 sm:py-32 px-4 sm:px-8 relative bg-gradient-to-b from-pure-black via-gray-900 to-pure-black overflow-hidden"
    >
      {/* Rotating ambient gradient (masked instead of blurred: same look, far cheaper to rotate) */}
      <motion.div
        style={{ rotate }}
        className="absolute top-[40vh] left-1/2 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-[800px] h-[800px] rounded-full bg-gradient-to-br from-primary/20 via-purple-500/10 to-accent/20 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Selected work"
          title={meta?.title ?? 'Featured Projects'}
          subtitle={meta?.subtitle ?? 'A collection of products, tools and experiments, built with modern technologies.'}
          parallax={-8}
        />

        {/* Filter bar */}
        {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10" role="group" aria-label="Filter projects">
          {filters.map(({ id, label, count }) => {
            const isActive = filter === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setFilter(id);
                  setShowAll(false);
                }}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-slate-900 border-white shadow-lg shadow-black/20'
                    : 'bg-white/5 text-white border-white/20 hover:border-white/40 hover:bg-white/10'
                }`}
              >
                {label}
                <span className={`rounded-full px-1.5 text-[11px] font-mono ${isActive ? 'bg-slate-900/10 text-slate-700' : 'bg-white/10 text-white/75'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        )}

        <motion.ul layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => {
              const visual = getVisualMeta(project.tech, index);
              const accent = accentStyles[visual.accent] ?? accentStyles.blue;
              const githubUrl = project.repoUrl;
              const liveUrl = project.liveUrl;
              const heroImage = project.image;
              const status = statusStyles[project.status ?? (liveUrl ? 'live' : 'prototype')];

              return (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, ease: 'easeOut', delay: (index % 3) * 0.08 }}
                  className="group h-full"
                >
                  <article className={`relative flex h-full flex-col overflow-hidden rounded-[24px] sm:rounded-[28px] border ${accent.border} bg-gradient-to-b from-slate-900/85 via-slate-900/70 to-slate-950/85 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.85)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_90px_-40px_rgba(0,0,0,0.95)]`}>
                    <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-primary/25 via-purple-500/15 to-accent/20 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true"></div>

                    {/* Thumbnail: real screenshot when available, otherwise an accent monogram */}
                    <div className="relative mx-5 sm:mx-6 mt-5 sm:mt-6 overflow-hidden rounded-[18px] sm:rounded-[22px] border border-white/8 bg-slate-900/50">
                      {heroImage ? (
                        <div className="relative pt-[56.25%]">
                          <img
                            src={heroImage}
                            alt={`${project.title} screenshot`}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <div className={`relative flex h-28 sm:h-32 w-full items-center justify-between overflow-hidden bg-gradient-to-br ${accent.thumb} px-5`} aria-hidden="true">
                          <span className="text-5xl sm:text-6xl font-bold tracking-tight text-white/85 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                            {monogram(project.title)}
                          </span>
                          <span className="flex flex-col items-end gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
                            {project.tech.slice(0, 2).map((t) => <span key={t}>{t}</span>)}
                          </span>
                          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:18px_18px] opacity-60" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden="true"></div>
                    </div>

                    <div className="relative flex items-start justify-between gap-3 px-6 sm:px-7 pt-5 pb-2">
                      <div className="flex flex-col gap-2 min-w-0">
                        <div className="h-1 w-14 rounded-full bg-gradient-to-r from-accent/70 via-white/70 to-primary/60" aria-hidden="true" />
                        <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight transition-transform duration-300 group-hover:translate-x-1">
                          {project.title}
                        </h3>
                      </div>
                      <span className={`relative shrink-0 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${status.className}`}>
                        {status.pulse && (
                          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300/60"></span>
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
                          </span>
                        )}
                        {status.label}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-col gap-4 px-6 sm:px-7 pb-5">
                      <p className="text-white/80 text-sm leading-relaxed line-clamp-3" title={project.summary}>
                        {project.summary}
                      </p>

                      <ul className="flex flex-wrap gap-2 pt-1" aria-label="Tech stack">
                        {project.tech.slice(0, 4).map((tech) => (
                          <li
                            key={tech}
                            className={`text-xs px-3 py-1.5 rounded-full border ${accent.chip}`}
                          >
                            {tech}
                          </li>
                        ))}
                        {project.tech.length > 4 && (
                          <li className={`text-xs px-3 py-1.5 font-semibold rounded-full border ${accent.chip}`} title={project.tech.slice(4).join(', ')}>
                            +{project.tech.length - 4}
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Actions pinned to the bottom of the card */}
                    <div className="relative z-10 mt-auto grid grid-cols-2 gap-3 px-5 sm:px-6 pb-5 pt-2">
                      {liveUrl ? (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo (opens in new tab)`}
                          className="relative inline-flex w-full items-center justify-center rounded-2xl p-[1.5px] text-sm font-semibold shadow-lg shadow-black/25 transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                          style={{ background: 'linear-gradient(90deg, rgb(var(--color-primary)) 0%, #f7f7f7 50%, rgb(var(--color-accent)) 100%)' }}
                        >
                          <span className="inline-flex w-full items-center justify-center gap-2 rounded-[15px] px-3 py-3 bg-white text-slate-900">
                            Live Demo <span aria-hidden="true">↗</span>
                          </span>
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          title="Not hosted yet"
                          className="inline-flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm font-semibold text-white/55 cursor-not-allowed"
                        >
                          Not hosted
                        </span>
                      )}

                      {githubUrl ? (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} source on GitHub (opens in new tab)`}
                          className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-2xl text-sm font-semibold border border-white/25 text-white bg-white/5 transition-all duration-200 hover:bg-white/10 hover:border-white/40 active:scale-[0.98]"
                        >
                          GitHub <span className="text-accent" aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="inline-flex items-center justify-center px-3 py-3 rounded-2xl text-sm font-semibold border border-white/10 text-white/55 bg-white/[0.03] cursor-not-allowed"
                        >
                          Private
                        </span>
                      )}
                    </div>

                    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-0 group-hover:opacity-50 transition-opacity duration-500`} aria-hidden="true"></div>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {(hiddenCount > 0 || showAll) && filteredProjects.length > INITIAL_VISIBLE && (
          <div className="mt-10 sm:mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => {
                if (showAll) scrollToSection('projects');
                setShowAll((v) => !v);
              }}
              aria-expanded={showAll}
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/10 active:scale-[0.98]"
            >
              {showAll ? 'Show fewer projects' : `Show all ${filteredProjects.length} projects`}
              <span
                className={`transition-transform duration-300 ${showAll ? 'rotate-180' : 'group-hover:translate-y-0.5'}`}
                aria-hidden="true"
              >
                ↓
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
