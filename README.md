# Portfolio V6 — Celestial Engineer

A React/TypeScript portfolio for Koeurng Vireak. V6 replaces the green systems-field-manual presentation with an original Xianxia-inspired landscape, editorial typography, jade surfaces, gold gateways, an interactive skill constellation, and evidence-led project realms.

Production origin remains https://reak-portfolio-brown.vercel.app/. The V6 release targets `main`; hosting deployment status is verified separately.

## Run and build

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`build` runs TypeScript project checks and a Vite production build. The application remains a static Vercel-compatible site; no backend service, API key or database is required. The hero requires no WebGL runtime.

## Current hero

The hero uses the original celestial landscape, atmospheric motion and the authentic developer portrait. The 3D character, sword effects, playback controls, model assets and Three.js/React Three Fiber dependencies have been removed at the owner's request. The mobile hero uses an in-flow profile card, clearer typography, rounded actions and compact spacing.

## Experience

1. Celestial Gate: original optimized landscape, recognizable portrait, name, role, location and work/contact actions.
2. Profile: editorial biography, portrait, education, career direction and recruiter summary.
3. Skill Constellation: 15 keyboard-operable technology nodes linked to actual case studies; retained capability tabs and IT foundations.
4. Project Realms: seven cases, four featured, URL-backed category filters and the lazy Engineering Inspector.
5. Ink Scroll: education and project-development timeline, native scroll progress and readable static states.
6. Final Portal: contact links and a luminous closing gateway.

## Stack and motion decisions

React 19, TypeScript, Vite 8, Tailwind 4 preflight, Motion, Lucide and self-hosted Manrope. CSS depth supports the landscape, restrained pointer response and project perspective. Native scrolling remains the sole scrolling mechanism. Motion handles reveals and springs; React View Transitions retain filtering continuity.

Continuous effects stop offscreen, when the document is hidden, under reduced motion or through the persisted menu pause control. Tilt and magnetic interactions also respect pause. Reduced motion presents the complete composition immediately. Themes persist locally and include distinct accessible light/dark tokens.

## Content and source policy

`src/data/portfolio.ts` remains the primary source of public content. Luna Cafe is now a major case study. Public source links exist only for repositories whose visibility was checked. Luna Cafe, KRAMA, loan and sales source remain private. KRAMA is explicitly a simulated university demo; Luna Cafe does not claim offline checkout, real provider settlement, physical printing, iOS acceptance or production readiness.

Actual inspected captures are included for Luna Cafe and Koupreng. Other projects show labeled architecture diagrams instead of fabricated app screenshots. Media includes loading, failure and retry states. See [asset provenance](public/images/ASSET-PROVENANCE.md).

No residential address, birth date, private phone number, original CV, credentials or private repository documents are shipped. The existing education profile is retained. No recent CV identifiable as Vireak's was available for new qualification verification; the resume download remains disabled.

## Core files

- `src/data/portfolio.ts`: identity, skills, timeline and project evidence.
- `src/components/sections/`: full portfolio narrative.
- `src/components/visual/HeroSpatialScene.tsx`: static-first environment and optional pointer/scroll depth.
- `src/components/visual/SkillConstellation.tsx`: accessible technology-to-project exploration.
- `src/components/projects/`: honest media and lazy Inspector.
- `src/lib/motion.ts`, `motionLifecycle.ts`, `MotionPreferences.tsx`: shared timing, springs, visibility and pause policy.
- `src/styles/tokens.css`: semantic dark/light palette.
- `src/styles/celestial.css`: V6 visual ownership.
- `src/styles/mobile.css`: phone/tablet layouts, safe areas, touch targets and PWA notices.

## Validation

Production build and TypeScript checks pass. Browser verification covers 320–1920px, both themes, keyboard navigation, filters/history, Inspector deep links and focus restoration, reduced motion, persisted pause, image retry, stale-chunk recovery and a JavaScript-disabled summary.

Local Lighthouse measurements and complete test scope are in [the implementation report](docs/V6-IMPLEMENTATION.md). Screenshots and raw local audit artifacts are under `output/playwright/` (excluded from source control). These are local Chromium checks, not production, real-device or universal accessibility certification.

## Deployment and SEO

Canonical metadata, Person/WebSite JSON-LD, robots and sitemap preserve the existing production origin. A readable `noscript` summary provides identity, project and contact information without JavaScript. The installable manifest, icons and service worker use the V6 palette. Each production build generates a versioned offline shell containing its matching HTML, JavaScript, CSS, font, portfolio images and lazy Inspector. Offline readiness is shown only after the saved files are verified. Updates activate through a dismissible Refresh notice or the menu; dismissing a notice preserves the menu action. The menu provides browser install prompts where available and Safari Home Screen instructions on iPhone/iPad. The manifest includes a dedicated maskable icon and an Apple touch icon. PWA behavior runs in production/preview builds over HTTPS or localhost, not the Vite development server. Browser cache eviction can remove offline availability; external GitHub/email destinations require their own connection or app. Existing Vercel response headers remain unchanged. Deploy only through a separate authorized release.
