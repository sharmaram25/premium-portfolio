import { useState, useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { scrollToSection } from '../../lib/scroll';
import { profile, type LinkType } from '../../content';

const { person, contact } = profile;

const formatTime = (timeZone: string) => {
  try {
    return new Date().toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false });
  } catch {
    return null; // invalid time zone or no ICU data
  }
};

/** "UTC+05:30" for the configured zone, computed rather than hard-coded. */
const utcOffset = (timeZone: string) => {
  try {
    const part = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' })
      .formatToParts(new Date())
      .find((p) => p.type === 'timeZoneName')?.value;
    return part?.replace('GMT', 'UTC') || null;
  } catch {
    return null;
  }
};

const svg = (children: ReactNode, filled = false) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    {...(filled
      ? { fill: 'currentColor' }
      : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })}
  >
    {children}
  </svg>
);

const ICONS: Record<LinkType, ReactNode> = {
  email: svg(<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>),
  github: svg(<path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.12 10.12 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />, true),
  linkedin: svg(<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />, true),
  twitter: svg(<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />, true),
  website: svg(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></>),
  phone: svg(<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />),
  dribbble: svg(<><circle cx="12" cy="12" r="9" /><path d="M8.5 3.7c3.6 4.6 5.8 10 6.6 16.8M3.1 10.6c5.6.3 10.6-.8 14.8-3.6M5.6 18.3c3.4-4.4 8.3-5.9 15.3-4.6" /></>),
  youtube: svg(<><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" /></>),
  other: svg(<><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" /><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" /></>),
};

const isExternal = (href: string) => !/^(mailto:|tel:|#)/.test(href);

/** Copy text, falling back to a hidden textarea when the async Clipboard API is unavailable (http, older Safari). */
async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function ScrollConnectView() {
  const [copied, setCopied] = useState<{ id: number; ok: boolean } | null>(null);
  const tz = person.timezone;
  const [time, setTime] = useState(() => (tz ? formatTime(tz) : null));
  const offset = tz ? utcOffset(tz) : null;
  const resetTimer = useRef<number>();

  useEffect(() => {
    if (!tz) return;
    const interval = window.setInterval(() => setTime(formatTime(tz)), 15000);
    return () => window.clearInterval(interval);
  }, [tz]);
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const handleCopy = async (value: string, id: number) => {
    const ok = await copyText(value);
    setCopied({ id, ok });
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopied(null), 2000);
  };

  const hasLinks = contact.links.length > 0;

  return (
    <section
      id="connect"
      className="min-h-screen flex items-center justify-center py-24 sm:py-28 px-4 sm:px-8 relative overflow-hidden bg-[#05060c]"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Parallax speed={-18}>
          <div className="glow absolute -left-20 top-10 w-[520px] h-[520px]" style={{ ['--glow-color' as string]: 'rgb(var(--color-primary) / 0.16)' }} />
        </Parallax>
        <Parallax speed={-24}>
          <div className="glow absolute -right-24 top-[50vh] w-[560px] h-[560px]" style={{ ['--glow-color' as string]: 'rgba(168,85,247,0.14)' }} />
        </Parallax>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_80%_10%,rgb(var(--color-accent)/0.08),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(0,255,255,0.05),transparent_35%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:32px_32px] opacity-30" />
      </div>

      <div className="max-w-6xl w-full relative z-10">
        <div className={`grid grid-cols-1 gap-10 items-center ${hasLinks ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]' : 'max-w-3xl mx-auto text-center'}`}>
          {/* Left: intro + status */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="min-w-0 space-y-7 sm:space-y-8"
          >
            {person.availability && (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white/85">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                <span>{person.availability}</span>
              </div>
            )}

            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
                {contact.heading}
              </h2>
              <p className="text-white/75 text-base sm:text-lg leading-relaxed max-w-2xl">{contact.blurb}</p>
            </div>

            {contact.chips && contact.chips.length > 0 && (
              <ul className={`flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm text-white/85 ${hasLinks ? '' : 'justify-center'}`}>
                {contact.chips.map((c) => (
                  <li key={c} className="rounded-full border border-white/15 bg-white/5 px-3 sm:px-4 py-2">{c}</li>
                ))}
              </ul>
            )}

            {tz && time && (
              <div className={`flex flex-wrap items-center gap-3 text-xs text-white font-mono tracking-[0.08em] ${hasLinks ? '' : 'justify-center'}`}>
                <div className="flex items-center rounded-lg border border-white/20 bg-black/70 px-3 py-2 shadow-[0_0_0_2px_rgba(255,255,255,0.06)]">
                  <span className="text-[10px] uppercase text-white/70 mr-2">Local</span>
                  <time className="text-base leading-none tabular-nums">{time}</time>
                </div>
                <span className="text-white/70">
                  {person.location ?? tz.split('/').pop()?.replace(/_/g, ' ')}
                  {offset && ` · ${offset}`}
                </span>
              </div>
            )}
          </motion.div>

          {/* Right: contact card list */}
          {hasLinks && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
              className="min-w-0 p-5 sm:p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.04] backdrop-blur-xl shadow-[0_30px_120px_-60px_rgba(0,0,0,0.9)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/70">Direct lines</p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">Prefer a quick ping? Use these.</h3>
                </div>
                {contact.responseNote && (
                  <div className="rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-100">
                    {contact.responseNote}
                  </div>
                )}
              </div>

              <ul className="space-y-3 sm:space-y-4">
                {contact.links.map((info, index) => {
                  const state = copied?.id === index ? copied : null;
                  const external = isExternal(info.href);
                  const copyable = info.copyable ?? true;
                  return (
                    <motion.li
                      key={`${info.type}-${info.href}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-5 transition-colors hover:border-white/25"
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-white/10 via-white/0 to-white/5" aria-hidden="true" />
                      <div className="relative flex items-center gap-3 sm:gap-4">
                        <div className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center text-white border border-white/15 transition-transform duration-300 group-hover:scale-105" aria-hidden="true">
                          {ICONS[info.type] ?? ICONS.other}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/70 mb-0.5 sm:mb-1">{info.label}</p>
                          <a
                            href={info.href}
                            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="block truncate text-sm sm:text-base text-white font-semibold hover:text-primary-text transition-colors after:absolute after:inset-0 after:content-['']"
                          >
                            {info.value}
                            {external && <span className="sr-only"> (opens in new tab)</span>}
                          </a>
                        </div>
                        {copyable && (
                          <motion.button
                            type="button"
                            onClick={() => handleCopy(info.value, index)}
                            aria-label={`Copy ${info.label}`}
                            className={`relative z-10 shrink-0 min-w-[4.5rem] px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-full border transition-colors ${
                              state?.ok
                                ? 'border-emerald-300 bg-emerald-300/20 text-emerald-50'
                                : state && !state.ok
                                  ? 'border-rose-300/70 bg-rose-400/15 text-rose-50'
                                  : 'border-white/25 text-white hover:border-white/60 hover:bg-white/5'
                            }`}
                            whileTap={{ scale: 0.95 }}
                          >
                            {state ? (state.ok ? 'Copied ✓' : 'Failed') : 'Copy'}
                          </motion.button>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Screen-reader announcement for copy results */}
              <p className="sr-only" role="status" aria-live="polite">
                {copied ? (copied.ok ? 'Copied to clipboard' : 'Could not copy') : ''}
              </p>
            </motion.div>
          )}
        </div>

        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 sm:mt-16 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-white/65 text-sm sm:flex-row sm:text-left"
        >
          <p>
            © {new Date().getFullYear()} {person.name}
            {contact.footerNote && <> — {contact.footerNote}</>}
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/80 transition-colors hover:border-white/40 hover:text-white"
          >
            Back to top
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true">↑</span>
          </button>
        </motion.footer>
      </div>
    </section>
  );
}
