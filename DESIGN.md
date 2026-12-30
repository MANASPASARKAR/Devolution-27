---
version: "2.2"
name: GDG MITWPU Editorial Minimal
description: A dark, spacious, typography-led event design system pairing GDG MITWPU's dark campus palette and Google Sans typography with a flat, border-driven editorial layout, accessible contrast, pure neutral charcoal depth layers, and sharp motion rules.
colors:
  primary: "#F3F2EE"
  primary-hover: "rgba(243, 242, 238, 0.88)"
  secondary: "#4384F3"
  tertiary: "#F2781B"
  neutral: "#090909"
  surface: "#111111"
  preloader: "#141414"
  cavity: "#181818"
  on-surface: "#F3F2EE"
  text: "#F3F2EE"
  muted: "rgba(243, 242, 238, 0.62)"
  unlit: "rgba(243, 242, 238, 0.22)"
  grid-dot: "rgba(243, 242, 238, 0.09)"
  border: "rgba(243, 242, 238, 0.16)"
  border-soft: "rgba(243, 242, 238, 0.08)"
  border-hover: "rgba(243, 242, 238, 0.28)"
  background: "#090909"
  error: "#D94B4B"
  accent-olive: "#6B7C4E"
  accent-green: "#236232"
  accent-blue: "#4384F3"
  accent-orange: "#F2781B"
  accent-red: "#EA4335"
  accent-yellow: "#FABB05"
typography:
  headline-display:
    fontFamily: "Google Sans"
    fontSize: "72px"
    fontWeight: 500
    lineHeight: "76px"
    letterSpacing: "-0.03em"
  headline-xl:
    fontFamily: "Google Sans"
    fontSize: "60px"
    fontWeight: 500
    lineHeight: "64px"
    letterSpacing: "-0.03em"
  headline-lg:
    fontFamily: "Google Sans"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: "42px"
    letterSpacing: "-0.025em"
  headline-md:
    fontFamily: "Google Sans"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Google Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
    letterSpacing: "0em"
  body-md:
    fontFamily: "Google Sans"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Google Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0em"
  label-lg:
    fontFamily: "Google Sans"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "0em"
  label-md:
    fontFamily: "Google Sans"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "0em"
  label-sm:
    fontFamily: "Google Sans"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0em"
  caption:
    fontFamily: "Google Sans"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "0.02em"
rounded:
  none: "0px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "56px"
  gutter: "24px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    border: "1px solid {colors.border}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    border: "1px solid {colors.border-hover}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "0px"
    height: "auto"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.xl}"
    padding: "12px"
  card-cavity:
    backgroundColor: "{colors.cavity}"
    border: "1px solid {colors.border-soft}"
    rounded: "{rounded.lg}"
    pattern: "radial-gradient(rgba(243, 242, 238, 0.09) 1px, transparent 1px)"
    patternSize: "10px 10px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    border: "1px solid {colors.border}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
    height: "44px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    border: "1px solid {colors.border-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "6px 10px"
---

# GDG MITWPU Editorial Minimal

## Overview
A calm, understated, typography-led event design system on a dark GDG MITWPU canvas. It uses generous negative space, crisp 1px structural borders, left-aligned editorial reading flow, pure neutral charcoal depth cavities, and restrained GDG brand accents so agendas, speakers, hackathon tracks, and hiring information stay clear and credible to both students and recruiters.

## Colors
All base dark surfaces use pure neutral charcoal (`R === G === B`, zero blue cast). Previously `#16161D` ("Eigengrau") was retired in v2.2 because its blue undertone clashed visibly next to warm off-white `#F3F2EE` and pure `#090909`. Structural utility tokens (`muted`, `unlit`, `grid-dot`, `border`, `border-soft`, `border-hover`, `primary-hover`) are derived exclusively as alpha-channel variants of `on-surface` (`#F3F2EE`).

- **Background / Neutral (`#090909`):** Base dark canvas for the page, Section 2 scroll stage, and low-emphasis button interiors. Never substitute pure `#000000`.
- **Surface (`#111111`):** Slightly lifted neutral layer for card outer shells, Section 3 stats band, inputs, chips, and hovered secondary controls (`border: 1px solid rgba(243, 242, 238, 0.16)`).
- **Preloader Overlay (`#141414` / `--bg-preloader`):** Soft pure neutral gray-black used **ONLY** for the Section 1 desktop preloader curtain so lifting it reveals `#090909` cleanly with zero blue cast.
- **Card Inner Cavity (`#181818` / `--bg-cavity`):** Neutral charcoal cavity inside Section 2 floating cards, paired with the `grid-dot` matrix and `1px solid rgba(243, 242, 238, 0.08)`.
- **On-surface / Text (`#F3F2EE`):** Soft off-white used for headlines, primary copy, active nav items, and icons to avoid dark-mode halation. Never substitute pure `#FFFFFF`.
- **Primary (`#F3F2EE`) & Primary Hover (`rgba(243, 242, 238, 0.88)`):** High-contrast CTA fill paired with `#090909` text.
- **Muted (`rgba(243, 242, 238, 0.62)`):** Secondary nav links, supporting copy, timestamps, metadata, and tertiary inline links.
- **Unlit (`rgba(243, 242, 238, 0.22)`):** Dimmed pre-illumination state for scroll-lit hero characters (animating smoothly to `#F3F2EE`).
- **Grid Dot (`rgba(243, 242, 238, 0.09)`):** Subtle neutral dot-matrix pattern inside graphic card cavities (`radial-gradient(rgba(243, 242, 238, 0.09) 1px, transparent 1px)` at `background-size: 10px 10px`) so cards remain visually crisp on lower-contrast screens.
- **Border (`rgba(243, 242, 238, 0.16)`):** Default 1px structural stroke for cards, buttons, inputs, and section dividers.
- **Border-soft (`rgba(243, 242, 238, 0.08)`):** Subtle internal divider for card cavities, chips, agenda rows, and nested grid rules.
- **Border-hover (`rgba(243, 242, 238, 0.28)`):** Crisp edge shift on hovered secondary buttons and interactive cards.
- **Secondary / Accent-blue (`#4384F3`):** Interactive focus rings (`focus-visible`), inline links, and active indicators. Passes AA contrast against `#090909`.
- **Tertiary / Accent-orange (`#F2781B`):** Sparing highlight for event-track badges or key callouts.
- **Brand Logo Accents (`#236232`, `#4384F3`, `#EA4335`, `#FABB05`, `#F2781B`):** Preserve these saturated hues distinctly inside the GDG mark, small category dots, and isolated badges. Do not wash backgrounds or large cards in them.
- **Accent-olive (`#6B7C4E`):** Decorative non-text brand swatch only. **Never** use for text or primary button backgrounds (fails WCAG AA contrast for normal text against both `#090909` and `#F3F2EE`).
- **Error (`#D94B4B`):** Validation messages and destructive states only.

## Dark-Layer Hierarchy (Pure Neutral Charcoal)
Establish clear architectural separation across sections and floating elements using these four neutral charcoal layers (`R === G === B`):
1. **Preloader Overlay (`--bg-preloader`):** `#141414`
2. **Root Canvas & Section 2 Stage:** `#090909`
3. **Card Outer Shell & Section 3 Band:** `#111111` (`1px solid rgba(243, 242, 238, 0.16)`)
4. **Card Inner Cavity (`--bg-cavity`):** `#181818` + `grid-dot` pattern (`1px solid rgba(243, 242, 238, 0.08)`)

## Typography
Use `Google Sans` (`font-family: "Google Sans", system-ui, sans-serif`) as the single typeface across headlines, body copy, navigation, buttons, and inputs. Apply `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;` globally on dark surfaces so strokes render cleanly.

- **Headlines (`fontWeight: 500`):** Tight, restrained negative tracking tuned for bright text on dark backgrounds (`-0.03em` on display/XL, `-0.025em` on LG, `-0.01em` on MD).
  - `headline-display`: `72px` desktop (`clamp(2.5rem, 6vw, 4.5rem)` responsive), `76px` line height. Hero anchor only.
  - `headline-xl`: `60px` desktop (`clamp(2.25rem, 4.5vw, 3.75rem)` responsive), `64px` line height. Major section statements.
  - `headline-lg`: `36px`, `42px` line height. Standard section titles.
  - `headline-md`: `18px`, `24px` line height. Card headers, row titles, and sub-blocks.
- **Body (`fontWeight: 400`, `letterSpacing: 0em`):** `body-lg` (`18px` / `28px`) for lead copy, `body-md` (`16px` / `24px`) for default prose, `body-sm` (`14px` / `20px`) for supporting details.
- **Labels & Meta (`fontWeight: 500`):** `label-lg` (`18px`), `label-md` (`16px`), `label-sm` (`14px`) for buttons, nav, and filter controls; `caption` (`12px` / `400` / `0.02em`) for footnotes.
- **Numbers:** Apply `font-variant-numeric: tabular-nums;` to all schedule timestamps, countdowns, stats, and pricing/prize figures.
- **Case:** Default to **sentence case** everywhere. No all-caps navigation clutter or wide editorial tracking.

## Layout & Grid
- **Container:** Fixed centered wrapper with `max-width: 1200px`, horizontal padding `24px` on mobile (`<768px`) and `32px` on desktop (`>=768px`). Never stretch editorial text full-bleed across wide screens.
- **Alignment & Measure:** Left-align headlines, descriptions, and structured rows inside generous negative space. Cap body paragraphs at `max-width: 65ch`.
- **Grid:** 12-column desktop grid with `24px` gutters (`gutter`), collapsing cleanly to single-column stacked blocks on mobile.
- **Vertical Rhythm:** Separate major sections with `1px solid {colors.border}` rules and `96px` vertical padding (`section`) on desktop, dropping to `56px` (`xl`) on mobile. Use `xs` (`8px`) and `sm` (`16px`) for tight UI clusters, `md` (`24px`) for standard groups, and `lg` (`32px`) for internal section breaks.
- **Direct Text-Over-Card Overlap (Section 2):** `DESIGN.md` permits direct text-over-card overlap in Section 2 **without** blurry radial backdrop scrims, provided cards stay dark (photos dimmed inside the `#181818` cavity to `brightness(0.72)`).

## Elevation & Depth
- Strictly flat architecture: establish hierarchy with neutral tonal stepping (`#090909` vs `#111111` vs `#141414` vs `#181818`), `1px` borders, and whitespace.
- Zero heavy drop shadows, neon glows, glassmorphism, or multi-stop gradients.
- Floating UI (sticky header, menus, tooltips) uses `#111111` (or opaque `#090909` on fixed nav with a bottom `1px solid rgba(243, 242, 238, 0.12)` on scroll) and no blurred glow halo.

## Shapes (Soft-Corner Radius Ladder)
- **Floating cards (outer shell):** `16px` (`rounded-2xl` / `rounded.xl`)
- **Inner card cavities / media frames:** `12px` (`rounded-xl` / `rounded.lg`)
- **Buttons (`Register`):** `8px` (`rounded-lg` / `rounded.md`)
- **Tiny category dots & chips:** `9999px` (`rounded-full` / `rounded.full`)
- **Form inputs:** `0px` (`rounded-none` / `rounded.none`) for sharp rectilinear precision.

## Components
- **Buttons:**
  - `button-primary`: `48px` height (`40px` compact navbar variant), `12px 24px` padding, `8px` radius (`rounded-lg`), `#F3F2EE` fill, `#090909` text. Hover shifts only background to `rgba(243, 242, 238, 0.88)`—no scaling, jumping, or shadow bloom.
  - `button-secondary`: `48px` height, `12px 24px` padding, `8px` radius, `#090909` fill, `#F3F2EE` text, `1px solid {colors.border}`. Hover shifts to `#111111` with `1px solid {colors.border-hover}`.
  - `button-tertiary`: Unpadded inline text in `muted`; shifts to `#F3F2EE` on hover.
  - Show `outline: 2px solid {colors.secondary}; outline-offset: 2px;` on `:focus-visible`.
- **Floating Cards:** Flat `#111111` outer shells with `1px solid rgba(243, 242, 238, 0.16)`, `16px` radius (`rounded-2xl`), and `10px–12px` padding housing a `#181818` inner cavity (`12px` radius, `1px solid rgba(243, 242, 238, 0.08)`, `grid-dot` matrix). Interactive desktop cards step border to `border-hover` (`rgba(243, 242, 238, 0.28)`) on hover.
- **Schedule / Agenda Rows:** Use full-width horizontal rows separated by `1px solid {colors.border-soft}` instead of boxed card grids. Structure each row as a crisp 3-zone grid: fixed-width `tabular-nums` time slot (`muted`) → session title (`headline-md`) + speaker/venue (`body-sm`, `muted`) → optional track `chip` on the right.
- **Inputs:** `#111111` background, `1px solid {colors.border}`, `0px` radius, `10px 14px` padding, `44px` minimum height across desktop and mobile for reliable touch targets. `:focus-visible` shifts border to `#4384F3` with `box-shadow: 0 0 0 1px #4384F3` and zero blurred glow.
- **Chips:** `#111111` fill, `1px solid {colors.border-soft}`, `body-sm`, `6px 10px` padding, `9999px` radius. May include one `6px` circular GDG accent dot (`#4384F3`, `#EA4335`, `#FABB05`, `#236232`, or `#F2781B`) to signal tracks.
- **Navigation & Announcement Strip:** Single-row top bar (`64px` height, `#090909`, bottom `1px solid rgba(243, 242, 238, 0.12)` on scroll) with `muted` links, `#F3F2EE` active state, and exactly one compact primary CTA. Any announcement strip stays single-line, text-first, and muted with a subtle accent dot.

## Motion
All motion serves architectural precision—never playfulness or spectacle.

- **Master Easing Curves:**
  - Sharp reveals, sliced bands, nav & card hovers: `cubic-bezier(0.77, 0, 0.175, 1)`
  - Curtain exit lift: `cubic-bezier(0.65, 0, 0.35, 1)` (accelerates and settles smoothly without snapping)
- **Banned Patterns:** No springs, bounce, elastic curves, overshoot, wiggles, continuous floating/bobbing loops, rotating blobs, confetti, parallax scroll-jacking, or scale jumps above `1.03`.
- **Durations:**
  - Micro-interactions (hover color/border shifts, focus rings): `160ms–220ms`
  - Scroll-triggered fades: `500ms–700ms`
  - Vertical slot-roll reveals (`PRELOADER_TIMINGS`): `500ms` entry roll (`36ms` stagger), `580ms` slot swap (`42ms` stagger), `450ms` hold, `1100ms` curtain exit
  - Desktop preloader cadence: `~4.06s` unhurried sequence (`totalMs` derived from `PRELOADER_TIMINGS`)
- **Scroll-Triggered Reveals:**
  - Animate `opacity: 0 → 1` with `transform: translateY(16px) → translateY(0)`.
  - Fire once when `15%–20%` enters the viewport (`threshold: 0.15`). Never re-hide on upward scroll.
  - Stagger sibling items by `40ms–60ms`, capped at `300ms` total spread per group.
- **Desktop Preloader (Section 1 — `#141414` Neutral Charcoal):**
  - Desktop only (`>= 768px`); skipped on mobile (`< 768px`) and under `prefers-reduced-motion: reduce`.
  - Render as a **non-blocking overlay** above an already-mounted Navbar and Section 2 (`z-50`), never delaying initial DOM paint or blocking LCP. Unmount strictly after the curtain exit transition finishes (`onTransitionEnd`), backed by `totalMs + 1500` failsafe timeout.
  - Guard with an in-memory module-level flag (`hasPlayedOnDocumentLoad`) so it plays **once per document load/reload** (including every `F5` / `Cmd+R` refresh) and is skipped on internal SPA route transitions—never use `sessionStorage` or `localStorage`.
- **Performance & Accessibility:** Animate strictly GPU-composited properties (`transform`, `opacity`, static `clip-path`). Never animate `width`, `height`, `top`, `left`, or blur filters on scroll. Under `@media (prefers-reduced-motion: reduce)`, skip the preloader entirely, illuminate all Section 2 characters immediately at `#F3F2EE`, keep cards statically positioned cleanly behind text, and show Section 3 at full opacity.

## Do's and Don'ts
- Do keep layouts spacious, max `1200px` wide (`1440px` for desktop grid nav), and separated by `1px` borders and pure neutral charcoal tonal stepping (`#090909` / `#111111` / `#141414` / `#181818`).
- Do use `Google Sans` exclusively, sentence case, and `tabular-nums` for dates, times, and metrics.
- Do keep multicolor GDG accents contained to the logo mark, `6px` category dots, and isolated badges.
- Do route transitions through `cubic-bezier(0.77, 0, 0.175, 1)` (and `cubic-bezier(0.65, 0, 0.35, 1)` for preloader curtain exit) and enforce `prefers-reduced-motion`.
- Don't use `#16161D`, `#6B7C4E`, `#000000`, `#FFFFFF`, or any blue-tinted/off-palette hex codes for surfaces, text, or buttons.
- Don't add drop shadows, gradients, glassmorphism, neon glows, blurry radial text scrims, or full-pill (`9999px`) buttons/inputs.
- Don't place `overflow: hidden` or `overflow-x: hidden` on ancestors of sticky containers—use `overflow-x-clip`.
- Don't unmount the preloader mid-motion or use bouncy spring physics.
