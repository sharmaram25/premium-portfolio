import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";

type Props = {
  eyebrow?: string;
  /** The last word is rendered in the brand gradient */
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  parallax?: number;
};

export default function SectionHeader({ eyebrow, title, subtitle, align = "center", parallax = -5 }: Props) {
  const words = title.trim().split(/\s+/);
  const last = words.pop();
  const lead = words.join(" ");
  const centered = align === "center";

  return (
    <Parallax speed={parallax}>
      <motion.header
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`mb-10 sm:mb-16 ${centered ? "text-center" : "text-left"}`}
      >
        {eyebrow && (
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        )}
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white text-balance">
          {lead && <>{lead} </>}
          <span className="gradient-text">{last}</span>
        </h2>
        <div
          className={`mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-primary via-white/80 to-accent ${centered ? "mx-auto" : ""}`}
          aria-hidden="true"
        />
        {subtitle && (
          <p className={`mt-5 text-base sm:text-lg text-white/70 max-w-2xl leading-relaxed ${centered ? "mx-auto" : ""}`}>
            {subtitle}
          </p>
        )}
      </motion.header>
    </Parallax>
  );
}
