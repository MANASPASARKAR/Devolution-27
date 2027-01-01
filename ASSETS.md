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
├── branding/                   # Planned — Devolution '27 wordmark / OpenGraph banner
├── home/                       # Planned — Optional hero backdrop & floating-card photography
├── gallery/
│   └── devolution-26/          # Planned — Real Devolution '26 archive photographs
├── videos/                     # Planned — Devolution '26 recap video + 16:9 poster frame
├── hackathon/                  # Planned — Optional track artwork / banners
├── speakers/                   # Planned — Speaker portraits (4:5 aspect ratio)
├── companies/                  # Planned — Official Job Fair company logos (SVG/PNG)
└── sponsors/                   # Planned — Official sponsor logos (SVG/PNG, dark-bg safe)
```

> Do not commit fabricated event photographs, stock speaker headshots disguised as real speakers, or unconfirmed sponsor logos.

---

## 2. Asset-to-Config Mapping (Current Phase 3 State)

| Asset Slot | File Path | Config File & Property | Status |
| --- | --- | --- | --- |
| GDG left/right brackets | `/assets/gdg-logo-left.png`, `/assets/gdg-logo-right.png` | `config/site.ts` → `SITE_CONFIG.assets.gdgLogoLeft`, `gdgLogoRight` | **Present** |
| Full GDG logo | `/assets/gdg-logo.png` | `config/site.ts` → `SITE_CONFIG.assets.gdgLogoFull` | **Present** |
| Web/PWA icons | `/assets/icon-192.png`, `/assets/icon-512.png` | `config/site.ts` → `SITE_CONFIG.assets.icon192`, `icon512` (used by `app/layout.tsx` & `app/manifest.ts`) | **Present** |
| Hero background image (optional) | `/assets/home/hero-bg.webp` | `config/home.ts` → `HOME_CONFIG.hero.backgroundImageUrl` | **Optional / Empty** |
| Floating stream card images (11 slots) | `/assets/home/card-<id>.webp` | `config/home.ts` → `HOME_CONFIG.cards[i].type`, `imageUrl`, `imageAlt` | **Fallback SVG active** |
| OpenGraph share banner | `/assets/branding/og-devolution-27.jpg` | Planned in `config/site.ts` → `SITE_CONFIG.seo` & `app/layout.tsx` | **Missing** |
| Devolution '26 recap video | `/assets/videos/devolution-26-recap.mp4` (or external URL) | Planned in `config/home.ts` (Phase 5) | **Missing** |
| Devolution '26 recap poster | `/assets/videos/devolution-26-poster.webp` | Planned in `config/home.ts` (Phase 5) | **Missing** |
| Devolution '26 gallery photos | `/assets/gallery/devolution-26/*.webp` | Planned in `config/gallery.ts` (Phase 5) | **Missing** |
| Speaker portraits | `/assets/speakers/<slug>.webp` | Planned in `config/speaker-session.ts` (Phase 9) | **Missing** |
| Job Fair company logos | `/assets/companies/<company>.svg` | Planned in `config/job-fair.ts` (Phase 11) | **Missing** |
| Sponsor logos | `/assets/sponsors/<sponsor>.svg` | `config/site.ts` → `SITE_CONFIG.sponsors.items[]` (`showSampleSponsors`) | **Missing (hidden by default)** |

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
Sponsors are hidden by default (`showSampleSponsors: false` and `items: []`) to prevent accidental display of placeholder companies. When sponsors confirm:

1. Place transparent dark-background-safe SVG/PNG logos under `public/assets/sponsors/`.
2. Add confirmed entries inside `SITE_CONFIG.sponsors.items` in [`config/site.ts`](./config/site.ts) with `isPlaceholder: false`.

### 3.5 Official Logos (GDG & Devolution)
To replace the GDG brackets or full mark, overwrite the PNGs at the same paths (`/assets/gdg-logo-left.png`, `/assets/gdg-logo-right.png`, `/assets/gdg-logo.png`) keeping their transparent backgrounds and matching aspect ratios (`294×346` for brackets, `599×346` for full mark).

### 3.6 Upcoming Recap Video & External Video Hosting (Phase 5)
When the recap section is implemented in Phase 5, it will support:
- **Local video:** Place compressed H.264 `.mp4` (and optional `.webm`) in `public/assets/videos/` and set `sourceType: "local"`.
- **External video (recommended for >20 MB files):** Host on YouTube (unlisted/public) or Vimeo to save repository bandwidth and set `sourceType: "external"` with the embed/video URL.
- **Poster image:** Save a `16:9` `.webp` or `.jpg` frame under `public/assets/videos/devolution-26-poster.webp`.

---

## 4. Recommended Specs & Compression Targets

| Asset Type | Aspect Ratio | Recommended Dimensions | Format | Target File Size |
| --- | --- | --- | --- | --- |
| Floating stream card photos | `4:5` | `600×750` px | WebP / AVIF | `< 90 KB` |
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
- [ ] Devolution '26 recap video (or YouTube/Vimeo URL) and `16:9` poster
- [ ] Verified Devolution '26 gallery photographs + captions + alt text
- [ ] Confirmed event statistics (`HOME_CONFIG.stats`)
- [ ] Speaker portraits (`4:5`), bios, and LinkedIn profile URLs
- [ ] Official Job Fair company logos and website URLs
- [ ] Official sponsor logos (dark-background safe) and tiers
