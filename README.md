# Abufolio

Personal portfolio of **Basith AbuSyed** — Data & Analytics Engineer, ML Data
Associate II at Amazon.

**Live site:** https://abufolio.vercel.app/

Built with **Bun**, **Vite**, **React 19**, **TypeScript**, **Tailwind CSS v4**,
**React Three Fiber (Three.js + GLSL)**, **Lenis**, **Motion**, and an isolated
**GSAP ScrollTrigger** architecture reel.

---

## What's inside

| Section | Content |
|---|---|
| **Home** | Full-bleed procedural 3D signal stage, role typewriter, live metrics, and interactive `query.sql` / `profile.json` console |
| **About / Role Fit** | Target roles, Amazon enterprise proof pillars, and direct Resume Quick-Look trigger |
| **Work & Reel** | Six ranked live deployments with `All / AI / Cloud & DB / Data & ML` filters, `Grid / List` toggle (`V`), interactive Bengaluru House Price ML estimator, and isolated GSAP pinned architecture reel |
| **Skills** | Interactive 2x2 capability cards with cross-highlighting onto matching projects |
| **Experience** | Amazon ML Data Associate II + MCA/BCA timeline with animated SVG path |
| **Contact** | Email, LinkedIn, GitHub, Resume modal, and Formspree contact form |

Supporting UI:

- **Command palette** (`Ctrl/⌘ + K`) — search sections, projects, palettes, and `/amazon`, `/skills`, `/model`, `/resume` slash commands.
- **Case notes** — per-project modal with architecture notes, metrics, and live/source links.
- **Resume quick-look** — embedded PDF preview, download, and copyable plain-text ATS summary.
- **Theme & palette** — Dark/Light mode plus Cyber Emerald, Electric Violet, Electric Blue, and Sunset Amber palettes persisted in `localStorage`.
- **Branded 404** (`public/404.html`).
- **Preserved vanilla backup** (`backup/`) — full snapshot of the prior lightweight HTML/CSS/JS site.

---

## Tech stack

- **Bun 1.x** for package management, lockfile (`bun.lock`), and script execution.
- **Vite + React 19 + TypeScript** with lazy code-splitting for the 3D scene (`HeroSignalCanvas`).
- **Tailwind CSS v4** (`@tailwindcss/vite`) with self-hosted `Space Grotesk`, `Geist Sans`, and `Geist Mono` fonts.
- **Three.js + React Three Fiber** procedural GLSL signal field (`dpr={[1, 1.25]}`, offscreen `IntersectionObserver` pause, `prefers-reduced-motion` and `saveData` fallbacks).
- **Lenis + Motion + GSAP ScrollTrigger** (`ArchitectureReel.tsx` isolated from Motion).
- **Vercel** for hosting and preview deployments.

---

## Project structure

```text
abufolio/
├─ index.html                 # Vite HTML entry + pre-paint theme/palette init + JSON-LD
├─ public/
│  ├─ 404.html                # branded not-found page
│  ├─ favicon.svg / robots.txt / sitemap.xml
│  ├─ assets/                 # self-hosted woff2 fonts + Basith_AbuSyed_Resume.pdf
│  └─ pics/                   # portrait (abu.webp/png), og.png, and projects/*.webp
├─ src/
│  ├─ data/portfolio.ts       # single source of truth for projects, metrics, skills, timeline
│  ├─ hooks/                  # usePortfolioStore.tsx, useLenisSync.ts
│  ├─ components/
│  │  ├─ three/               # HeroSignalStage.tsx + HeroSignalCanvas.tsx
│  │  ├─ sections/            # Header, Hero, About, Projects, ArchitectureReel, Skills, Experience, Contact, Footer
│  │  ├─ modals/              # CommandPaletteModal, ProjectDialog, ResumeDialog, ShortcutsDialog
│  │  └─ ui/                  # SectionHeader, SpotlightCard, Toast
│  ├─ App.tsx / main.tsx / index.css
├─ backup/                    # preserved snapshot of the previous vanilla HTML/CSS/JS site
├─ scripts/
│  ├─ build-assets.mjs        # portrait, OG card and WebP generation
│  ├─ capture-previews.mjs    # Playwright live screenshots
│  └─ check-site.mjs          # static + live-link quality gates
├─ PROJECT-INFO.md            # verified facts for every featured project
├─ package.json / bun.lock
├─ tsconfig.json / vite.config.ts
└─ vercel.json
```

---

## Getting started

**Requirements:** [Bun](https://bun.sh) 1.2+ (also runs `scripts/*.mjs` cleanly).

```bash
bun install
bun run dev          # start Vite dev server with HMR
```

Production build & preview:

```bash
bun run build        # runs tsc --noEmit && vite build -> dist/
bun run preview      # preview built dist/ locally
```

---

## Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Starts Vite development server. |
| `bun run build` | Runs `tsc --noEmit` and builds production bundle into `dist/`. |
| `bun run preview` | Serves the compiled `dist/` bundle locally. |
| `bun run typecheck` | Runs TypeScript compiler checks (`tsc --noEmit`). |
| `bun run build:assets` | Generates `abu.webp`, `abu-400.webp`, `og.png`, and project WebP files in `public/pics/`. |
| `bun run check` | Runs static quality gates against `dist/`, `src/data/portfolio.ts`, and `backup/`. |
| `bun run check:links` | Also verifies every live project & social URL responds (`--links`). |
| `bun run shots` | Captures fresh 900×560 screenshots of live projects with Playwright (`bun run shots abot linkly`). |

---

## Editing project content

All project cards, Case Notes, Command Palette entries, and architecture reel items read from **`src/data/portfolio.ts`**, which must stay aligned with **`PROJECT-INFO.md`** (the verified source of truth).

Projects are ranked best-first:

| # | Project | `id` |
|---|---|---|
| 1 | ABot — Multi-Model AI Chat Hub | `abot` |
| 2 | Linkly — Link Management & Analytics | `linkly` |
| 3 | PriceTracked — Ecommerce Price Tracker | `price-trail` |
| 4 | House Price Prediction (Bengaluru) | `house-price` |
| 5 | N-GELO — Digital Marketplace | `ngelo` |
| 6 | CoverCraft — AI Cover Letter Builder | `covercraft` |

`bun run check` fails if the `PROJECTS` order or `HERO_METRICS` deployment count diverges from this ranking.

---

## Deployment

`vercel.json` configures Vercel with Bun + Vite:

```json
{
  "buildCommand": "bun run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "installCommand": "bun install"
}
```
