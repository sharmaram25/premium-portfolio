import { motion } from 'framer-motion';
import Card from '../Card';

const glow = 'shadow-[0_15px_50px_-20px_rgba(0,0,0,0.6)]';

export default function EducationView() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-10 text-center"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-gold/80">Learning Journey</p>
        <h2 className="text-4xl sm:text-5xl font-semibold text-white mt-3 mb-3">
          Education
        </h2>
        <div className="mx-auto h-1 w-28 rounded-full bg-gradient-to-r from-gold via-white to-ocean-blue"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <Card className={`relative overflow-hidden p-8 sm:p-10 bg-gradient-to-br from-slate-900/70 via-slate-900/55 to-slate-950/80 border border-white/10 ${glow}`}>
          <div className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-gradient-to-br from-ocean-blue/30 via-purple-500/20 to-gold/25 blur-3xl" />
          <div className="absolute right-6 bottom-6 h-20 w-32 rounded-full bg-gradient-to-r from-gold/25 via-white/10 to-transparent blur-2xl" />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <motion.div
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-ocean-blue via-white/20 to-gold text-white text-2xl font-bold border border-white/20 shadow-lg"
              whileHover={{ rotate: -4, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 220, damping: 15 }}
            >
              A
            </motion.div>

            <div className="flex-1 space-y-3 text-white">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl sm:text-3xl font-semibold">Bachelor of Technology (B.Tech)</h3>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">Full-time • CGPA 8.7</span>
              </div>
              <p className="text-ocean-blue/90 font-medium">Computer Science and Engineering</p>
              <p className="text-white/70">University of Lisbon</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-white border border-white/15">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 animate-ping" />
                  2022 – 2026
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-white border border-white/15">
                  <span className="text-gold">★</span>
                  Dean’s List • 2x
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-white border border-white/15">
                  <span className="text-gold">↗</span>
                  Clubs: Coding, AI/ML
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 pt-3 text-sm text-white/80">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-white font-semibold">Key Courses</p>
                  <p className="text-white/70">DSA, DBMS, OS, Networks, AI/ML</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-white font-semibold">Highlights</p>
                  <p className="text-white/70">Hackathons • Teaching Assistant</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-white font-semibold">Focus</p>
                  <p className="text-white/70">Full-stack, 3D Web, Systems</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
