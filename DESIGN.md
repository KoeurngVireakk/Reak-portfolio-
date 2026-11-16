# Celestial Engineer — V6 design architecture

## Visual idea

A gold gateway opens onto mist-covered mountains: a metaphor for the space between imagination and dependable software. The environment supports a professional engineering portfolio. Large serif display type, restrained Manrope copy, genuine portrait photography, quiet technical metadata and clear calls to action carry the narrative.

Chinese references are environmental and abstract: mountains, cloud/silk trails, circular gates, gold hairlines, a learning inscription and an ink-like timeline. There are no copied characters or production backgrounds. Content and interactions remain understandable without this decorative layer.

## Semantic palette

| Role | Dark | Light |
| --- | --- | --- |
| Canvas | Abyss Ink `#080D19` | Moon Ivory `#F3EEE0` |
| Surface | `#0E1726` | `#FAF7EF` |
| Raised | `#131F2E` | `#FFFFFF` |
| Foreground | Moon Ivory `#F3EEE0` | `#142B35` |
| Muted copy | `#AEBAC6` | `#485B65` |
| Primary | Celestial Gold `#D6B36D` | Deep Gold `#795616` |
| Accent | Spirit Cyan `#74DFE4` | Deep Cyan `#145962` |
| Focus | `#91E8ED` | `#12586D` |

Midnight Jade `#123E46` anchors atmospheric surfaces. Gold and cyan accents do not substitute for text labels, status or selection semantics. Project realm accents are categorical decoration; normal copy uses semantic foreground roles.

Tokens live in `src/styles/tokens.css`; V6 compositions and responsive ownership live in `src/styles/celestial.css`. Existing base, component, responsive and accessibility modules remain available to the Inspector and capability system. Dimming inactive architecture labels was removed after contrast testing.

## Typography and layout

Manrope is self-hosted with `font-display: swap`. A local editorial serif stack is used for the name, section titles, project names and closing invitation. Monospace is reserved for metadata. Body copy uses readable line lengths, 1.8–1.9 line height and foreground/muted contrast. Micro-labels are secondary metadata; important actions and evidence remain normal readable text.

The 1240px container uses fluid side margins. Section structure moves from full landscape to editorial profile, connected skills, detailed project evidence, timeline and contact. Featured cases use a compact two-column grid on desktop and a single column on mobile, with their own media and concise copy. Detailed architecture, limitations and testing evidence remain in the Inspector. At compact widths the constellation becomes a normal grid of buttons, with an adjacent evidence panel below. It never requires precision dragging or hover.

## Asset layers

The hero's 175KB WebP desktop poster and 43KB mobile poster render before optional depth effects. The real portrait remains recognizable in both the hero signature and profile. Atmosphere uses a static image, simple geometric rings and one low-cost transform/opacity mist animation. Below-fold app captures load lazily with reserved dimensions and a retry path.

Luna Cafe and Koupreng display real inspected development captures. Other realms use concise diagrams explicitly labeled as architecture rather than app screenshots. The raw generated environment remains in the generation library; optimized project-bound files live in `public/images/`. Provenance and the generation prompt are recorded alongside them.

## Motion grammar

`src/lib/motion.ts` defines interface feedback, editorial arrival, state continuity and spatial springs, plus shared depth, pointer and stagger values. One animation owner controls each property:

- Motion: headline and section reveals, pointer springs, native-scroll scene transformation, timeline progress and project handoffs.
- CSS: short hover/focus/tap feedback, atmospheric mist and the existing technology rail.
- React View Transitions: project filtering and supported theme changes.

Native scroll and Motion form the interface motion system. The hero uses an optimized landscape with restrained pointer/scroll depth, geometric orbital lines and mist. The 3D character and WebGL renderer have been removed at the owner's request; there is no model download or animation playback control. The authentic profile photograph remains a separate semantic image.

`useContinuousMotion` combines intersection, document visibility, reduced-motion preference and a persisted explicit pause setting. The header control stops ambient motion and pointer effects. Reduced motion bypasses parallax, loops and shared-element travel. Native scroll is never replaced or pinned.

## Interaction and accessibility

Navigation supports section tracking, focus restoration, hash history, theme switching and mobile Escape/outside-click behavior. Technology buttons expose pressed state and update a polite live evidence panel. Existing capability tabs retain arrow/Home/End navigation. Project filters retain pressed state, live counts and query history.

The Inspector remains lazy with accessible tabs, Escape, focus trapping/restoration and deep links. Both stale-chunk recovery and failed media have functional recovery controls. The recovery dialog now also traps focus and supports Escape. Content remains readable under reduced motion; a separate static summary is available with JavaScript disabled.

## Integrity and operational boundaries

No invented skills, percentages, employment, traffic, awards or production-readiness claims. Repository verification is distinguished from tests actually executed in this portfolio workspace. Private source never receives a public-code link. No unredacted CV or private documentation is copied to public assets.

Canonical metadata, sitemap, robots and Vercel configuration preserve the production origin and static deployment model. The feature branch is local work; deployment and merge are separate actions.

## Navigation and brevity

Rounded controls, four desktop section links, a clear contact CTA, a compact preferences menu and four mobile bottom destinations replace the crowded navigation. Engineering foundations are collapsed by default, featured summaries are short, secondary projects omit large diagrams, and the timeline contains three milestones. Mobile uses a compact landscape-led hero with no reserved character stage.


## Mobile and installed experience

`src/styles/mobile.css` owns the final touch composition: an in-flow landscape hero, legible body text, a tappable profile, large rounded actions, all-visible wrapped filters and full-width case-study controls. The four-item dock has safe-area clearance and yields to the menu in short landscape windows. The header has a visible Menu label; sections account for the header once when navigating.

Install guidance is contextual in Menu, with no first-visit install interruption. Offline/update notices can be dismissed, and update actions remain in Menu. Matching build files, the Inspector and portfolio imagery are saved before reporting offline readiness. Updates require a tap and preserve deep-link/filter state. The 3D character remains removed.
