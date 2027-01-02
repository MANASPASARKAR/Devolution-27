# Asset Replacement Guide — Devolution '27

This document explains where to place official branding files, event photographs, recap videos, speaker portraits, and partner logos, and exactly which `config/` file and property controls each asset.

**Rule:** Never edit presentation or animation components just to swap an image, logo, link, date, or video. Update files under `public/assets/` and `config/` only.

---

## 1. Directory Map

Preserve the existing root logo/icon files in `public/assets/` so active references never break. Place new media inside the structured subdirectories below as later phases roll out:

```text
public/assets/
├── gdg-logo.png                # Existing (599×346 PNG) — Full GDG <> mark
├── gdg-logo-left.png           # Existing (294×346 PNG) — Left bracket (Preloader, Navbar, Footer)
├── gdg-logo-right.png          # Existing (294×346 PNG) — Right bracket (Preloader, Navbar, Footer)
├── icon-192.png                # Existing (192×192 PNG) — App icon / manifest
├── icon-512.png                # Existing (512×512 PNG) — App icon / manifest
├── image1.png                  # Unused DUMMY (1170×780 PNG, 1.5 MB) — Retained on disk; no longer referenced
├── image2.png                  # Unused DUMMY (1974×2960 PNG, 4.0 MB) — Retained on disk; no longer referenced
├── image3.png                  # Unused DUMMY (2070×1380 PNG, 1.9 MB) — Retained on disk; no longer referenced
├── image4.png                  # Unused DUMMY (1074×806 PNG, 1.1 MB) — Retained on disk; no longer referenced
├── image5.png                  # Unused DUMMY (1170×780 PNG, 1.1 MB) — Retained on disk; no longer referenced
├── video1.mp4                  # TEMP preview clip (1280×720 H.264/AAC, 26.7s, 6.0 MB) — Not verified '26 film
├── branding/                   # Planned — Devolution '27 wordmark / OpenGraph banner
├── home/                       # Planned — Optional hero backdrop & floating-card photography
├── gallery/
│   └── devolution-26/          # Planned — Real Devolution '26 archive photographs
├── videos/                     # Planned — Devolution '26 recap video + 16:9 poster frame
├── hackathon/                  # Planned — Optional track artwork / banners
├── speakers/                   # Planned — Speaker portraits (4:5 aspect ratio)
├── companies/                  # Planned — Official Job Fair company logos (SVG/PNG)
└── sponsors/                   # Planned — Official sponsor logos (SVG/PNG, dark-bg safe)

public/gdg-mitwpu/              # Temporary GDG MIT-WPU media archive (read-only; leave untouched)
├── public/assets/              # Campus photos (g1.jpg, g2.jpeg), gallery/ (DSC*.JPG, DSCN*.JPG, IMG_7862.JPG)
└── public/events/              # Event folders (devolution/, embark/, other-events/, shubharambh/)
```

> Do not commit fabricated event photographs, stock speaker headshots disguised as real speakers, or unconfirmed sponsor logos.

---

## 2. Asset-to-Config Mapping (Current Temporary Media Integration)

> All photographs from `public/gdg-mitwpu/` and `/assets/video1.mp4` are **temporary preview assets**. They are NOT verified official footage or final archive selections from Devolution '26. Replace them before public launch without modifying presentation components.

| Asset Slot | File Path | Config File & Property | Status |
| --- | --- | --- | --- |
| GDG left/right brackets | `/assets/gdg-logo-left.png`, `/assets/gdg-logo-right.png` | `config/site.ts` → `SITE_CONFIG.assets.gdgLogoLeft`, `gdgLogoRight` | **Present** |
| Full GDG logo | `/assets/gdg-logo.png` | `config/site.ts` → `SITE_CONFIG.assets.gdgLogoFull` | **Present** |
| Web/PWA icons | `/assets/icon-192.png`, `/assets/icon-512.png` | `config/site.ts` → `SITE_CONFIG.assets.icon192`, `icon512` (used by `app/layout.tsx` & `app/manifest.ts`) | **Present** |
| Hero background image (optional) | `/assets/home/hero-bg.webp` | `config/home.ts` → `HOME_CONFIG.hero.backgroundImageUrl` | **Optional / Empty** |
| Floating card `[01]` Opening Keynote | `/gdg-mitwpu/public/events/devolution/photo-3.jpg` (1024×682) | `config/home.ts` → `HOME_CONFIG.cards[0].imageUrl` | **Temp preview photo** |
| Floating card `[03]` Guest Speaker | `/gdg-mitwpu/public/assets/gallery/DSC08773.JPG` (1600×1067) | `config/home.ts` → `HOME_CONFIG.cards[2].imageUrl` | **Temp preview photo** |
| Floating card `[04]` MIT-WPU Campus | `/gdg-mitwpu/public/assets/g1.jpg` (720×1280 portrait) | `config/home.ts` → `HOME_CONFIG.cards[3].imageUrl` | **Temp preview photo** |
| Floating card `[05]` Live Hackathon | `/gdg-mitwpu/public/events/embark/photo-3.jpg` (1280×853) | `config/home.ts` → `HOME_CONFIG.cards[4].imageUrl` | **Temp preview photo** |
| Floating card `[11]` Workshops | `/gdg-mitwpu/public/events/other-events/photo-1.jpg` (1024×770) | `config/home.ts` → `HOME_CONFIG.cards[10].imageUrl` | **Temp preview photo** |
| Floating cards `[02]`, `[06]`–`[10]` | Custom wireframe SVGs (`type: "graphic"`) | `config/home.ts` → `HOME_CONFIG.cards[i].icon` | **SVG artwork retained** |
| Event Experience — Hackathon backdrop | `/gdg-mitwpu/public/assets/gallery/DSC07386.JPG` (1600×1067) | `config/home.ts` → `HOME_CONFIG.experiencesSection.items[0].backgroundImageUrl` | **Temp preview (blueprint SVG preserved)** |
| Event Experience — Hackathon feature visual | `/assets/home/hackathon-preview.webp` | `config/home.ts` → `HOME_CONFIG.experiencesSection.items[0].imageUrl` | **Fallback SVG (`hackathon-blueprint`) retained** |
| Event Experience — Speakers feature visual | `/gdg-mitwpu/public/events/embark/photo-1.jpg` (1024×553) | `config/home.ts` → `HOME_CONFIG.experiencesSection.items[1].imageUrl` | **Temp preview (`speakers-acoustic` SVG fallback retained)** |
| Event Experience — Speaker portrait previews (3 slots) | `/assets/speakers/<slug>.webp` | `config/home.ts` → `HOME_CONFIG.experiencesSection.items[1].speakerPortraits[i]` | **Honest SVG fallback busts (all 3 TBA)** |
| Event Experience — Job Fair backdrop | `/gdg-mitwpu/public/events/devolution/photo-2.jpg` (1024×682) | `config/home.ts` → `HOME_CONFIG.experiencesSection.items[2].backgroundImageUrl` | **Temp preview (network SVG + 3×2 lattice preserved)** |
| Event Experience — Job Fair company logo slots (6 slots) | `/assets/companies/<company>.svg` | `config/home.ts` → `HOME_CONFIG.experiencesSection.items[2].companyLogos[i]` | **Fallback `PARTNER TBA` active** |
| Recap video poster | `/gdg-mitwpu/public/events/embark/photo-2.jpg` (1024×682) | `config/gallery.ts` → `GALLERY_CONFIG.recap.posterUrl`, `isTemporaryPoster` | **Temp preview poster** |
| Recap video (local lazy-loaded) | `/assets/video1.mp4` (1280×720 H.264/AAC, 26.7s, 6.0 MB) | `config/gallery.ts` → `GALLERY_CONFIG.recap.sourceType`, `localVideoPath`, `isTemporaryVideo` | **Temp playable video (not verified '26 film)** |
| Gallery plate `01` (Community) | `/gdg-mitwpu/public/assets/gallery/DSC08770.JPG` (1600×1067) | `config/gallery.ts` → `GALLERY_CONFIG.items[0]` | **Temp preview asset** |
| Gallery plate `02` (Campus portrait) | `/gdg-mitwpu/public/assets/g2.jpeg` (960×1280) | `config/gallery.ts` → `GALLERY_CONFIG.items[1]` | **Temp preview asset** |
| Gallery plate `03` (Hackathon) | `/gdg-mitwpu/public/assets/gallery/DSC08134.JPG` (1600×1067) | `config/gallery.ts` → `GALLERY_CONFIG.items[2]` | **Temp preview asset** |
| Gallery plate `04` (Networking) | `/gdg-mitwpu/public/assets/gallery/IMG_7862.JPG` (1600×1067) | `config/gallery.ts` → `GALLERY_CONFIG.items[3]` | **Temp preview asset** |
| Gallery plate `05` (Archive) | `/gdg-mitwpu/public/assets/gallery/DSCN3399.JPG` (1600×1200) | `config/gallery.ts` → `GALLERY_CONFIG.items[4]` | **Temp preview asset** |
| Gallery plate `06` (Workshops) | `/gdg-mitwpu/public/assets/gallery/DSC07213.JPG` (1600×1067) | `config/gallery.ts` → `GALLERY_CONFIG.items[5]` | **Temp preview asset** |
| Gallery plate `07` (Community) | `/gdg-mitwpu/public/assets/gallery/DSCN3363.JPG` (1600×1200) | `config/gallery.ts` → `GALLERY_CONFIG.items[6]` | **Temp preview asset** |
| Gallery plate `08` (Demos) | `/gdg-mitwpu/public/events/devolution/photo-4.jpg` (1024×682) | `config/gallery.ts` → `GALLERY_CONFIG.items[7]` | **Temp preview asset** |
| Gallery plate `09` (Details portrait) | `/gdg-mitwpu/public/events/other-events/photo-2.jpg` (770×1024) | `config/gallery.ts` → `GALLERY_CONFIG.items[8]` | **Temp preview asset** |
| Unused legacy dummy images | `/assets/image1.png`–`/assets/image5.png` | None (replaced in configs; retained on disk pending approval) | **Unreferenced** |
| OpenGraph share banner | `/assets/branding/og-devolution-27.jpg` | Planned in `config/site.ts` → `SITE_CONFIG.seo` & `app/layout.tsx` | **Missing** |
| Speaker portraits (full directory) | `/assets/speakers/<slug>.webp` | Planned in `config/speaker-session.ts` (Phase 9) | **Missing** |
| Job Fair company logos (full directory) | Neutral monogram fallback tiles (`CompanyDirectory.tsx`) | `config/job-fair.ts` → `JOB_FAIR_CONFIG.companies[].logoUrl` (10 slots under `/assets/companies/<id>.svg`) | **Fallback monograms active (`isProvisional: true`)** |
| Job Fair hero pavilion photo | `/gdg-mitwpu/public/assets/gallery/IMG_7862.JPG` (1600×1067) | `config/job-fair.ts` → `JOB_FAIR_CONFIG.media.heroPavilionPhoto` | **Temp preview photo** |
| Job Fair intro networking photo | `/gdg-mitwpu/public/events/devolution/photo-2.jpg` (1024×682) | `config/job-fair.ts` → `JOB_FAIR_CONFIG.media.introNetworkingPhoto` | **Temp preview photo** |
| Job Fair final CTA backdrop | `/gdg-mitwpu/public/assets/bg.jpeg` (2752×1536 dark geometric texture) | `config/job-fair.ts` → `JOB_FAIR_CONFIG.media.ctaBackdrop` | **Temp monochrome backdrop** |
| Job Fair venue / booth schematic | Illustrative SVG floor plan (`VenueBoothDirectory.tsx`) | `config/job-fair.ts` → `JOB_FAIR_CONFIG.booths[]` & `venueSection` | **Illustrative SVG active (provisional)** |
| Final CTA backdrop (optional) | `/gdg-mitwpu/public/assets/bg.jpeg` (2752×1536 dark geometric texture) | `config/home.ts` → `HOME_CONFIG.finalCta.backgroundImageUrl`, `isTemporaryBackdrop` | **Temp monochrome backdrop** |
| Sponsor logos (tiered grid) | `/assets/sponsors/<sponsor>.svg` | `config/sponsors.ts` → `SPONSORS_CONFIG.items[]` (`showSection`, `showSampleSlots`) | **Neutral temporary sample slots active** |
| Hackathon Hero photo | `/gdg-mitwpu/public/assets/gallery/DSC07386.JPG` (1600×1067) | `config/hackathon.ts` → `hackathonConfig.media.heroPhoto` | **Temp preview photo** |
| Hackathon Intro primary photo | `/gdg-mitwpu/public/events/embark/photo-3.jpg` (1280×853) | `config/hackathon.ts` → `hackathonConfig.media.introPrimaryPhoto` | **Temp preview photo** |
| Hackathon Intro secondary photo | `/gdg-mitwpu/public/events/devolution/photo-1.jpg` | `config/hackathon.ts` → `hackathonConfig.media.introSecondaryPhoto` | **Temp preview photo** |
| Hackathon Final CTA backdrop | `/gdg-mitwpu/public/assets/bg.jpeg` (2752×1536 dark geometric texture) | `config/hackathon.ts` → `hackathonConfig.media.ctaBackdrop` | **Temp monochrome backdrop** |
| Hackathon Track — AI & ML inset | `/gdg-mitwpu/public/events/other-events/photo-3.jpg` | `config/hackathon.ts` → `hackathonConfig.tracks[0].imageUrl` | **Temp preview photo (`TrackArtwork` SVG paired)** |
| Hackathon Track — Open Innovation inset | `/gdg-mitwpu/public/assets/gallery/DSC08262.JPG` | `config/hackathon.ts` → `hackathonConfig.tracks[3].imageUrl` | **Temp preview photo (`TrackArtwork` SVG paired)** |
| Hackathon Track — Cloud & Cybersecurity | Custom inline SVG schematics (`TrackArtwork.tsx`) | `config/hackathon.ts` → `hackathonConfig.tracks[1..2].artworkKey` (optional `imageUrl`) | **SVG artwork active** |
| Hackathon Registration side photo | `/gdg-mitwpu/public/assets/gallery/DSC07386.JPG` (reused; subtle `18%` opacity behind live squad nodes) | `config/hackathon.ts` → `hackathonConfig.registration.media.sidePhoto` | **Temp preview photo** |
| Speakers & Sessions hero stage photo | `/gdg-mitwpu/public/events/embark/photo-1.jpg` (1024×553 panel stage) | `config/speaker-session.ts` → `SPEAKER_SESSION_CONFIG.media.heroStagePhoto` | **Temp preview photo** |
| Speakers & Sessions intro photos | `/gdg-mitwpu/public/assets/gallery/DSC08770.JPG`, `/gdg-mitwpu/public/events/devolution/photo-3.jpg` | `config/speaker-session.ts` → `SPEAKER_SESSION_CONFIG.media.{introAuditoriumPhoto,introSpeakerBannerPhoto}` | **Temp archive photos (not assigned to speakers)** |
| Speakers & Sessions CTA backdrop | `/gdg-mitwpu/public/assets/bg.jpeg` | `config/speaker-session.ts` → `SPEAKER_SESSION_CONFIG.media.ctaBackdrop` | **Temp monochrome backdrop** |
| Fictional speaker portraits (8 slots) | Acoustic-ring SVG placeholder frames (`SpeakerPortrait.tsx`) | `config/speaker-session.ts` → `SPEAKER_SESSION_CONFIG.speakers[].portraitUrl` | **Honest SVG placeholders (`isPortraitPlaceholder: true`)** |
| Session registration pass preview photo | `/gdg-mitwpu/public/events/embark/photo-1.jpg` (reused; subtle `16%` opacity) | `config/speaker-session.ts` → `SPEAKER_SESSION_CONFIG.registration.media.sidePhoto` | **Temp preview photo** |

---

## 3. How to Replace Current Assets & Copy

### 3.1 Dates, Venue, Contact Info & Social Links
Edit [`config/site.ts`](./config/site.ts):

```ts
export const SITE_CONFIG: SiteConfig = {
  dataStatus: "confirmed", // Change from "provisional" once all details are approved
  showProvisionalNotice: false,
  event: {
    datesLabel: "March 13–14, 2027",
    day1Date: "Saturday, March 13, 2027",
    day2Date: "Sunday, March 14, 2027",
    timeRange: "09:00 AM – 06:30 PM IST",
    venueShort: "MIT-WPU Campus, Pune",
    venueFull: "Official auditorium & halls, Kothrud, Pune",
    city: "Pune, Maharashtra",
    isProvisional: false,
  },
  contact: {
    email: "official-email@domain.edu",
    phone: "+91 XXXXX XXXXX",
    officeNote: "Campus room / desk details",
    isPlaceholder: false,
  },
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/company/your-official-handle",
      handle: "GDG on Campus MIT-WPU",
      platform: "linkedin",
      isPlaceholder: false,
    },
  ],
};
```

### 3.2 Floating Stream Card Photos (Hero)
Each of the 11 cards in [`config/home.ts`](./config/home.ts) defaults to `type: "graphic"` (monochrome wireframe artwork inside the `#181818` cavity). To replace any card with a real photo:

1. Save a `4:5` WebP image to `public/assets/home/card-opening-keynote.webp`.
2. Update the matching card entry in `HOME_CONFIG.cards`:

```ts
{
  id: "opening-keynote",
  indexLabel: "[01]",
  category: "Keynote",
  title: "Opening Keynote",
  accent: "blue",
  type: "image",
  imageUrl: "/assets/home/card-opening-keynote.webp",
  imageAlt: "Opening keynote stage during Devolution at MIT-WPU",
  icon: "keynote",
  // keep desktop / mobile placement unchanged
}
```

If `imageUrl` fails to load or is left empty, the card automatically falls back to its monochrome SVG icon.

### 3.3 Optional Hero Background Photo
Save a dark, low-contrast wide image to `public/assets/home/hero-bg.webp`, then set `HOME_CONFIG.hero.backgroundImageUrl` in [`config/home.ts`](./config/home.ts):

```ts
hero: {
  // ...
  backgroundImageUrl: "/assets/home/hero-bg.webp",
  backgroundImageAlt: "MIT-WPU auditorium prepared for Devolution '27",
}
```

### 3.4 Official Sponsors
Homepage sponsors and partner tiers are now centralized in [`config/sponsors.ts`](./config/sponsors.ts) (`SPONSORS_CONFIG`). Neutral sample placeholder slots are shown during frontend review (`showSampleSlots: true`) with an explicit notice stating no real companies are confirmed. When sponsors confirm:

1. Place transparent dark-background-safe SVG/PNG logos under `public/assets/sponsors/`.
2. Update `SPONSORS_CONFIG.items[]` with official names, `logoUrl`, `logoAlt`, `websiteUrl`, and `isPlaceholder: false` (and set `showSampleSlots: false` before public launch).
3. Update `SPONSORS_CONFIG.sideNote` and remove or revise `sampleNotice` once confirmed partners are live.

### 3.5 Official Logos (GDG & Devolution)
To replace the GDG brackets or full mark, overwrite the PNGs at the same paths (`/assets/gdg-logo-left.png`, `/assets/gdg-logo-right.png`, `/assets/gdg-logo.png`) keeping their transparent backgrounds and matching aspect ratios (`294×346` for brackets, `599×346` for full mark).

### 3.6 Interactive Event Experiences (Phase 4 — Hackathon, Speakers & Sessions, Job Fair)

All three homepage event showcases read from `HOME_CONFIG.experiencesSection.items` in [`config/home.ts`](./config/home.ts). When any image or logo property is empty (or fails to load), the component automatically renders intentional monochrome SVG / architectural fallback artwork.

#### A. Hackathon (`items[0]`)
- **Feature photograph:** Save a landscape image (`16:9` or `16:10`, recommended `1280×760` px WebP, `< 180 KB`) to `public/assets/home/hackathon-preview.webp`. Set `imageUrl: "/assets/home/hackathon-preview.webp"` and update `imageAlt`.
- **Optional panel background:** Save a dark subtle wide image (`16:9`, `1600×900` px WebP, `< 180 KB`) to `public/assets/home/hackathon-bg.webp` and set `backgroundImageUrl`. Rendered at `14%` opacity behind panel content.
- **Metadata & route:** Edit `title`, `description`, `dateLabel`, `timingLabel`, `venueLabel`, `metadata[]`, `accent` (`"red" | "blue" | "yellow" | "green"`), `ctaLabel`, and `href` (default `SITE_CONFIG.routes.hackathon`).

#### B. Speakers & Sessions (`items[1]`)
- **Feature photograph:** Save a `16:9` image (`1280×720` px WebP, `< 160 KB`) to `public/assets/home/speakers-preview.webp` and set `imageUrl` / `imageAlt`.
- **Optional panel background:** Save to `public/assets/home/speakers-bg.webp` and set `backgroundImageUrl`.
- **Speaker portrait slots (`speakerPortraits[]`, up to 3 preview cards):**
  1. Save `4:5` portraits (`800×1000` px WebP, `< 120 KB`) under `public/assets/speakers/<slug>.webp`.
  2. Update each entry in `items[1].speakerPortraits`:
     ```ts
     {
       id: "speaker-slot-1",
       name: "Confirmed Speaker Name",
       role: "Role, Company",
       imageUrl: "/assets/speakers/confirmed-speaker.webp",
       imageAlt: "Portrait of Confirmed Speaker Name",
       isPlaceholder: false,
     }
     ```
- **Enabling direct navigation later:** When `/speaker-session` is implemented in a future phase, change `status: "coming-soon"` to `status: "ready"`.

#### C. Job Fair (`items[2]`)
- **Feature photograph (replaces networking schematic):** Save a wide banner (`11:4`, recommended `1100×400` px WebP, `< 120 KB`) to `public/assets/home/job-fair-preview.webp` and set `imageUrl` / `imageAlt`.
- **Optional panel background:** Save to `public/assets/home/job-fair-bg.webp` and set `backgroundImageUrl`.
- **Company logo slots (`companyLogos[]`, up to 6 tiles in the 3×2 lattice):**
  1. Save transparent, dark-background-safe SVG (preferred) or PNG logos (`~240×96` px @2x, `< 40 KB`) under `public/assets/companies/<company>.svg`.
  2. Update each entry in `items[2].companyLogos`:
     ```ts
     {
       id: "company-1",
       name: "Partner Company Name",
       logoUrl: "/assets/companies/partner-company.svg",
       logoAlt: "Partner Company Name logo",
       isPlaceholder: false,
     }
     ```
- **Enabling direct navigation later:** When `/job-fair` is implemented, change `status: "coming-soon"` to `status: "ready"`.

### 3.7 Previous Edition Recap Video & Interactive Gallery (Phase 5)

All recap video and gallery settings live in [`config/gallery.ts`](./config/gallery.ts). No presentation component edits are required to swap photos, captions, or video sources.

#### A. Replacing Gallery Photographs (`GALLERY_CONFIG.items[]`)
1. Save official Devolution '26 photographs (WebP/AVIF recommended) under `public/assets/gallery/devolution-26/`.
2. Update each item in `GALLERY_CONFIG.items`:
   ```ts
   {
     id: "plate-01-auditorium",
     indexLabel: "01",
     src: "/assets/gallery/devolution-26/keynote-hall.webp",
     alt: "Keynote hall packed during Devolution '26 at MIT-WPU",
     caption: "Opening keynote at MIT-WPU Auditorium",
     detail: "Devolution '26 · Main Auditorium",
     category: "Keynotes",
     year: "2026",
     width: 1600,
     height: 1066,
     orientation: "landscape",
     isTemporaryAsset: false,
     parallaxOffset: 16,
     featured: true,
   }
   ```
3. Update `GALLERY_CONFIG.gallerySection.sideNote` and `editorialNoteBody` once all temporary images are replaced.

#### B. Enabling the Recap Video (`GALLERY_CONFIG.recap`)
- **Option 1 — Local MP4 (recommended `< 20 MB`):**
  1. Place compressed H.264 `.mp4` (and optional `.webm`) under `public/assets/videos/`.
  2. Set:
     ```ts
     sourceType: "local",
     localVideoPath: "/assets/videos/devolution-26-recap.mp4",
     localWebmPath: "/assets/videos/devolution-26-recap.webm",
     posterUrl: "/assets/videos/devolution-26-poster.webp",
     isTemporaryPoster: false,
     isVideoPlaceholder: false,
     durationLabel: "02:18",
     ```
- **Option 2 — External YouTube / Vimeo (recommended `> 20 MB`):**
  ```ts
  sourceType: "external",
  externalVideoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
  posterUrl: "/assets/videos/devolution-26-poster.webp",
  isTemporaryPoster: false,
  isVideoPlaceholder: false,
  durationLabel: "02:18",
  ```
- **Fallback mode:** Keep `sourceType: "none"` (or leave paths empty) to display the styled fallback slate inside the modal. Videos never autoplay with sound.

### 3.8 Hackathon Page Media & Provisional Content (Phase 7)

All Hackathon page imagery, tracks, problem statements, prize amounts, rules, timeline milestones, judging weights, and FAQs are centralized in [`config/hackathon.ts`](./config/hackathon.ts) (`hackathonConfig`).

- **Hero & Intro photography:** Place final high-resolution photos under `public/assets/hackathon/` (e.g. `hero.webp`, `intro-primary.webp`, `intro-secondary.webp`, `cta-bg.webp`) and update `hackathonConfig.media.{heroPhoto,introPrimaryPhoto,introSecondaryPhoto,ctaBackdrop}` (`src`, `alt`, `caption`, `objectPosition`, `isTemporaryAsset: false`).
- **Track artwork & inset photos:** Each entry in `hackathonConfig.tracks[]` pairs a bespoke SVG schematic (`artworkKey`) with an optional `imageUrl`. Place `4:3` WebP thumbnails (`~800×600` px) under `public/assets/hackathon/`, set `imageUrl` and `imageAlt`, and set `isTemporaryImage: false`. Leaving `imageUrl` omitted displays the SVG schematic cleanly at full width.
- **Problem statement PDFs:** Once official problem briefs are published, store them under `public/assets/hackathon/briefs/` (or host externally) and set `documentUrl` and `documentLabel` on each entry in `hackathonConfig.problems[]`.
- **Dates, venue & contact sync:** Core event dates, venue labels, and email inherit automatically from `SITE_CONFIG` in [`config/site.ts`](./config/site.ts) so `/` and `/hackathon` remain consistent.
- **Registration preview side photo:** Replace `hackathonConfig.registration.media.sidePhoto` in [`config/hackathon.ts`](./config/hackathon.ts) with an official build-floor image under `public/assets/hackathon/` (or leave `src: ""` to show the clean dot-matrix blueprint and live squad-slot schematic with zero image payload).

### 3.9 Speakers & Sessions Media & Portraits (Phase 9)

All speaker profiles, session listings, stage photography, and social links are centralized in [`config/speaker-session.ts`](./config/speaker-session.ts) (`SPEAKER_SESSION_CONFIG`).

- **Speaker portraits (`4:5` aspect ratio, `800×1000` px WebP recommended, `< 120 KB`):** Place confirmed headshots inside `public/assets/speakers/<slug>.webp`, update `portraitUrl`, `portraitAlt`, `portraitObjectPosition`, and set `isPortraitPlaceholder: false` and `isProvisional: false`. Real GDG member photos are intentionally never assigned to fictional sample profiles.
- **Stage & environment photos:** Place final auditorium/panel photos under `public/assets/speaker-session/` (or `public/assets/home/`) and update `SPEAKER_SESSION_CONFIG.media.{heroStagePhoto,introAuditoriumPhoto,introSpeakerBannerPhoto,ctaBackdrop}` with `isTemporaryAsset: false`.
- **Schedule sync:** Dates derive directly from `config/schedule.ts` (`SCHEDULE_CONFIG`) and `config/site.ts` (`SITE_CONFIG`).
- **Session registration pass preview photo:** Replace `SPEAKER_SESSION_CONFIG.registration.media.sidePhoto` in [`config/speaker-session.ts`](./config/speaker-session.ts) with an official stage image (or set `src: ""` for a pure dot-matrix + acoustic arc preview frame).

### 3.10 Job Fair Media, Company Logos & Booth Layout (Phase 11)

All Job Fair imagery, fictional company profiles, booth coordinates, schedule blocks, preparation guidance, and FAQs are centralized in [`config/job-fair.ts`](./config/job-fair.ts) (`JOB_FAIR_CONFIG`).

- **Hero & intro photography:** Place final high-resolution career-pavilion photographs under `public/assets/job-fair/` (e.g., `hero-pavilion.webp`, `intro-networking.webp`, `cta-bg.webp`) and update `JOB_FAIR_CONFIG.media.{heroPavilionPhoto,introNetworkingPhoto,ctaBackdrop}` (`src`, `alt`, `caption`, `objectPosition`, and `isTemporaryAsset: false`).
- **Official company logos (10 directory slots):** Place dark-background-safe transparent SVG (preferred) or PNG logos (`~240×96` px @2x, `< 40 KB`) under `public/assets/companies/<company-id>.svg`. In `JOB_FAIR_CONFIG.companies[]`, populate `logoUrl`, `logoAlt`, `websiteUrl`, official description, booth assignment, and set `isProvisional: false`. While `logoUrl` is empty, neutral monogram tiles render automatically.
- **Venue map & booth schematic:** Update `JOB_FAIR_CONFIG.booths[]` (`x`, `y`, `width`, `height`, `companyId`, `zone`, `label`) and `JOB_FAIR_CONFIG.venueSection` (`mapHref`, `instructions`, `notice`) once official MIT-WPU Academic Complex floor plans are confirmed.
- **Schedule sync:** Day 2 date derives from `SCHEDULE_CONFIG` (`config/schedule.ts`) and `SITE_CONFIG` (`config/site.ts`) so `/`, `/speaker-session`, and `/job-fair` remain consistent.

#### C. Replacing Temporary Preview Assets Globally
Search the repo for `/gdg-mitwpu/` and `video1.mp4` to quickly audit every active temporary preview asset reference (`config/home.ts`, `config/gallery.ts`, `config/hackathon.ts`, `config/speaker-session.ts`, and `config/job-fair.ts`). Also check `isTemporaryAsset: true`, `isTemporaryImage: true`, `isTemporaryPoster: true`, and `isTemporaryVideo: true`. Once official assets are placed under `public/assets/home/`, `public/assets/hackathon/`, `public/assets/speaker-session/`, `public/assets/job-fair/`, `public/assets/companies/`, `public/assets/gallery/devolution-26/`, and `public/assets/videos/`:

1. Replace the paths and `alt`/`caption`/`detail` strings in the matching `config/*.ts` file.
2. Flip `isTemporaryAsset`, `isTemporaryImage`, `isTemporaryPoster`, and `isTemporaryVideo` to `false` (and update `recapSection` copy and `posterAttribution`).
3. Only after approval and confirmation that no references remain, remove `public/assets/image1.png`–`image5.png`, `public/assets/video1.mp4`, or `public/gdg-mitwpu/`.

---

## 4. Recommended Specs & Compression Targets

| Asset Type | Aspect Ratio | Recommended Dimensions | Format | Target File Size |
| --- | --- | --- | --- | --- |
| Floating stream card photos | `4:5` | `600×750` px | WebP / AVIF | `< 90 KB` |
| Event Experience — Hackathon preview | `16:10` | `1280×760` px | WebP / AVIF | `< 180 KB` |
| Event Experience — Speakers preview | `16:9` | `1280×720` px | WebP / AVIF | `< 160 KB` |
| Event Experience — Job Fair preview banner | `11:4` | `1100×400` px | WebP / AVIF | `< 120 KB` |
| Event Experience — Panel backdrops (optional) | `16:9` | `1600×900` px | WebP / AVIF | `< 180 KB` |
| Hero background (optional) | `16:9` | `1920×1080` px | WebP / AVIF | `< 220 KB` |
| OpenGraph share banner | `1.91:1` | `1200×630` px | JPG / PNG | `< 250 KB` |
| Devolution '26 gallery (landscape) | `3:2` or `16:10` | `1600×1066` px | WebP / AVIF | `< 220 KB` |
| Devolution '26 gallery (portrait) | `4:5` | `1200×1500` px | WebP / AVIF | `< 180 KB` |
| Recap video poster | `16:9` | `1280×720` or `1920×1080` px | WebP / JPG | `< 180 KB` |
| Recap video (local) | `16:9` | `1280×720` or `1920×1080` px | MP4 (H.264) | `< 15–20 MB` (use YouTube/Vimeo if larger) |
| Speaker portraits | `4:5` | `800×1000` px | WebP / AVIF | `< 120 KB` |
| Company / sponsor logos | Intrinsic | Height `~64–96` px @2x | SVG (preferred) or transparent PNG | `< 40 KB` |

If loading remote images from external hosts via Next.js `<Image>`, register those hostnames in `next.config.ts` under `images.remotePatterns`.

---

## 5. Missing Official Assets Checklist

- [ ] Confirmed Day 1 & Day 2 dates, start/end times, and MIT-WPU venue halls
- [ ] Official contact email, phone number, and social media URLs
- [ ] Devolution '27 OpenGraph share image (`1200×630`)
- [ ] Optional hero background / floating-card real event photography
- [ ] Event Experience preview photography for Hackathon, Speakers & Sessions, and Job Fair (plus optional backdrops)
- [ ] Devolution '26 recap video (or YouTube/Vimeo URL) and `16:9` poster
- [ ] Verified Devolution '26 gallery photographs + captions + alt text
- [ ] Confirmed event statistics (`HOME_CONFIG.stats`)
- [ ] Speaker portraits (`4:5`), bios, and LinkedIn profile URLs
- [ ] Official Job Fair company logos and website URLs
- [ ] Official sponsor logos (dark-background safe) and tiers
- [ ] Official Hackathon hero, intro, and track photography (`public/assets/hackathon/`) plus downloadable problem statement briefs
- [ ] Confirmed Devolution '27 speaker identities, bios, `4:5` headshots (`public/assets/speakers/`), and verified session abstracts
- [ ] Official Job Fair hero/networking photography (`public/assets/job-fair/`), confirmed participating company profiles & dark-bg-safe logos (`public/assets/companies/`), and official Academic Complex booth floor plan / Google Maps link

---

## 6. Phase 12 Optimization & Media Notes

- **Next.js 16 Image Optimization (`next.config.ts`):** Configured `images.formats: ["image/avif", "image/webp"]` so modern browsers receive AVIF/WebP derivatives automatically without altering original source files.
- **Preloading Strategy (`priority` → `preload` / `loading="eager"`):** Migrated all deprecated Next.js 16 `priority` props to `preload` + `fetchPriority="high"` strictly on genuine above-the-fold LCP hero images (`HackathonHero`, `SpeakerSessionHero`, `JobFairHero`, and optional `ScrollStreamSection` backdrop). Shared Navbar/Preloader brackets use `loading="eager"`, and lightbox photos load eagerly only when opened.
- **`DSC07386.JPG` LCP Audit:** `DSC07386.JPG` (`1600×1067`, 173 KB source) is genuinely the above-the-fold hero LCP image on `/hackathon` (where it now uses `preload` + `fetchPriority="high"`). On `/` it is a below-the-fold `14%`-opacity panel backdrop inside `EventExperiencesSection`, and on `/hackathon/register` it is a subtle `18%`-opacity sidebar card photo, so it stays lazy-loaded there.
- **Large Original Files Retained (Not Deleted):**
  - `public/assets/image1.png`–`image5.png` (~9.7 MB total): Unreferenced legacy dummy images kept on disk pending explicit approval to remove.
  - `public/gdg-mitwpu/public/assets/bg.jpeg` (2.4 MB, `2752×1536`): Used as monochrome CTA backdrop across `/`, `/hackathon`, `/speaker-session`, and `/job-fair`; automatically resized/compressed via Next.js Image Optimizer. Replace with a lightweight `< 180 KB` WebP/AVIF banner before launch.
  - `public/assets/video1.mp4` (5.9 MB, `1280×720` H.264/AAC): Temporary recap clip lazy-mounted only after opening `RecapVideoModal` (`preload="metadata"`), adding `0 KB` to initial homepage transfer.
- **Preview SEO & Indexing (`env.example`, `app/robots.ts`, `app/sitemap.ts`):** Defaults to `noindex, nofollow` and `Disallow: /` while provisional/fictional event data is active. On official launch, set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin and `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- **Phase 13 Asset Verification:** Confirmed all **28 active runtime media paths** referenced across `config/*.ts` exist inside `public/` (`0` missing runtime assets). See [DEPLOYMENT.md](./DEPLOYMENT.md) and [FINAL_QA_REPORT.md](./FINAL_QA_REPORT.md) for the exact pre-launch replacement checklist and flag counts (`isTemporary*`, `isProvisional`, `isPlaceholder`).
