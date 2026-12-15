import type { Portfolio } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR CONTENT LIVES HERE
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the only file you need to edit to make the portfolio yours.
 *  Everything below is placeholder data for a fictional developer.
 *
 *  • Add or remove items in any array; layouts adapt to the count.
 *  • Leave an array empty to hide that section (and its nav link).
 *  • Change `theme` to recolour the whole site.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const profile: Portfolio = {
  site: {
    title: "Alex Morgan — Full-Stack Engineer",
    description:
      "Alex Morgan is a full-stack engineer building fast, accessible web products with React, TypeScript, Node.js and Python.",
  },

  person: {
    name: "Alex Morgan",
    role: "Full-Stack Engineer",
    tagline: "Full-Stack Engineer · Lisbon, Portugal",
    intro:
      "I design and build fast, accessible web products, from the first sketch to the last deploy.",
    bio: [
      "I'm a full-stack engineer with five years of experience shipping products for startups and agencies. I care about the details that make software feel effortless: quick load times, clear interfaces, and code the next person can read.",
      "Lately I've been working on real-time collaboration tools and data-heavy dashboards. Outside of work I contribute to open source and write about frontend performance.",
    ],
    location: "Lisbon, Portugal",
    timezone: "Europe/Lisbon",
    availability: "Open to new opportunities",
  },

  hero: {
    primaryCta: { label: "Let's Connect", target: "connect" },
    secondaryCta: { label: "View Projects", target: "projects" },
  },

  about: {
    facts: [
      { label: "Role", value: "Full-Stack Engineer" },
      { label: "Focus", value: "Product engineering & DX" },
      { label: "Experience", value: "5+ years" },
      { label: "Based in", value: "Lisbon, Portugal" },
    ],
  },

  skills: [
    {
      category: "Frontend",
      icon: "◆",
      items: [
        { name: "TypeScript", summary: "Type-safe apps at scale", detail: "Strict mode, generics and discriminated unions to model complex UI state safely." },
        { name: "React", summary: "Component architecture", detail: "Hooks, suspense, server components and performance profiling for large apps." },
        { name: "Next.js", summary: "SSR, ISR & edge", detail: "Hybrid rendering, route handlers and image optimisation for SEO-critical products." },
        { name: "Tailwind CSS", summary: "Design systems", detail: "Token-driven theming and accessible component libraries." },
        { name: "Framer Motion", summary: "Interaction design", detail: "Purposeful motion that respects reduced-motion preferences." },
      ],
    },
    {
      category: "Backend",
      icon: "●",
      items: [
        { name: "Node.js", summary: "APIs & services", detail: "REST and GraphQL services with Fastify and Express, plus background workers." },
        { name: "Python", summary: "Data & automation", detail: "FastAPI services, ETL scripts and ML model serving." },
        { name: "PostgreSQL", summary: "Relational modelling", detail: "Schema design, indexing and query tuning for read-heavy workloads." },
        { name: "Redis", summary: "Caching & queues", detail: "Rate limiting, pub/sub and job queues with BullMQ." },
      ],
    },
    {
      category: "Cloud & DevOps",
      icon: "▲",
      items: [
        { name: "AWS", summary: "Lambda, S3, RDS", detail: "Serverless architectures and managed databases with cost monitoring." },
        { name: "Docker", summary: "Containerised dev & prod", detail: "Multi-stage builds and reproducible local environments." },
        { name: "GitHub Actions", summary: "CI/CD pipelines", detail: "Test, preview and deploy workflows with caching." },
        { name: "Vercel", summary: "Frontend hosting", detail: "Preview deployments and edge middleware." },
      ],
    },
    {
      category: "Data & AI",
      icon: "◇",
      items: [
        { name: "Pandas", summary: "Data wrangling" },
        { name: "scikit-learn", summary: "Classical ML" },
        { name: "OpenAI API", summary: "LLM features", detail: "Retrieval-augmented generation and structured outputs in production." },
      ],
    },
    {
      category: "Tools",
      icon: "■",
      items: [
        { name: "Git" },
        { name: "Figma" },
        { name: "Playwright", summary: "End-to-end testing" },
        { name: "Vitest", summary: "Unit testing" },
        { name: "Linear" },
      ],
    },
  ],

  projects: [
    {
      id: "pulseboard",
      title: "Pulseboard",
      summary: "Real-time analytics dashboard that streams product metrics over WebSockets, with drill-down charts and shareable views.",
      tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSockets"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/your-username/pulseboard",
      featured: true,
    },
    {
      id: "inkwell",
      title: "Inkwell",
      summary: "Collaborative markdown editor with live cursors, comments and offline sync built on CRDTs.",
      tech: ["Next.js", "Yjs", "Tailwind CSS"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/your-username/inkwell",
      featured: true,
    },
    {
      id: "ledger-lite",
      title: "Ledger Lite",
      summary: "Personal finance tracker that categorises bank exports automatically and forecasts monthly spending.",
      tech: ["Python", "FastAPI", "scikit-learn", "React"],
      liveUrl: "https://example.com",
      featured: true,
    },
    {
      id: "trailmap",
      title: "TrailMap",
      summary: "Offline-first hiking app with vector maps, elevation profiles and GPX import/export.",
      tech: ["React Native", "Mapbox", "SQLite"],
      repoUrl: "https://github.com/your-username/trailmap",
      status: "in-progress",
    },
    {
      id: "shiplog",
      title: "Shiplog",
      summary: "Changelog generator that turns merged pull requests into polished release notes.",
      tech: ["Node.js", "GitHub API", "OpenAI API"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/your-username/shiplog",
    },
    {
      id: "palette-lab",
      title: "Palette Lab",
      summary: "Accessible colour palette builder that checks WCAG contrast as you design.",
      tech: ["TypeScript", "Vite", "CSS"],
      liveUrl: "https://example.com",
    },
    {
      id: "queue-kit",
      title: "QueueKit",
      summary: "Tiny job-queue library with retries, rate limits and a web dashboard.",
      tech: ["Node.js", "Redis", "BullMQ"],
      repoUrl: "https://github.com/your-username/queuekit",
    },
    {
      id: "studio-site",
      title: "Studio Website",
      summary: "Marketing site for a design studio with CMS-driven case studies and 98+ Lighthouse scores.",
      tech: ["Next.js", "Sanity", "Framer Motion"],
      liveUrl: "https://example.com",
    },
    {
      id: "chess-clock",
      title: "Chess Clock",
      summary: "Minimal PWA chess clock with custom time controls and haptic feedback.",
      tech: ["JavaScript", "PWA"],
      status: "archived",
    },
  ],

  experience: [
    {
      role: "Senior Full-Stack Engineer",
      company: "Northwind Labs",
      period: "Mar 2024 – Present",
      location: "Remote",
      type: "Full-time",
      highlights: [
        "Lead a team of four building a real-time collaboration platform used by 40k+ teams",
        "Cut dashboard load time by 62% through query batching and edge caching",
        "Introduced a typed design system adopted across three product lines",
      ],
      tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    },
    {
      role: "Full-Stack Engineer",
      company: "Brightpath",
      period: "Jan 2022 – Feb 2024",
      location: "Lisbon, Portugal",
      type: "Full-time",
      highlights: [
        "Built the billing and subscription system processing €2M+ annually",
        "Shipped a self-serve onboarding flow that lifted activation by 18%",
        "Mentored two junior engineers through their first year",
      ],
      tech: ["Next.js", "Stripe", "Python"],
    },
    {
      role: "Frontend Developer",
      company: "Pixel & Co. Agency",
      period: "Jun 2020 – Dec 2021",
      location: "Porto, Portugal",
      type: "Full-time",
      highlights: [
        "Delivered 15+ marketing sites and web apps for clients in retail and travel",
        "Set up automated accessibility checks in CI for every project",
      ],
      tech: ["React", "Gatsby", "SCSS"],
    },
    {
      role: "Software Engineering Intern",
      company: "Cloudlet",
      period: "Jun 2019 – Sep 2019",
      type: "Internship",
      highlights: [
        "Built internal tooling to visualise infrastructure costs per team",
        "Wrote integration tests that caught two production-blocking regressions",
      ],
    },
  ],

  education: [
    {
      degree: "M.Sc. Computer Science",
      field: "Human-Computer Interaction",
      institution: "University of Lisbon",
      period: "2018 – 2020",
      location: "Lisbon, Portugal",
      grade: "GPA 18/20",
      tags: ["Full-time", "Thesis with distinction"],
      details: [
        { label: "Thesis", value: "Latency perception in collaborative editors" },
        { label: "Key Courses", value: "Distributed Systems, HCI, ML" },
        { label: "Activities", value: "Teaching assistant, hackathon organiser" },
      ],
      highlights: ["Best Thesis Award 2020", "Erasmus exchange — TU Delft"],
    },
    {
      degree: "B.Sc. Software Engineering",
      institution: "University of Porto",
      period: "2015 – 2018",
      grade: "GPA 17/20",
      highlights: ["Dean's List ×3", "Coding club lead"],
    },
  ],

  contact: {
    heading: "Let's build something bold, useful, and memorable.",
    blurb:
      "I'm currently open to full-time roles and selected freelance projects. Tell me about your idea and I'll get back to you.",
    chips: ["Replies within 24h", "Remote-friendly", "Based in Lisbon"],
    links: [
      { type: "email", label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
      { type: "github", label: "GitHub", value: "github.com/your-username", href: "https://github.com/your-username" },
      { type: "linkedin", label: "LinkedIn", value: "linkedin.com/in/your-profile", href: "https://www.linkedin.com/in/your-profile" },
      { type: "website", label: "Blog", value: "example.com/blog", href: "https://example.com/blog" },
    ],
    responseNote: "Typically replies within a day",
    footerNote: "Open to remote and hybrid teams.",
  },

  sections: {
    // Example overrides (all optional):
    // projects: { label: "Work", title: "Selected Work" },
    // education: { hidden: true },
  },

  theme: {
    primary: "#0A6CFF",
    primaryText: "#6AA8FF",
    accent: "#C9A24D",
  },
};
