# Project Requirements — Devolution '27

**Organizer:** GDG on Campus, MIT-WPU, Pune  
**Current Edition:** Devolution '27 (2027)  
**Previous Edition:** Devolution '26 (2026)  
**Phase Scope:** Frontend only (no backend, database, auth, payments, or email delivery)  
**Design System:** GDG MITWPU Editorial Minimal v2.2 ([DESIGN.md](./DESIGN.md))  
**Architecture:** Feature-based Next.js App Router ([ARCHITECTURE.md](./ARCHITECTURE.md))

---

## 1. Confirmed Product & Design Decisions

| Decision | Selection | Notes |
| --- | --- | --- |
| Current edition & year | **Devolution '27 (2027)** | Supersedes any 2026 references for the upcoming edition. |
| Previous edition & year | **Devolution '26 (2026)** | Used for the recap video and archive gallery (`public/assets/gallery/devolution-26/`). |
| Preloader duration | **~3.0–3.5 seconds** | Desktop only (`>= 768px`), skipped on mobile and `prefers-reduced-motion`. In-memory gate replays on full load/reload, skips internal SPA navigation. |
| Hero direction | **Preserve & enhance scroll-stream hero** | Keep the 11-card parallax cluster and scroll-lit statement; add immediate readability, date/venue metadata, and clear primary/secondary CTAs. |
| Hackathon registration UX | **4-step wizard** | Step 1: Team & Track → Step 2: Team Leader → Step 3: Team Members → Step 4: Review, GitHub & Consent. |
| PRN & Department fields | **Configurable via `config/hackathon.ts`** | Toggled via `collectPrn` and `collectDepartment` flags (plus `requirePrn` / `requireDepartment`) so requirements can change without editing UI components. |
| Global navigation | **Unified across all pages** | Same primary navigation (`Home`, `About`, `Hackathon`, `Speakers & Sessions`, `Job Fair`, `Schedule`, `Register`) across `/`, `/hackathon`, `/speaker-session`, and `/job-fair`. |
| Motion stack | **GSAP + ScrollTrigger + CSS + native scroll** | No Lenis or scroll hijacking; respect `prefers-reduced-motion` everywhere; clean up all `gsap.context()` instances. |
| Placeholder / dummy data | **Centralized realistic demo data** | Allowed for development so every route is reviewable end-to-end; strictly isolated in `config/` files and flagged `provisional` / `isPlaceholder` to prevent accidental publication as confirmed facts. |

---

## 2. Frontend-Only Constraints & Safeguards

The current phase **must not** introduce:

- Databases or ORM layers
- Authentication or user accounts
- Backend API routes or Server Actions for persisting form data
- Payment gateways or checkout flows
- Email delivery services
- Job Fair application forms, resume uploads, or candidate portals

### Demo Confirmation & Registration ID Policy

- All registration forms must validate inputs locally on the client and present a **clearly labeled demo confirmation** (e.g., `DEMO-HK-XXXX` for Hackathon, `DEMO-SS-XXXX` for Speakers & Sessions).
- Every confirmation screen and form footer must explicitly state that **no data was transmitted, saved, or used to reserve an official seat**.
- Form payloads should remain structured as clean typed objects ready to wire into a future backend endpoint.

### Provisional & Placeholder Data Policy

- All event dates, venues, schedules, speaker bios, company listings, prizes, tracks, problem statements, and contact links live strictly in `config/*.ts`.
- Data objects carry explicit metadata (`dataStatus: "provisional" | "confirmed"` or `isPlaceholder: true`) so unconfirmed values can be visually identified and audited before launch.
- Real previous-edition photography, logos, and videos are never fabricated; when media files are absent, components render clean architectural fallback frames.
- Sponsor logos are gated behind configuration (`showSection` / `confirmed`) so sample entries are never accidentally published as official affiliations.

---

## 3. Route Structure & Page Requirements

| Route | Purpose | Key Requirements |
| --- | --- | --- |
| `/` | Homepage | Preloader (desktop, 3–3.5s), unified Navbar, enhanced scroll-stream hero with date/venue/CTAs, About Devolution, 3 asymmetric interactive event cards, Previous Edition Recap (video modal/player + poster + fallback), Previous Edition Gallery (asymmetric editorial grid + accessible lightbox), Event Statistics (count-up on confirmed metrics only), Day 1 & Day 2 Git-inspired Schedule timeline, conditional Sponsors section, Final CTA, global Footer. |
| `/hackathon` | Hackathon Landing | Editorial hero, theme & metadata strip, About & pillars, Highlights, Tracks & domains, Problem Statements (by track, flagged provisional/TBA), Prizes & rewards, Rules & eligibility, Timeline, standalone Judging Criteria, FAQ accordion, Final CTA, global Footer. |
| `/hackathon/register` | Hackathon Registration | 4-step wizard, dynamic member fields matching selected team size, full leader + member field parity, configurable PRN & Department, GitHub URL, accessible validation, demo registration ID (`DEMO-HK-XXXX`). |
| `/speaker-session` | Speakers & Sessions Directory | Editorial intro, portrait-focused asymmetric speaker/session showcase, photo fallback, designation/company, bio, session metadata (date, time, duration, venue), LinkedIn link, `View Details`, `Register for Session`. |
| `/speaker-session/[slug]` | Session Detail | Full speaker biography, session abstract, key takeaways, schedule/venue metadata, LinkedIn link, pre-selected registration CTA (`/speaker-session/register?session=<slug>`). |
| `/speaker-session/register` | Session Registration | Full name, email, phone, college, branch, academic year, selected session/speaker (supports `?session=` pre-selection wrapped in `<Suspense>`), rules & consent checkbox, demo ID (`DEMO-SS-XXXX`). |
| `/job-fair` | Job Fair Overview | Read-only informational experience: introduction, participating companies, logos with fallback, short descriptions, role categories, schedule, location, official external links. **No** application forms, resume uploads, accounts, or registration. |

---

## 4. Registration Form Field Specifications

### 4.1 Hackathon Registration (`/hackathon/register`)

**Step 1 — Team & Track**
- Team name (required, min 2 chars)
- Selected track (required)
- Team size (required, configurable `minTeamSize`–`maxTeamSize` in `config/hackathon.ts`; default provisional `2–4`)

**Step 2 — Team Leader (Member 1)**
- Full name (required)
- Email address (required, valid format)
- Phone number (required, 10–15 digits)
- College name (required)
- Branch (required)
- Academic year (required)
- PRN (configurable via `registration.collectPrn` / `requirePrn`)
- Department (configurable via `registration.collectDepartment` / `requireDepartment`)

**Step 3 — Additional Team Members (Members 2…N)**
- Dynamically rendered from `teamSize - 1`
- Same field set as Team Leader: full name, email (unique across team), phone, college, branch, academic year, plus configurable PRN & Department

**Step 4 — Links, Review & Consent**
- GitHub profile / repository link (validated URL matching `github.com`, configurable required/optional)
- Full read-only summary of Team, Leader, and Members with quick-edit step jumps
- Rules & code of conduct acknowledgment checkbox (required)
- Submit action displays demo confirmation + deterministic/generated `DEMO-HK-XXXX` ID with explicit non-persisted notice

### 4.2 Session Registration (`/speaker-session/register`)
- Full name (required)
- Email address (required, valid format)
- Phone number (required, 10–15 digits)
- College name (required)
- Branch (required)
- Academic year (required)
- Selected session or speaker (required, pre-selectable via `?session=<slug>`)
- Rules and consent checkbox (required)
- Submit action displays demo confirmation + `DEMO-SS-XXXX` ID with explicit non-persisted notice

---

## 5. Non-Functional Requirements

### Visual & Design Compliance
- Pure neutral charcoal hierarchy (`#090909`, `#111111`, `#141414`, `#181818`), off-white text `#F3F2EE`, alpha-derived borders and muted states.
- `Google Sans` exclusively (`public/fonts/google-sans-variable.woff2`); sentence case; `tabular-nums` for dates, times, stats, and indices.
- Flat, border-driven architecture: no glassmorphism, no heavy drop shadows, no random gradients, no glowing blobs, no pill-shaped buttons or inputs.
- GDG accent colors (`#4384F3`, `#EA4335`, `#FABB05`, `#236232`, `#F2781B`) restrained to logos, `6px` category dots, focus rings, and thin structural timeline rails.

### Accessibility
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`), single `<h1>` per route, logical heading hierarchy.
- Keyboard-accessible navigation, drawers, tabs, accordions, gallery lightbox (`Esc`, `←`/`→`, focus return), and registration wizard.
- Visible `2px solid #4384F3` focus rings (`:focus-visible`).
- Full `aria-invalid`, `aria-describedby`, `role="alert"`, and `role="status"` form validation feedback.
- Skip-to-content link across layouts.
- Full support for `prefers-reduced-motion: reduce`.

### Performance & Engineering
- Strict TypeScript (`bunx tsc --noEmit`), clean ESLint (`bun run lint`), passing production build (`bun run build`).
- Next.js 16 `cacheComponents: true` compatibility (wrap `useSearchParams` in `<Suspense>`).
- `overflow-x-clip` instead of `overflow: hidden` on sticky ancestors.
- GPU-composited animations (`transform`, `opacity`, `clip-path`) with GSAP context cleanup.
- Next.js `<Image>` optimization for local assets; graceful fallbacks for missing media.
- Bun exclusively as package manager; no extra lockfiles.

---

## 6. Pending Official Information & Media Assets

Before switching from provisional/demo content to production launch, the organizing team must supply and confirm:

1. **Event basics:** Final Day 1 & Day 2 dates, exact MIT-WPU halls/buildings, official email, helpline phone, verified social URLs.
2. **Branding & recap:** Final Devolution '27 wordmark/OG banner, Devolution '26 recap video (local MP4 or YouTube/Vimeo URL) and 16:9 poster frame.
3. **Gallery:** Real Devolution '26 photographs (WebP/AVIF) with captions and alt text.
4. **Statistics:** Confirmed counts for speakers/mentors, builders, prize pool, hiring partners, etc.
5. **Hackathon:** Final theme, duration, confirmed tracks, official problem statements, team size rules, fee (if any), PRN/department requirement, judging rubric & weights, prize breakdown, registration deadlines.
6. **Speakers & Sessions:** Final speaker roster, titles, companies, bios, `4:5` headshots, LinkedIn URLs, session abstracts, schedule slots, venue halls.
7. **Job Fair:** Confirmed participating companies, SVG/PNG logos, descriptions, websites, role focus, Day 2 schedule.
8. **Sponsors:** Confirmed sponsor tiers, official dark-background-safe logos, website links.

Full asset replacement instructions will be documented in `ASSETS.md`.

---

## 7. Acceptance Criteria (Per Route)

> **Phase 6 status:** The homepage (`/`) is now feature-complete with provisional data & temporary media: Preloader, unified Navbar, Hero + 11-card Scroll Stream, About, Event Experiences, Recap (lazy playable temp video + poster), 9-plate Interactive Gallery + Lightbox, Git-branch Schedule (`config/schedule.ts`), Editorial Statistics (`config/home.ts`), Tiered Sponsors (`config/sponsors.ts`), Final CTA, and completed shared Footer (`FooterEventsList` guards unbuilt routes).
>
> **Phase 7 status:** The Hackathon landing page (`/hackathon`) is now complete with provisional data & temporary media: Signature Blueprint Hero (`Build. / Break. / Ship.` + animated SVG calibration reticle), sticky Hackathon section subnav with IntersectionObserver active states, scroll-lit Introduction & Theme (`Systems That Serve`), interactive asymmetric Tracks workbench with custom SVG schematics (`TrackArtwork.tsx`), cross-linked filterable/expandable Problem Statements (8 provisional briefs), oversized-numeral Prizes & Rewards (dummy amounts flagged unconfirmed), expandable Rules & Eligibility handbook (8 groups + Expand/Collapse all), elapsed-time Sprint Ruler Timeline (9 milestones synced with homepage provisional schedule), interactive Judging Criteria scorecard totaling 100%, keyboard-accessible FAQ accordion (10 questions), Final CTA bookend linking to `/hackathon/register`, and shared Navbar/Footer.
>
> **Phase 8 status:** The `/hackathon/register` 4-step registration preview wizard is now complete under `components/hackathon/registration/`: Step 1 (Team details with validated `?track=` preselection and resize confirmation), Step 2 (Team leader with configurable PRN & Department disabled by default), Step 3 (Dynamic `teamSize - 1` member switcher with full leader-member field parity, duplicate email/phone checks, and optional team GitHub URL), Step 4 (Structured review with direct edit jumps, 3 required acknowledgements, and non-persisted notice), and animated `DEMO-HK-XXXX` confirmation screen with copy button and duplicate-submit guard. Pure in-memory React state only (no storage persistence or backend calls).
>
> **Phase 9 status:** Speakers & Sessions (`/speaker-session` and dynamic `/speaker-session/[slug]`) is now complete with provisional sample data (`config/speaker-session.ts`), unified route handling for both speaker and session slugs (`generateStaticParams` + custom `not-found.tsx`), acoustic-wave conference Hero, sticky subnav, scroll-lit Intro, asymmetric portrait-driven Speaker Directory (8 fictional profiles with honest SVG placeholders, search & expertise filter), multi-filter Sessions Directory (8 provisional sessions synced with `SCHEDULE_CONFIG`), and distinct Day 1 / Day 2 editorial program timetable. Shared Navbar, Footer, homepage Experiences, and homepage Schedule links to `/speaker-session` are enabled (`status: "ready"`).
>
> **Phase 10 status:** Individual Session Registration (`/speaker-session/register`) is now complete under `components/speaker-session/registration/`: 3-step acoustic-wave wizard (`01 Session` with validated `?session=<slug>` preselection, invalid/unavailable notices, and Day/Speaker filtering; `02 Details` with configurable PRN & Department disabled by default; `03 Confirm` with edit jumps, 3 consents, and explicit frontend-only notice) and animated `DEMO-SS-XXXX` confirmation pass with copy action and duplicate-submit guard. All temporary Phase 10 registration notices across `/speaker-session`, `/speaker-session/[slug]`, and `Footer` have been replaced with real links.
>
> **Phase 11 status:** The read-only Day 2 Job Fair experience (`/job-fair`) is now complete under `components/job-fair/` and `config/job-fair.ts`: Talent ↔ Industry lattice Hero, sticky section subnav, scroll-lit Introduction & Opportunities (explicitly free of placement/employment guarantees), Participating Companies Directory (10 fictional provisional companies with neutral monograms), live Search + Industry + Opportunity filtering with clear action and empty state, distinct Day 2 horizontal run-sheet Schedule, Venue & interactive SVG Booth Directory (`A-01`–`B-05`, cross-linked from company listings), Participant Preparation guide distinguishing general advice from TBA official requirements, keyboard-accessible FAQ accordion (9 topics), and Final CTA (zero registration forms, resume uploads, or application flows). Shared Navbar, Footer, homepage Event Experiences (`speakers` and `jobFair` panels now both link directly when `status === "ready"`), and homepage Schedule links to `/job-fair` are active.
>
> **Phase 12 status:** Complete visual polish, performance, accessibility, routing, and SEO pass completed: added custom editorial root `app/not-found.tsx`, configurable `app/robots.ts` and Cache-Components-safe `app/sitemap.ts` (defaulting to `noindex, nofollow` during provisional preview via `NEXT_PUBLIC_SITE_URL` & `NEXT_PUBLIC_ALLOW_INDEXING`), fixed duplicate `<title>` suffixes across feature layouts, enabled AVIF/WebP image optimization in `next.config.ts`, migrated deprecated Next.js 16 `priority` props to `preload` / `loading="eager"`, resolved `DSC07386.JPG` LCP prioritization, reduced CLS on `/speaker-session/[slug]`, fixed homepage heading hierarchy (`h1 → h2 → h3`), added visible keyboard focus rings for interactive Job Fair SVG booths, added shared `.dg-select` dropdown consistency, improved Navbar mobile drawer focus management & `inert` handling, refined Speakers hero photo framing (`object-[50%_92%]`) & CTA hierarchy, balanced Schedule filter chips, aligned Hackathon hero metadata & coordinates (`18.5196°N`), synced `config/home.ts` dates from `SITE_CONFIG`, and removed obsolete `RegistrationNoticeButton.tsx` and Phase 10 copy.
>
> **Phase 13 status (Final QA & Deployment Readiness):** Completed end-to-end production QA across all 27 routes/endpoints (24 valid routes returning `200`, both invalid routes rendering branded 404 with `noindex`, `robots.txt` serving `Disallow: /`, `sitemap.xml` empty in preview), verified interactive flows across Home, Hackathon, Speakers & Sessions, and Job Fair, verified full E2E demo registration flows (`DEMO-HK-BB3G`, `DEMO-SS-WGSY`) with `0` outbound non-GET requests, confirmed `0 px` horizontal overflow across 80 route × viewport checks (`320px`–`1920px`), confirmed all 28 active runtime media paths exist on disk, and authored [FINAL_QA_REPORT.md](./FINAL_QA_REPORT.md) and [DEPLOYMENT.md](./DEPLOYMENT.md). Ready for deployment once provisional content, temporary media, domain env vars, and manual cross-browser checks are completed.

- **`/`**: Desktop preloader completes in 3–3.5s once per hard load; hero displays event branding, date, venue, and CTAs without hiding essential content behind scroll; all 3 event cards route cleanly; recap modal opens/closes without autoplaying sound; gallery lightbox supports keyboard navigation; schedule switches Day 1/Day 2 cleanly on desktop and mobile; zero dead links; zero console/hydration errors.
- **`/hackathon`**: Preserves editorial quality while displaying Theme, Tracks, Problem Statements, Prizes, Rules, Timeline, Judging Criteria, and FAQ cleanly on mobile and desktop.
- **`/hackathon/register`**: 4-step wizard enforces step validation, syncs dynamic member count, toggles PRN/Department via config, validates GitHub URL, renders demo registration ID with clear non-persisted disclaimer.
- **`/speaker-session` & `/speaker-session/[slug]`**: Portrait-led editorial layout, working detail routes, valid LinkedIn/registration links, graceful photo fallbacks.
- **`/speaker-session/register`**: Accessible validation, `?session=` pre-selection works in production build, demo confirmation ID with disclaimer.
- **`/job-fair`**: Read-only company showcase, schedule, venue, and external links; zero application/upload/account UI.
- **Global**: Consistent Navbar & Footer across all routes; responsive at `375px`, `768px`, `1280px`, `1440px`; `bunx tsc --noEmit`, `bun run lint`, and `bun run build` exit with code `0`.
