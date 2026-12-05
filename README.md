# Om Bharadwa — Portfolio

Personal portfolio and resume site for **Om Bharadwa**, Business Analyst & Digital Transformation Consultant.

Rebuilt from a single 2,000-line static HTML file into a component-driven React application,
then redesigned around an editorial "dossier" aesthetic — ruled ledger layouts, asymmetric
grids, and a bone-paper / ink palette with a burnt-sienna accent.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Language | TypeScript 7 (strict) |
| Styling | Tailwind CSS 4 (CSS-first `@theme`, no config file) |
| Animation | Motion 15 (`motion/react`) |
| Icons | Lucide React + inline brand SVGs |
| Fonts | Fraunces · Inter Tight · JetBrains Mono |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Structure

```
src/
├── App.tsx                  # page composition
├── main.tsx                 # React root
├── index.css                # design tokens, base layer, keyframes
├── data/resume.ts           # all resume content (single source of truth)
├── hooks/
│   ├── useTheme.ts          # dark/light with localStorage persistence
│   └── useSiteState.ts      # scroll progress, active section, typewriter
└── components/
    ├── Nav.tsx              # sticky nav, scroll progress, mobile drawer
    ├── Footer.tsx
    ├── sections/            # Hero, Experience, Competencies, Achievements,
    │                        # Projects, Skills, Education, Resume, Contact
    └── ui/                  # Reveal, Section, Chip, Counter, BrandIcons, Logo
```

## Brand mark

`src/components/ui/Logo.tsx` exports two pieces:

- **`LogoMark`** — a letterpress-style seal: a hairline gradient ring, a serif `O` and `B`
  monogram in the foreground ink, and a solid accent node on the ring's upper-right
  shoulder. Gradients are built from the `--accent` and `--iris` tokens, so the mark
  re-colours itself in both themes. Gradient IDs come from `useId()`, so multiple
  instances never collide.
- **`LogoLockup`** — the mark plus the Fraunces wordmark (`Om` roman, `Bharadwa` italic)
  and a mono role subline.

Hover and keyboard focus rotate the seal −6°, scale it 1.05 and grow the accent node
1.65× (rules in `index.css`). The animation is disabled under `prefers-reduced-motion`.

## Design system

The visual language is an **editorial dossier**: ruled ledger rows, an asymmetric
12-column grid, hairline rules instead of rounded cards, and a bone-paper / ink palette
with a burnt-sienna accent.

Tokens live in `src/index.css` as CSS custom properties, exposed to Tailwind through
`@theme inline`. Dark is the default theme; light mode is a full token swap on the
`.dark` class, so every component works in both without conditional classes.

| Token | Light | Dark |
| --- | --- | --- |
| `--bg` | `#f4f1ea` bone paper | `#0b0a08` ink |
| `--fg` | `#1c1812` | `#f4f1ea` |
| `--fg-muted` | `#5a5348` | `#a49b8c` |
| `--fg-faint` | `#756c60` | `#847b6d` |
| `--accent` | `#a8441f` burnt sienna | `#e07a4a` amber sienna |
| `--iris` | `#2f5d50` | `#7fb3a0` |

- **Contrast** — every text token is ≥ 4.5:1 on `--bg` in both themes
  (fg 15.7/17.5, muted 6.7/7.2, accent 5.3/6.7, faint 4.6/4.7).
- **Type** — Fraunces (variable, `opsz` 9–144) for display, Inter Tight for UI,
  JetBrains Mono for labels and metadata.
- **Signature classes** — `.rule` (hairline), `.eyebrow` (mono label with a leading tick),
  `.display` (Fraunces with optical sizing), `.ledger-row` (accent bar slides in on hover),
  `.link-draw` (underline draws on hover), `.grain` (fixed paper texture).
- **Motion** — all reveals respect `prefers-reduced-motion`; the marquee and ambient
  glows stop entirely.

## Content updates

Edit `src/data/resume.ts` only. Every section reads from it, so experience entries,
projects, skills, achievements and contact details stay in sync automatically.

## Deployment

The site deploys to two hosts from the same `main` branch:

| Host | URL | Base path |
| --- | --- | --- |
| Vercel | https://om-bharadwa-business-analyst-resume.vercel.app | `/` |
| GitHub Pages | https://ombharadwa.github.io/Om-bharadwa-Business-analyst-resume-/ | `/<repo>/` |

**Vercel** — the project is linked to this GitHub repo, so every push to `main` deploys
automatically. [`vercel.json`](vercel.json) pins the Vite framework preset, `dist` output
directory, SPA rewrites, and immutable caching for hashed assets.

**GitHub Pages** — [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
type-checks, builds, and publishes `dist/` on every push to `main`.

Because Pages serves project sites from a subpath while Vercel serves from the domain
root, `vite.config.ts` applies the repo prefix only when `VERCEL` is unset. Vercel sets
that env var during its build, so both hosts share one config with no per-host overrides.
Set `VITE_BASE` to force a specific base (e.g. `VITE_BASE=/ npm run build` for a
root-domain host).

The resume PDF lives in `public/` and is referenced through `resumeHref` in
`src/data/resume.ts`, so it resolves correctly under any base path.
