# Deployment Readiness Guide — Devolution '27

**Framework:** Next.js `16.5.3` (App Router, Turbopack)  
**React:** `19.3.1`  
**Package Manager:** Bun (`bun@1.4.4`)  
**Runtime:** Node.js (current LTS)  
**Rendering Modes:** Static Prerender (`○`), Cache Components (`cacheComponents: true`), Partial Prefetching (`partialPrefetching: true`)  
**Backend Status:** Frontend-only (no database, auth, API routes, payments, or email delivery)

> [!WARNING]
> **Do not enable public search indexing or promote this preview build as the official event site** until every provisional item listed in Section 4 below (and [FINAL_QA_REPORT.md](./FINAL_QA_REPORT.md)) has been replaced and approved by the GDG on Campus MIT-WPU organizing team.

---

## 1. Platform & Build Configuration (Vercel / Node Host)

There is currently **no `vercel.json`** or linked `.vercel/` directory in the repository. Vercel auto-detects Next.js and Bun from `package.json` (`"packageManager": "bun@1.4.4"`) and `bun.lock`.

| Setting | Value |
| --- | --- |
| Framework Preset | Next.js |
| Install Command | `bun install` |
| Build Command | `bun run build` |
| Start Command (self-hosted Node) | `bun run start` |
| Root Directory | `.` (repository root) |
| Node.js Version | Current LTS (20+ / 22+ recommended) |
| Output Directory | `.next` (default) |

### Active `next.config.ts` Flags

- `images.formats: ["image/avif", "image/webp"]` — Automatic AVIF/WebP delivery via Next.js Image Optimization.
- `cacheComponents: true` — Enabled; dynamic routes like `/speaker-session/[slug]` stream inside `<Suspense>` while keeping an instant shell.
- `partialPrefetching: true` — Enabled for fast client-side route transitions.
- `experimental.agentFeedback: true` — Written by `next dev` workflow; harmless in production builds.
- `turbopack.rules` — Tailwind CSS v4 loader configuration (`@tailwindcss/turbopack`).

---

## 2. Environment Variables

No secrets or API keys are required for the current frontend-only phase. See [env.example](./env.example).

| Variable | Preview Default | Production Launch Value | Effect |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | *(unset)* | Official confirmed origin (e.g., `https://...`, no trailing slash) | Enables `metadataBase`, canonical URLs (`alternates.canonical`), and `sitemap.xml` URLs. Never set an invented domain. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | *(unset / `false`)* | `"true"` *(only after official content is live)* | Controls `<meta name="robots">` (`index, follow` vs `noindex, nofollow`), `robots.txt` (`Allow: /` with registration routes disallowed vs `Disallow: /`), and `sitemap.xml` emission. |

### Behavior Matrix

- **Preview (default — vars unset or `false`):**
  - `<meta name="robots" content="noindex, nofollow" />` across all pages
  - `/robots.txt` serves `User-Agent: *` / `Disallow: /`
  - `/sitemap.xml` serves an empty `<urlset>`
  - No `metadataBase` or invented canonical URL is emitted
- **Production (`NEXT_PUBLIC_ALLOW_INDEXING=true` + valid `NEXT_PUBLIC_SITE_URL`):**
  - `<meta name="robots" content="index, follow" />` on public pages (`noindex, nofollow` stays enforced on invalid slugs & 404 pages)
  - `/robots.txt` allows crawling public routes, disallows `/hackathon/register` and `/speaker-session/register`, and advertises `<siteUrl>/sitemap.xml`
  - `/sitemap.xml` lists `/`, `/hackathon`, `/speaker-session`, `/job-fair`, and all configured `/speaker-session/[slug]` entries (static, no dynamic `new Date()` to remain Cache-Components-compatible)

---

## 3. Public Asset & Route Notes

- All active runtime media files live under `public/assets/` and `public/gdg-mitwpu/`.
- Self-hosted font `public/fonts/google-sans-variable.woff2` (36 KB) loads via `@font-face` in `app/globals.css` with `font-display: swap`.
- All 29 prerendered static outputs include `/`, `/hackathon`, `/hackathon/register`, `/speaker-session`, `/speaker-session/register`, 16 `/speaker-session/[slug]` detail routes, `/job-fair`, `/_not-found`, `/manifest.webmanifest`, `/robots.txt`, and `/sitemap.xml`.
- If remote image URLs are introduced later (e.g., CDN-hosted speaker headshots or logos), add their hostnames to `images.remotePatterns` in `next.config.ts`.
- If Vercel Image Optimization quota matters, keep source photography under the compression targets documented in [ASSETS.md](./ASSETS.md) (`< 180–220 KB` WebP/AVIF).

---

## 4. Mandatory Pre-Launch Replacement Checklist

Do **not** launch publicly until all items below are replaced with confirmed official content and `dataStatus` / `isPlaceholder` / `isProvisional` / `isTemporary*` flags are updated:

1. **Core Event Info, Venue, Contact & Socials** → [`config/site.ts`](./config/site.ts) (`SITE_CONFIG.event`, `contact`, `socials`, `dataStatus: "confirmed"`, `showProvisionalNotice: false`).
2. **Homepage Hero, Cards, Stats & Backdrops** → [`config/home.ts`](./config/home.ts) (replace `/gdg-mitwpu/` photos, `bg.jpeg`, and update `HOME_CONFIG.stats` with confirmed figures).
3. **Devolution '26 Recap Video & Gallery** → [`config/gallery.ts`](./config/gallery.ts) (replace `/assets/video1.mp4` and `/gdg-mitwpu/` photos; flip `isTemporary*` to `false`).
4. **Two-Day Schedule** → [`config/schedule.ts`](./config/schedule.ts) (confirm timings, rooms, hosts; flip `isProvisional: false`).
5. **Sponsors** → [`config/sponsors.ts`](./config/sponsors.ts) (set `showSampleSlots: false` until confirmed logos exist under `public/assets/sponsors/`).
6. **Hackathon** → [`config/hackathon.ts`](./config/hackathon.ts) (replace theme/tracks/problem briefs/prizes/rules/timeline/judging/FAQs/media and PDF links; confirm PRN/department toggle flags `collectPrn`/`collectDepartment`).
7. **Speakers & Sessions** → [`config/speaker-session.ts`](./config/speaker-session.ts) (replace all 8 fictional speaker profiles, portraits under `public/assets/speakers/`, 8 sample sessions, and stage photography).
8. **Job Fair** → [`config/job-fair.ts`](./config/job-fair.ts) (replace all 10 fictional company entries, logos under `public/assets/companies/`, booth floor coordinates, Google Maps link, and hero/intro photography).
9. **OpenGraph Share Banner** → Add `1200×630` banner under `public/assets/branding/` and wire into `app/layout.tsx` `openGraph.images` / `twitter.images`.
10. **Registration Backend (Future Scope)** → Both `/hackathon/register` (`DEMO-HK-*`) and `/speaker-session/register` (`DEMO-SS-*`) are currently client-side in-memory demo flows with zero persistence or external submission.
11. **Optional Cleanup After Approval** → Remove unreferenced legacy files (`public/assets/image1.png`–`image5.png`), `public/gdg-mitwpu/` archive once replaced, and compatibility files (`HackathonFooter.tsx`, `RegistrationForm.tsx`, `StatusBadge.tsx`, unused `SITE_CONFIG.sponsors`).

---

## 5. Pre-Deployment Verification Commands

```bash
bun install
bunx tsc --noEmit
bun run lint
bun run build
bun run start
```

Before flipping `NEXT_PUBLIC_ALLOW_INDEXING=true` in production:
- Verify `/robots.txt` and `/sitemap.xml` on the target domain.
- Verify no fictional speakers, fictional companies, or `example` emails remain.
- Re-run manual checks in Firefox and Safari/WebKit plus Lighthouse and `axe-core`.
