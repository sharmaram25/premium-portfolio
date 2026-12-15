import { motion } from 'framer-motion';
import SectionHeader from '../SectionHeader';
import { profile, sectionMeta, type Education } from '../../content';

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const chipTones = [
  'border-accent/40 bg-accent/10',
  'border-primary/40 bg-primary/10',
  'border-white/20 bg-white/10',
];
const dotTones = ['bg-accent', 'bg-primary-text', 'bg-white'];

function EducationCard({ edu, index, featured }: { edu: Education; index: number; featured: boolean }) {
  const initial = edu.institution.replace(/^(the|university of)\s+/i, '').trim()[0]?.toUpperCase() ?? '•';

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease, delay: Math.min(index, 3) * 0.08 }}
      className="group"
    >
      <div
        className={`relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-slate-900/80 via-slate-900/65 to-slate-950/85 transition-colors duration-500 group-hover:border-white/25 ${
          featured ? 'px-5 py-7 sm:px-10 sm:py-12' : 'px-5 py-6 sm:px-8 sm:py-8'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 opacity-70 group-hover:opacity-100 transition-opacity duration-700" aria-hidden="true" />
        {featured && (
          <>
            <div className="glow animate-blob-breathe absolute -top-32 -right-32 h-80 w-80" style={{ ['--glow-color' as string]: 'rgb(var(--color-primary) / 0.3)' }} aria-hidden="true" />
            <div className="glow animate-blob-breathe absolute -bottom-32 -left-24 h-80 w-96" style={{ ['--glow-color' as string]: 'rgb(var(--color-accent) / 0.25)', animationDelay: '-2.5s', animationDuration: '5.5s' }} aria-hidden="true" />
          </>
        )}

        <div className={`relative z-10 flex flex-col ${featured ? 'gap-8' : 'gap-6'}`}>
          <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
            <motion.div
              className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-white/15 to-accent font-bold text-white border border-white/20 shadow-lg ${
                featured ? 'h-16 w-16 text-2xl' : 'h-12 w-12 text-xl'
              }`}
              whileHover={{ rotate: -4, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 220, damping: 15 }}
              aria-hidden="true"
            >
              {initial}
            </motion.div>

            <div className="flex-1 min-w-0 space-y-2.5 text-white">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <h3 className={`${featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'} font-semibold`}>{edu.degree}</h3>
                {edu.grade && (
                  <span className="inline-flex items-center rounded-full border border-accent/50 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    {edu.grade}
                  </span>
                )}
                {edu.tags?.map((t) => (
                  <span key={t} className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/85">
                    {t}
                  </span>
                ))}
              </div>
              {edu.field && <p className="text-primary-text font-medium">{edu.field}</p>}
              <p className="text-white/80">
                {edu.institution}
                {edu.location && <span className="text-white/60"> · {edu.location}</span>}
              </p>

              <div className="pt-1">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-white border border-white/15">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
                  {edu.period}
                </span>
              </div>
            </div>
          </div>

          {edu.details && edu.details.length > 0 && (
            <dl className={`grid gap-3 sm:gap-4 text-sm ${edu.details.length >= 3 ? 'md:grid-cols-3' : edu.details.length === 2 ? 'sm:grid-cols-2' : ''}`}>
              {edu.details.map((d) => (
                <div key={d.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <dt className="text-white font-semibold">{d.label}</dt>
                  <dd className="text-white/75 mt-0.5">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {edu.highlights && edu.highlights.length > 0 && (
            <ul className="flex flex-wrap gap-2 sm:gap-3 text-white/85 text-sm" aria-label="Highlights">
              {edu.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 ${chipTones[i % chipTones.length]}`}
                  whileHover={{ scale: 1.03 }}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${dotTones[i % dotTones.length]}`} aria-hidden="true" />
                  {h}
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ScrollEducationView() {
  const meta = sectionMeta('education');
  const items = profile.education;

  return (
    <section
      id="education"
      className="min-h-screen flex items-center justify-center py-24 sm:py-28 px-4 sm:px-10 relative bg-gradient-to-b from-pure-black via-gray-900 to-pure-black overflow-hidden"
    >
      <div className="max-w-5xl w-full relative">
        <div className="absolute inset-x-0 -top-40 h-72 bg-[radial-gradient(ellipse_at_top,rgb(var(--color-primary)/0.18),transparent_70%)] pointer-events-none" aria-hidden="true" />
        <div className="glow absolute -left-32 top-20 h-56 w-72" style={{ ['--glow-color' as string]: 'rgb(var(--color-accent) / 0.14)' }} aria-hidden="true" />
        <div className="glow absolute -right-32 bottom-10 h-64 w-80" style={{ ['--glow-color' as string]: 'rgb(var(--color-primary) / 0.16)' }} aria-hidden="true" />

        <SectionHeader eyebrow="Learning journey" title={meta?.title ?? 'Education'} subtitle={meta?.subtitle} parallax={-6} />

        <div className="relative space-y-5 sm:space-y-6">
          {items.map((edu, i) => (
            <EducationCard key={`${edu.institution}-${edu.degree}`} edu={edu} index={i} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
