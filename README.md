# Developer Portfolio Template

A dark, animated, single-page portfolio built with React, TypeScript, Tailwind and Framer Motion.
All content lives in **one typed file**, and every section adapts to however many projects, roles or degrees you have.

It ships with placeholder data for a fictional developer ("Alex Morgan") so you can see the finished result before adding your own.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Make it yours

Edit **`src/content/profile.ts`**. That's the only file you need to touch. Your editor autocompletes and type-checks every field (the shape is defined in `src/content/types.ts`).

| Field | What it controls |
| --- | --- |
| `site` | Page `<title>`, meta description and social preview text (injected into `index.html` at build time) |
| `person` | Name, role, hero tagline and intro, About bio, location, time zone (for the live clock), availability pill |
| `hero` | The two hero buttons and which section each one scrolls to |
| `about.facts` | Label/value cards under your bio |
| `skills` | Skill groups. Each skill can have an optional `summary`/`detail` that opens when tapped |
| `projects` | Project cards: links, tech, optional screenshot, status badge, `featured` flag |
| `experience` | Timeline of roles with highlights and optional tech |
| `education` | Degrees with optional grade, tags, detail cards and highlights |
| `contact` | Heading, blurb, chips and links (icons are picked from `type`) |
| `sections` | Optional: rename, retitle or hide any section |
| `theme` | Brand colours. Change these and the whole site recolours |

### It scales with your data

- **Any count works.** Add or remove items in any array and the layout adapts.
- **Empty means hidden.** An empty array (e.g. `education: []`) removes that section *and* its nav link.
- **Projects:** featured projects come first, the first 6 show with a "Show all" button, and the Live/Code-only filter appears only when it would actually filter something.
- **Experience:** the first 4 roles show with a "Show earlier roles" button, and the most recent role starts expanded.
- **Skills:** groups lay out in a two-column grid; skills without a summary render as plain chips.
- **Long names:** the hero type scale shrinks automatically for long names.

### Screenshots

Put images in `public/shots/` and set `image: "/shots/my-project.webp"` on a project. Without an image, the card shows a monogram in the project's accent colour.

### Theme colours

```ts
theme: {
  primary: "#0A6CFF",      // fills, glows, gradients
  primaryText: "#6AA8FF",  // lighter tint of primary used for text: keep it ≥ 4.5:1 on black
  accent: "#C9A24D",       // secondary colour
}
```

Colours are exposed to Tailwind as `primary`, `primary-text` and `accent` (e.g. `bg-primary/20`, `text-accent`).

### Contact link types

`email`, `github`, `linkedin`, `twitter`, `website`, `phone`, `dribbble`, `youtube`, `other`.
`mailto:` and `tel:` links open in the same tab; everything else opens in a new tab. Set `copyable: false` to hide the Copy button for a link.

## What's built in

- **Performance:** GPU-friendly hero background that pauses when off-screen, CSS-driven ambient animations, gradient glows instead of `filter: blur`, parallax disabled on phones.
- **Accessibility:** keyboard focus rings, skip link, `aria-expanded`/`aria-pressed` on toggles, live-region feedback for copy, honours *prefers-reduced-motion*, text contrast checked against WCAG AA.
- **Navigation:** sticky nav with active-section highlight and a reading-progress bar, a full-screen menu on mobile and tablet, and URL hash kept in sync.

## Project structure

```
src/
  content/
    profile.ts        ← your content (edit this)
    types.ts          ← content schema
    index.ts          ← derives visible sections/nav, applies theme
  components/
    Navbar.tsx
    SectionHeader.tsx
    CardContainer.tsx ← renders the sections that have content
    scroll-views/     ← one component per section
    ui/aurora-hero-bg-1.tsx
  lib/scroll.ts
```

`src/canvas`, `src/zones`, `src/components/views` and `src/data/*.json` belong to an earlier 3D prototype and aren't used by the current site.

## Tech

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · react-scroll-parallax
