/**
 * Shape of the portfolio content. Everything the site displays comes from an
 * object of this type (see `profile.ts`). Optional fields can simply be left
 * out; empty arrays hide the corresponding section and its nav link.
 */

export type SectionId = "home" | "about" | "skills" | "projects" | "experience" | "education" | "connect";

export type LinkType =
  | "email"
  | "github"
  | "linkedin"
  | "twitter"
  | "website"
  | "phone"
  | "dribbble"
  | "youtube"
  | "other";

export interface ContactLink {
  type: LinkType;
  /** Small caption above the value, e.g. "Email" */
  label: string;
  /** Text shown (and copied), e.g. "you@example.com" */
  value: string;
  /** Destination. `mailto:` / `tel:` links open in the same tab, everything else in a new tab. */
  href: string;
  /** Show a "Copy" button next to the link (default: true) */
  copyable?: boolean;
}

export interface Skill {
  name: string;
  /** One-line summary, shown when the skill is tapped */
  summary?: string;
  /** Longer description, shown under the summary */
  detail?: string;
}

export interface SkillGroup {
  category: string;
  /** Any short glyph or emoji used as the category marker (optional) */
  icon?: string;
  items: Skill[];
}

export type ProjectStatus = "live" | "prototype" | "in-progress" | "archived";

export interface Project {
  /** Unique, URL-safe id */
  id: string;
  title: string;
  summary: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Screenshot URL (put files in /public and reference them as "/shots/x.webp"). A monogram is shown when omitted. */
  image?: string;
  /** Badge on the card. Defaults to "live" when `liveUrl` is set, else "prototype". */
  status?: ProjectStatus;
  /** Featured projects are listed first. */
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  /** Free text, e.g. "Jun 2025 – Present" */
  period: string;
  location?: string;
  /** e.g. "Full-time", "Internship", "Contract" */
  type?: string;
  highlights: string[];
  tech?: string[];
}

export interface Education {
  degree: string;
  field?: string;
  institution: string;
  period: string;
  location?: string;
  /** e.g. "CGPA 8.7", "First Class Honours" */
  grade?: string;
  /** Small pills next to the degree title */
  tags?: string[];
  /** Label/value cards, e.g. { label: "Key Courses", value: "DSA, DBMS" } */
  details?: { label: string; value: string }[];
  /** Short achievement chips */
  highlights?: string[];
}

export interface Theme {
  /** Main brand colour, used for fills, glows and gradients (hex) */
  primary: string;
  /** A lighter tint of `primary` used for text on dark backgrounds; must stay readable on black (hex) */
  primaryText: string;
  /** Secondary/accent colour (hex) */
  accent: string;
}

export interface Portfolio {
  site: {
    /** <title> and social preview title */
    title: string;
    /** Meta description used by search engines and link previews */
    description: string;
  };
  person: {
    name: string;
    role: string;
    /** Short line shown in the pill above your name */
    tagline: string;
    /** One or two sentences under your name in the hero */
    intro: string;
    /** About-section paragraph(s). Use an array for multiple paragraphs. */
    bio: string | string[];
    location?: string;
    /** IANA time zone for the live clock in the contact section, e.g. "Asia/Kolkata". Omit to hide the clock. */
    timezone?: string;
    /** Shows a green "available" pill in the hero and contact sections when set */
    availability?: string;
  };
  hero: {
    primaryCta: { label: string; target: SectionId };
    secondaryCta?: { label: string; target: SectionId };
  };
  about: {
    /** Small label/value cards under the bio */
    facts: { label: string; value: string }[];
  };
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  contact: {
    heading: string;
    blurb: string;
    /** Little pills under the blurb, e.g. "Replies within 24h" */
    chips?: string[];
    links: ContactLink[];
    /** Small note on the contact card, e.g. "Typically replies within a day" */
    responseNote?: string;
    /** Closing line in the footer */
    footerNote?: string;
  };
  /** Rename or hide sections. Sections with no content are hidden automatically. */
  sections?: Partial<Record<Exclude<SectionId, "home">, { label?: string; title?: string; subtitle?: string; hidden?: boolean }>>;
  theme: Theme;
}
