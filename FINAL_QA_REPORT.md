# Final QA Report — Devolution '27 (Phase 13)

**Date:** January 2, 2027  
**Build Under Test:** Next.js `16.5.3` (Turbopack), React `19.3.1`, Bun `1.4.4`, `next start` production mode  
**Primary Browser Tested:** Headless Chromium (`chromium-1255` via Chrome DevTools Protocol)  
**Overall Engineering Status:** **PASS (Frontend Preview Ready)** — Zero critical code, routing, overflow, console, hydration, or build defects.  
**Public Launch Readiness:** **BLOCKED pending official event data, real media assets, domain configuration, and backend registration API (if live registration is required).**

---

## 1. Passed Checks

### 1.1 Build, TypeScript & Lint
- `bunx tsc --noEmit` — **PASS** (0 errors)
- `bun run lint` — **PASS** (0 errors, 0 warnings)
- `bun run build` — **PASS** (compiled in 564ms; TypeScript finished in 1.4s; 29/29 static outputs prerendered; `cacheComponents: true` & `partialPrefetching: true` active)

### 1.2 Complete Route & HTTP Verification (27 / 27 Passed)
All 24 valid routes returned HTTP `200`, both invalid routes rendered branded 404 UI with `noindex`, and SEO/PWA endpoints returned valid responses:
- `/` (`200`)
- `/hackathon` (`200`)
- `/hackathon/register` (`200`)
- `/speaker-session` (`200`)
- `/speaker-session/register` (`200`)
- All **8 speaker detail pages** (`200`): `kavya-menon`, `siddharth-rao`, `ananya-kulkarni`, `devansh-patel`, `meghna-iyer`, `rohan-desai`, `tanvi-joshi`, `nikhil-bhatt`
- All **8 session detail pages** (`200`): `opening-keynote-and-practitioner-panel`, `production-ai-systems-and-evaluation`, `designing-resilient-cloud-native-backends`, `hands-on-web-performance-and-tooling-lab`, `agentic-ai-workflows-with-humans-in-the-loop`, `practical-appsec-and-supply-chain-hygiene`, `when-distributed-systems-fail-quietly`, `portfolios-interviews-and-first-engineering-roles`
- `/job-fair` (`200`)
- `/invalid-phase13-404` (custom dark editorial root `app/not-found.tsx`, `noindex`)
- `/speaker-session/invalid-phase13-slug` (custom nested `not-found.tsx`, `noindex, nofollow`)
- `/robots.txt` (`200` — `User-Agent: *` / `Disallow: /` in preview mode)
- `/sitemap.xml` (`200` — empty `<urlset>` in preview mode)
- `/manifest.webmanifest` (`200`)

### 1.3 Navigation, History & Internal Links
- All internal links collected from `/` (`6` distinct root paths) returned HTTP `200` (`broken: []`).
- Event Experience cards on `/` link directly to `/hackathon`, `/speaker-session`, and `/job-fair`.
- Browser history verified: `/hackathon` → `/hackathon/register?track=cybersecurity` → `history.back()` (`/hackathon`) → `history.forward()` (`/hackathon/register?track=cybersecurity`).
- Zero console errors, zero page exceptions, zero server warnings on `next start`.

### 1.4 Interactive Feature Verification
- **Homepage (`/`):** Preloader unmounts cleanly on desktop (~3.2s); skip link present; Recap video modal opens (`<video>` paused, no autoplay sound) and closes on `Escape`; Gallery lightbox opens, navigates forward/back with `ArrowRight`/`ArrowLeft`, closes on `Escape`, and restores focus to trigger plate; Schedule switches to Day 2 and filters to `Job Fair`; Statistics, Sponsors, and Final CTA sections present.
- **Hackathon (`/hackathon`):** Skip link present; 4 track tabs switch cleanly (`aria-selected="true"`); Problem Statement filter (`Cloud`) toggles `aria-pressed="true"`; Judging Criteria total equals `100%`; FAQ accordion initializes item 1 open (`aria-expanded="true"`) and toggles cleanly (`true → false → true`).
- **Speakers & Sessions (`/speaker-session`):** Skip link present; speaker search scoped to `#speakers` filters `"Kavya"` → shows `Kavya Menon`, excludes `Nikhil Bhatt`; session Day 2 toggle activates `aria-pressed="true"`; format `<select>` uses shared `.dg-select` custom chevron.
- **Job Fair (`/job-fair`):** Skip link present; company search shows empty state for `"zzz-no-match"` and matches `"Kestrel Software Labs"`; Booth `B-02` click selects booth (`aria-pressed="true"`) with `.jf-booth-btn` focus ring class; `0` `<form>` elements present (strictly read-only informational page); FAQ accordion toggles (`true → false`).

### 1.5 End-to-End Registration Verification (Frontend-Only)
- **Hackathon (`/hackathon/register`):**
  - Empty Step 1 submission blocked with `role="alert"`.
  - Team name `"QA Null Pointers"`, track selected, team size `3` (`Member 3` tab dynamically appears).
  - Step 2 invalid email (`not-an-email`) & phone (`123`) blocked with inline alert.
  - Step 3 duplicate email & phone matching Team Leader blocked (`duplicateBlocked: true`).
  - Step 4 submission without consents blocked (`consentBlocked: true`).
  - Review `"Edit"` jump returns to Step 1 with `"QA Null Pointers"` state preserved.
  - `"Reset form"` opens confirmation `[role="alertdialog"]`; cancel keeps data intact.
  - Valid submission generates `DEMO-HK-XXXX` confirmation ID (observed: `DEMO-HK-BB3G`) with `"NOT AN OFFICIAL TICKET"` disclaimer; submit form unmounts after confirmation (preventing duplicate submission); Copy button clicked cleanly.
- **Speakers & Sessions (`/speaker-session/register`):**
  - Invalid `?session=invalid-slug-check` shows `role="alert"` `"not recognized"` notice.
  - Valid `?session=production-ai-systems-and-evaluation` shows preselection notice.
  - Step 2 invalid email (`bad`) & phone (`12`) blocked.
  - Step 3 submission without consents blocked.
  - Valid submission generates `DEMO-SS-XXXX` confirmation ID (observed: `DEMO-SS-WGSY`) with `"NOT AN OFFICIAL SEAT"` disclaimer.
- **Zero External Data Transmission:** CDP `Network.requestWillBeSent` confirmed **`0` non-GET/HEAD requests** across the entire test suite (`outboundPostRequests: []`).

### 1.6 Responsive Sweep (80 Route × Viewport Combinations)
Zero horizontal page overflow (`scrollWidth <= innerWidth + 1px`) across all 8 primary routes (`/`, `/hackathon`, `/hackathon/register`, `/speaker-session`, `/speaker-session/register`, `/speaker-session/kavya-menon`, `/speaker-session/production-ai-systems-and-evaluation`, `/job-fair`) at all 10 viewports:
`320×700`, `360×760`, `375×812`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1280×720`, `1440×900`, `1920×1080`.

### 1.7 Accessibility & Media Asset Integrity
- **Mobile navigation drawer:** Initially `inert`, opens cleanly (`inert` removed, `aria-expanded="true"`), closes on `Escape` (`inert` restored, focus returned to toggle button).
- **Reduced motion (`prefers-reduced-motion: reduce`):** Desktop preloader skipped immediately; hero manifesto rendered at `opacity: 1`.
- **Media path check:** All **28 active runtime media paths** referenced in `config/*.ts` exist on disk (`0` missing runtime assets; 2 regex matches were JSDoc example comments).
- **SEO preview safety:** `<meta name="robots" content="noindex, nofollow">` active, `/robots.txt` serves `Disallow: /`, `/sitemap.xml` serves empty `<urlset>`.

### 1.8 Server Terminal Logs
Clean `next start` output with zero warnings, errors, or runtime exceptions:
```text
▲ Next.js 16.5.3
- Local:         http://127.0.0.1:3421
✓ Ready in 112ms
✓ Running next.config.ts took 27ms
```

---

## 2. Failed Checks
- **None** in application functionality, routing, responsive layout, TypeScript, ESLint, or production build. *(Note: During script execution, 4 initial test assertions failed solely due to test-selector mistakes — FAQs initializing item 1 open, speaker search scoped against full page text instead of `#speakers`, case-sensitive `"preselected"` match, and radio selection — all 4 were re-run directly and verified passing.)*

---

## 3. Not Tested / Tooling Limitations
- **Firefox:** `/usr/bin/firefox` and Playwright `firefox-1572` exist on disk, but the Playwright Node package is not installed in `node_modules` to drive automated Firefox verification.
- **WebKit / Safari:** Not available on this Linux environment.
- **Lighthouse CLI & `axe-core`:** Not installed in this environment; no Lighthouse or axe-core scores are claimed.
- **Screen readers (NVDA / VoiceOver / TalkBack):** Not manually tested; semantic landmarks, ARIA attributes, focus restoration, and live regions were verified via DOM/CDP checks.
- **Physical mobile devices / touch gestures:** Tested via Chromium mobile viewport emulation (`320px`–`430px`), not physical iOS/Android hardware.
- **Production indexing mode (`NEXT_PUBLIC_ALLOW_INDEXING=true`):** Not flipped in `.env.local` to avoid configuring an invented domain; verified by code inspection of `config/site.ts`, `app/robots.ts`, and `app/sitemap.ts`.

---

## 4. Known Limitations
- **Frontend-only registration flows:** Both `/hackathon/register` and `/speaker-session/register` store data purely in React memory and display preview IDs (`DEMO-HK-*` / `DEMO-SS-*`). Refreshing the tab clears entered data.
- **Nested invalid slug CLS:** `/speaker-session/does-not-exist-404` measured `CLS = 0.1407` during Phase 12 verification (slightly above the `0.10` "Good" threshold) due to the shorter 404 body replacing the taller streaming skeleton.
- **Unreferenced legacy assets retained:** `public/assets/image1.png`–`image5.png` (~9.7 MB) remain on disk pending explicit approval to remove.
- **Large source texture:** `public/gdg-mitwpu/public/assets/bg.jpeg` (2.4 MB) is still referenced as a monochrome backdrop; Next.js Image Optimization automatically compresses/resizes it at runtime.

---

## 5. Remaining Provisional Content & Deployment Blockers

All unconfirmed items are isolated in `config/*.ts` and flagged for replacement before public launch:

| Config File | `isTemporary*` | `isProvisional` | `isPlaceholder` | Temp Media Refs | Items Requiring Replacement |
| --- | :---: | :---: | :---: | :---: | --- |
| `config/site.ts` | 0 | 1 | 6 | 0 | Event dates/times/venue, contact email/phone, 5 social links, `dataStatus` |
| `config/home.ts` | 1 | 3 | 9 | 9 (`gdg-mitwpu`) | Hero/experience photos, `bg.jpeg`, stats targets, speaker/company home preview slots |
| `config/gallery.ts` | 11 | 0 | 0 | 22 (`gdg-mitwpu`), 2 (`video1.mp4`) | Official Devolution '26 recap video, poster, and 9 verified gallery plates |
| `config/schedule.ts` | 0 | 16 | 0 | 0 | Official Day 1 & Day 2 timings, room numbers, speaker/host names |
| `config/sponsors.ts` | 0 | 0 | 10 | 0 | Confirmed sponsor logos/URLs (or set `showSampleSlots: false`) |
| `config/hackathon.ts` | 7 | 23 | 0 | 7 (`gdg-mitwpu`) | Theme, tracks, problem briefs/PDFs, prizes, rules, timeline, judging, FAQs, photos |
| `config/speaker-session.ts` | 5 | 18 | 9 | 5 (`gdg-mitwpu`) | 8 fictional speaker profiles, `4:5` headshots, 8 sample sessions, stage photos |
| `config/job-fair.ts` | 3 | 20 | 0 | 3 (`gdg-mitwpu`) | 10 fictional company profiles, logos, booth coordinates, Maps link, photos |

**Mandatory before public launch (see [DEPLOYMENT.md](./DEPLOYMENT.md)):**
1. Replace all provisional/fictional copy, emails, socials, companies, speakers, prizes, and temporary media.
2. Add official `1200×630` OpenGraph share image.
3. Configure `NEXT_PUBLIC_SITE_URL` (confirmed domain) and `NEXT_PUBLIC_ALLOW_INDEXING=true`.
4. Decide whether registrations move to a live backend or external platform (e.g., Devfolio/Unstop/Google Forms).
5. Run manual Firefox, Safari/WebKit, screen-reader, and Lighthouse/axe-core audits on the final content.
