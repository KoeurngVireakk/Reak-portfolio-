# Portfolio V6 implementation report

## Final state

Implementation was completed on `feature/portfolio-v6-celestial`; the owner subsequently authorized publishing the release to GitHub `main`. Hosting deployment status is verified separately. At the owner's request, the 3D hero character has been removed completely from the application: no character canvas, sword effects, playback controls, model downloads or Three.js/React Three Fiber dependencies remain. Development character assets are archived under ignored `output/removed-character/`, outside the served website.

The final hero retains the original Donghua-inspired mountain landscape, gold gateway, atmospheric motion, authentic portrait, clear name/role and rounded work/contact actions. Mobile spacing is compacted after removing the character stage. No illustrated character was substituted.

## Before and after

V5 was a long green/black systems field manual. V6 uses ink, jade, gold, cyan and ivory semantic palettes; editorial serif display type; self-hosted Manrope; concise profile/project copy; an evidence-linked skill constellation; and a quieter contact close.

Navigation now has clear desktop section links, a contact CTA and a preferences menu. Phones receive four labeled bottom destinations and safe-area spacing. Buttons are rounded, keyboard focus remains visible, and pointer effects are optional enhancements.

Engineering foundations are collapsed by default. Four featured case summaries use a two-column desktop grid and a single mobile column; three additional cases stay compact. Deep architecture, testing and limitation details remain in the lazy Engineering Inspector. The timeline contains three milestones.

## Implementation and dependencies

React 19, TypeScript, Vite 8, Motion, Lucide and self-hosted Manrope remain the runtime stack. Three.js, React Three Fiber and their type package were uninstalled after character removal. No replacement animation library or smooth-scroll engine was added. Native scrolling remains the sole scrolling mechanism. Motion handles springs/reveals/depth; CSS handles short interaction states; existing view-transition behavior is preserved.

`useContinuousMotion` combines intersection, document visibility, reduced-motion preference and the persisted menu pause setting. Tilt and magnetic interactions obey the same pause policy. Reduced motion presents complete, readable states.

The production build now generates a versioned service worker with the exact built shell assets, including the lazy Inspector, font and WebP portrait. The landscape variants and authentic project captures are saved too. Offline readiness verifies every core response. Cached navigation serves matching HTML and JavaScript from the same version. Updates wait for a user action, retain the URL/filter, and clear older portfolio caches after activation. Only public static portfolio assets are cached. No models, APIs, credentials or external pages are cached.

Final build: main JavaScript about 453 KB raw / 143 KB gzip; CSS about 210 KB / 37 KB gzip; lazy Inspector about 17 KB / 5 KB gzip. The removed character had added a separate 1MB runtime chunk and a roughly 5MB model. Neither is emitted by the final build.

## Verification

- Production TypeScript/Vite build passed after character removal.
- Production dependency audit: zero vulnerabilities.
- Final visual/browser checks at 320, 390, 768 and 1440px: zero character canvases, zero sword playback controls, no horizontal overflow and no model/3D-runtime resource requests.
- Desktop and mobile screenshots: `output/playwright/v6-without-character-desktop.png` and `v6-without-character-mobile.png`.
- The final rerun passed all 33 flow checks. The five-context axe audit reported zero violations at 390/1440px in dark/light themes and with an open Inspector. Raw artifacts are `output/playwright/flow-results-without-character.txt` and `axe-results-without-character.txt`. The functional suite covers themes, navigation/focus, skill selection, capability keyboard tabs, filtering/history, Inspector deep links/tabs/Escape/focus, invalid URLs, reduced motion and persisted pause.
- Image retry, lazy-chunk recovery and a no-JavaScript summary were verified earlier in this implementation.

The previous autoplay-3D Lighthouse measurements do not describe this final version and must not be used as its score. See the mobile follow-up below for the current measurement. Browser checks are local Chromium checks, not production, real-device, cross-browser or universal accessibility certification.

## Content integrity

`src/data/portfolio.ts` remains the public content source. Luna Cafe is a major Flutter/Laravel/MySQL case; its source, KRAMA, loan and sales repositories remain private. Koupreng links to the verified public Ny-Panha repository. KRAMA is a simulated university demo; face attendance uses pretrained InsightFace. Real Luna Cafe and Koupreng captures are used; other cases explicitly show architecture diagrams.

No employment, skill percentages, usage metrics, production readiness, payment-provider settlement, offline checkout, hardware printing or unrun repository test results were invented. Private raw documentation and credentials were not copied. No identifiable recent Vireak CV was available, so existing education is retained and no resume download is invented.

## Main changed files

- `src/components/sections/`: compact hero/profile/project/journey/contact narrative.
- `src/components/navigation/SiteHeader.tsx`: desktop menu, theme/motion preferences and mobile bottom navigation.
- `src/components/visual/HeroSpatialScene.tsx`: landscape-only pointer/scroll depth.
- `src/components/visual/SkillConstellation.tsx`: keyboard-operable technology-to-project exploration.
- `src/components/motion/DepthScene.tsx`, `ui/CelestialButton.tsx`, shared motion/lifecycle files: consistent interaction behavior.
- `src/components/projects/` and `sections/Projects.tsx`: real media, concise cases and Inspector recovery.
- `src/styles/tokens.css`, `src/styles/celestial.css`: semantic palette and responsive compositions.
- `src/lib/PWA.tsx`, `public/sw.js`, manifest/icons: install, offline and update behavior.
- `src/data/portfolio.ts`, README, design/content notes and asset provenance: verified public content and maintenance records.

## Research and sources

Technical research used official Motion, React Three Fiber and Three.js documentation. Character-generation research was discontinued when the owner removed that feature. Cambodian portfolios informed high-level layout/navigation ideas: Ra-Fat/Portfolio-V2, kalapak-team/portfolio, smey.dev and Phat Panhareach's public site. No popularity ranking was established and no third-party portfolio code, identity or imagery was copied. Original environment and actual project-capture provenance are documented in `public/images/ASSET-PROVENANCE.md`.


## Mobile and PWA follow-up (2026-11-16)

The phone experience now has a shorter in-flow hero, a single tappable identity card, legible body text, rounded 44-54px controls, full-width case-study actions, visible wrapped category filters, four labeled bottom destinations and a labeled Menu button. The menu retains Journey, motion preferences, installation and update actions. The desktop composition is retained. In short landscape windows the bottom dock is hidden and Menu contains every destination. Safe-area insets protect the header, dock, content margins and Inspector; viewport zoom remains enabled.

The PWA has an Apple touch icon, dedicated maskable icon, standalone manifest and optional Safari installation instructions. Installed state hides installation guidance. Install controls show pending state and handle dismissal. Offline/update notices have a dismiss action and stay above the dock. A dismissed update remains available in Menu. The worker uses a build fingerprint rather than a manually maintained cache revision. `@types/node` was added as a development-only dependency for the Vite build plugin; no runtime library was added.

Current checks:

- Production TypeScript/Vite build passes; production dependency audit reports zero vulnerabilities.
- All 33 interaction checks pass at 320-1920px and in both themes (`output/playwright/mobile-flow-results.txt`).
- Five axe contexts report zero WCAG 2 A/AA, 2.1 A/AA and 2.2 AA violations, covering mobile/desktop, both themes and the Inspector (`mobile-axe-results.txt`).
- Six mobile/tablet/landscape sizes pass overflow checks: 320x568, 360x640, 390x844, 430x932, 768x1024 and 844x390.
- Offline cold reload, first-time lazy case-study opening while offline, all portfolio imagery offline, dismissible status, tapped install/pending feedback, iPhone instruction visibility and simulated installed state pass (`mobile-pwa-results.txt`).
- Update simulation passes: no automatic navigation, notice dismissal retains Menu action, Refresh preserves the Mobile filter, and old active cache is removed (`mobile-update-results.txt`).
- Local mobile Lighthouse: **92 performance / 100 accessibility / 100 best practices / 100 SEO**, LCP approximately 3.2s, TBT 60ms, CLS 0.022 (`lighthouse-mobile-final.json`). The preceding run scored 93; lab performance varies between runs. These are throttled local lab measurements, not field guarantees. Responsive landscape preloads improve discovery; no extra image/animation framework was introduced.
- Representative screenshots: `mobile-final-home-dark.png`, `mobile-final-home-light.png`, `mobile-final-projects.png`, `mobile-final-offline.png`, `mobile-final-ios-install.png` and `mobile-final-update-320.png`, all under ignored `output/playwright/`.

These checks use Chromium, including mobile viewport/touch/user-agent emulation. Actual Safari, Android installation, physical notch/home-indicator spacing and OS standalone launch are not verified. The local Chromium protocol does not support safe-area emulation; safe-area handling is implemented in CSS but needs real-device confirmation. Offline support begins after a successful initial load and can be removed by browser storage eviction. External repositories and email apps are not available through the portfolio cache. Use a production build on HTTPS (or localhost) to test service workers; the development server intentionally does not install one.

Primary references: [web.dev installation](https://web.dev/learn/pwa/installation), [MDN PWA caching](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching), and [MDN CSS environment variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Environment_variables/Using).
