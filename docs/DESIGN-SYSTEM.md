# Design System

Design tokens and UI conventions for the San Roque de Sampaloc Parish website.

## Typography

- Headings: EB Garamond (classical serif, ecclesiastical, editorial)
- Body: Inter (sans-serif, readable, clean)
- Loaded via `next/font/google` with CSS variables `--font-eb-garamond` and `--font-inter`
- Headings use `font-semibold` for refined weight
- Small labels use uppercase tracking for liturgical/institutional tone

## Colors

### Primary Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `ivory` | `#FAF6EE` | Page background (parchment) |
| `ivory-warm` | `#F0EAD6` | Section backgrounds, cream surfaces |
| `parchment` | `#F5EFE0` | Icon backgrounds, decorative surfaces |
| `burgundy` | `#6B1D2A` | Primary brand, buttons, headings accent |
| `burgundy-light` | `#7E2535` | Hover states |
| `burgundy-dark` | `#531722` | Hero, prayer section, deep accents |
| `gold` | `#B8943E` | Accent, decorative rules, dividers |
| `gold-light` | `#C9A84C` | Gold hover states, eyebrow text on dark |
| `gold-dark` | `#7A6529` | Gold active states, eyebrow text on light (WCAG AA compliant) |

### Neutral Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `charcoal` | `#2A2523` | Primary text (warm dark brown-black) |
| `charcoal-light` | `#5A524A` | Secondary text (warm medium) |
| `charcoal-muted` | `#6B6360` | Muted text, captions (WCAG AA: 5.42:1 on ivory) |
| `border` | `#DDD5C8` | Card/section borders |
| `border-light` | `#EAE4D9` | Subtle borders |

## Layout

- Mobile-first using Tailwind CSS v4
- Custom `container-parish` utility: max-width 90rem, responsive padding
- Breakpoints: Tailwind defaults (sm 640px, md 768px, lg 1024px, xl 1280px)
- Section vertical padding varies by spacing prop: compact, default, loose
- Sharp corners (no rounded-xl) for editorial feel; minimal rounded elements

## Visual Language

- Thin gold rules as dividers and decorative accents
- Subtle cross-pattern texture on dark sections (SVG data URI at low opacity)
- Arch-shaped framing for image/photo areas
- Interior pages: small liturgical-style eyebrow labels (uppercase, tracking-wider, gold)
- Section rhythm varies: split layouts, full-width colored sections, editorial grids
- No SaaS-style gradients or glossy effects

## Homepage editorial system ("Parish register")

- Section headings are left-aligned `.heading-display` (EB Garamond 500, `clamp(2.375rem … 4rem)`), with no eyebrow label above them.
- Heading row pattern: heading on the left, a `.link-quiet` text link to the full page on the right; or a 12-column split with the heading block in 4–5 columns and content in 7–8.
- Lists replace card grids where items are only names (sacraments, ministries): serif titles on ruled rows.
- Sunday Mass gets the large burgundy panel; other schedules are a ruled timetable. CMS time strings are split on commas for display only (`splitScheduleTimes`).
- Signature motif: the round-headed arch. Used twice only — the Columbarium photograph frame and the gold line drawing in the prayer section.
- Background rhythm alternates ivory, ivory-warm, white, charcoal (Columbarium) and burgundy-dark (prayer); no ornament dividers between sections.
- Body text 17px base, lede 18–19px, for an older congregation.
- Motion ("sacred cinematic editorial"): everything plays once, nothing loops, nothing hijacks scroll.
  - Tokens: `src/lib/motion.ts` (GSAP) and `:root --duration-*` / `--ease-out` in `globals.css` (CSS). Fast 200ms, standard 400ms, editorial 800ms, cinematic 1200ms (arch/draw 1400ms), stagger 80ms; `power3.out` / `cubic-bezier(0.22,1,0.36,1)`, no bounce or elastic.
  - Homepage hero is pure CSS (`.hero-rise` with staggered `animation-delay`, `.hero-media` slow settle, `.hero-rule` gold hairline) so it runs from first paint with no JS on the LCP path.
  - Scroll reveals: one `<Reveal>` client boundary per section (`src/components/motion/Reveal.tsx`, GSAP + ScrollTrigger via `useGSAP`). Server markup opts in with `data-motion="text|item|line|image|arch|draw|fade"`. A section already on screen at load is left static (no flash); styles are cleared after each tween.
  - Signature: the Columbarium arch photograph rises inside its frame while the gold outline (SVG, `pathLength=1`) traces itself on. The prayer arch draws on, then the candle glow and flames fade up.
  - Hover/press: nav gold underline draws from the left; buttons press to 0.97; `.link-quiet` underline darkens and settles toward the text; ministry photos zoom 4%; sacrament arrows slide on hover and focus. Mobile drawer slides in (350ms) and out (240ms, accelerating away; `inert` while it leaves). FAQ answers animate open (`::details-content`, progressive).
  - Header: transparent with white type over any page whose first section carries `data-hero` (homepage hero, `PageHero`); scroll-linked CSS animation (`animation-timeline: scroll(root)`, 0–100px) fades in the white bar while text flips to dark mid-way. Colours are `@property`-registered `--hdr-*` variables. Heroes reserve `--header-h` top padding and the header pulls them up with a negative margin. No hero (404, error) or no scroll-timeline support (Firefox today) = the solid header.
  - `prefers-reduced-motion`: GSAP reveals never register (`gsap.matchMedia`), CSS animations collapse to their end state. Without JS everything is visible.
- `.heading-display`, `.lede`, `.link-quiet`, `.link-quiet-light` live in `@layer components`; the `h1–h6` serif rule lives in `@layer base`, so Tailwind utilities (e.g. `font-sans`) override both.

## Accessibility

- Target: WCAG 2.1 AA
- Semantic HTML
- Keyboard navigation
- Sufficient color contrast (all text tokens verified)
- Alt text on all images (enforced in CMS schema)
- Visible focus states with `focus-visible:outline-2`
- Reduced motion: `prefers-reduced-motion: reduce` globally disables transitions, animations, and scroll-behavior
- Skip-to-content link as first focusable element
- Mobile nav focus trap with focus restoration

## Components

- `Container` — centered content wrapper
- `Section` — vertical rhythm section with background variants (default, warm, burgundy, white)
- `SectionHeading` — title, subtitle, eyebrow, gold underline; supports centered and left-aligned
- `ButtonLink` — primary, secondary, outline, gold, outline-light variants
- `ScheduleDisplay` — renders CMS schedule entries
- `PortableTextRenderer` — Portable Text rendering with parish styling
- `AnnouncementCard` — editorial announcement card
- `EventCard` — event with burgundy date block
- `HomilyCard` — homily preview
- `Header` — sticky top nav with gold top accent, cross motif, Server Component
- `MobileMenuTrigger` — Client Component for mobile menu state
- `MobileNav` — slide-out mobile menu with focus trap
- `Footer` — four-column institutional footer with CMS data
