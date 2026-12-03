# Jyotika · Portfolio

Personal portfolio for Jyotika, Software Engineer & Full Stack Developer.
Built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion**, with interactive components modelled on
Aceternity UI, Magic UI and React Bits.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build
```

## Edit your content

**Everything you'll want to change is in [`src/data/portfolio.ts`](src/data/portfolio.ts)**: name, roles, tagline,
email, social links, résumé link, about text, stats, skills, experience and projects. Lines marked `TODO` are
placeholders.

- **Résumé:** drop `resume.pdf` into `public/` and set `resumeUrl: '/resume.pdf'`.
- **Project previews:** each project picks an animated mock-up via `kind` (`editor`, `shop`, `dashboard`, `ai`) and
  colours via `palette`.
- **New tech logos:** add an entry to the map in [`src/components/ui/tech-icon.tsx`](src/components/ui/tech-icon.tsx).
- **Colours:** theme tokens (`--accent`, `--accent-2`, `--accent-3`, …) live at the top of
  [`src/index.css`](src/index.css) for both light and dark.

## What's inside

| Effect | Inspired by | Where |
| --- | --- | --- |
| Cursor-reactive constellation particles | React Bits · Particles | Hero background |
| Cursor spotlight + glowing grid reveal | Aceternity · Spotlight | Hero |
| 3D tilt card with glare, floating chips | Aceternity · 3D Card | Hero code editor, projects |
| Typing code editor | n/a | Hero |
| Flip words, blur-in text, bouncy name | Aceternity · Flip Words, React Bits · Blur Text | Hero, headings |
| Magnetic buttons | n/a | CTAs, socials |
| Spotlight border cards | Magic UI · Magic Card | All cards |
| Bento grid, number ticker, orbiting circles | Magic UI | About |
| Infinite marquee | Magic UI · Marquee | Skills |
| Scroll-driven timeline beam | Aceternity · Timeline | Experience |
| Meteors, magnifying dock | Magic UI | Contact |
| Text hover reveal | Aceternity · Text Hover Effect | Footer |
| Floating navbar with scroll spy | Aceternity · Floating Navbar | Navbar |
| Circular theme transition | Magic UI · Animated Theme Toggler | Theme toggle |
| Smooth cursor, click sparks, scroll progress | Magic UI / React Bits | Global |

**Mobile:** touch drives the particles and spotlight cards, the hero card floats and tilts on its own, and every
scroll reveal, marquee, orbit and timeline animation runs on phones too. The custom cursor appears only with a mouse.
All motion respects the OS "reduce motion" setting.

## Deploy

It's a static site: deploy `dist/` to Vercel, Netlify, GitHub Pages or Cloudflare Pages (build command
`npm run build`, output directory `dist`).
