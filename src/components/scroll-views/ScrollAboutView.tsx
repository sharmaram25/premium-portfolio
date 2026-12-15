import { motion, useScroll, useTransform } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { useRef } from 'react';
import { profile, sectionMeta } from '../../content';

export default function ScrollAboutView() {
  const { person, about } = profile;
  const meta = sectionMeta('about');
  const paragraphs = Array.isArray(person.bio) ? person.bio : [person.bio];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      ref={ref}
      id="about"
      className="min-h-screen flex items-center justify-center relative py-24 sm:py-32 px-4 sm:px-8 bg-gradient-to-b from-pure-black via-gray-900 to-pure-black"
    >
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <Parallax speed={-10}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="border-l-4 border-accent pl-6 mb-8">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60 mb-3">Who I am</p>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3">
                  {meta?.title ?? meta?.label ?? 'About'}
                </h2>
                <p className="text-primary-text text-lg sm:text-xl font-medium">{person.name}</p>
              </div>

              <div className="space-y-4 mb-8">
                {paragraphs.map((p, i) => (
                  <p key={i} className="text-white/80 text-base sm:text-lg leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              {about.facts.length > 0 && (
                <motion.dl
                  className="grid gap-3 sm:gap-4 grid-cols-1 min-[420px]:grid-cols-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
                >
                  {about.facts.map((f, i) => {
                    const gold = i % 2 === 0;
                    return (
                      <motion.div
                        key={f.label}
                        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                        className={`p-5 bg-white/[0.04] rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.07] group ${
                          gold ? 'hover:border-primary/50' : 'hover:border-accent/50'
                        }`}
                      >
                        <dt
                          className={`text-xs uppercase tracking-[0.14em] mb-1.5 transition-colors ${
                            gold ? 'text-accent group-hover:text-primary-text' : 'text-primary-text group-hover:text-accent'
                          }`}
                        >
                          {f.label}
                        </dt>
                        <dd className="text-white font-semibold text-base sm:text-lg leading-snug">{f.value}</dd>
                      </motion.div>
                    );
                  })}
                </motion.dl>
              )}
            </motion.div>
          </Parallax>

          {/* Right side - Decorative element */}
          <Parallax speed={10}>
            <motion.div
              style={{ y }}
              className="relative h-96 hidden md:block"
              aria-hidden="true"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl border border-white/10 overflow-hidden">
                <div className="glow absolute -top-28 -right-28 w-80 h-80" style={{ ['--glow-color' as string]: 'rgb(var(--color-primary) / 0.35)' }} />
                <div className="glow absolute -bottom-28 -left-28 w-80 h-80" style={{ ['--glow-color' as string]: 'rgb(var(--color-accent) / 0.35)' }} />

                {/* Animated dots pattern (CSS-driven, off the JS thread) */}
                <div className="absolute inset-0 grid grid-cols-8 gap-4 p-8 place-items-center">
                  {Array.from({ length: 32 }, (_, i) => (
                    <span
                      key={i}
                      className="w-2 h-2 bg-white/20 rounded-full animate-dot-pulse"
                      style={{ animationDelay: `${(i * 0.1).toFixed(1)}s` }}
                    />
                  ))}
                </div>

                {/* Monogram */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[9rem] font-bold leading-none tracking-tighter text-white/[0.07] select-none">
                    {person.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                </div>
              </div>
            </motion.div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
