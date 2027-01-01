import { SITE_CONFIG, type AccentColor } from "@/config/site";

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  index: string;
  value: string;
  label: string;
  note?: string;
  accent: AccentColor;
  /** Strictly animates via CountUp ONLY when confirmed === true. */
  confirmed: boolean;
  /** Marks realistic dummy targets so they are never shown as verified totals. */
  isEstimate?: boolean;
  /** Optional larger editorial emphasis for top-row lead metrics. */
  featured?: boolean;
}

export type StreamCardIcon =
  | "keynote"
  | "ai"
  | "speaker"
  | "venue"
  | "hackathon"
  | "cloud"
  | "job-fair"
  | "panel"
  | "open-source"
  | "community"
  | "workshops";

export interface DesktopClusterPlacement {
  anchor: "left" | "right";
  mdOffset: string;
  lgOffset: string;
  startY: number;
  speed: number;
  startRotate: number;
  endRotate: number;
  swayX: number;
  z: number;
}

export interface MobileStreamPlacement {
  left: string;
  startY: number;
  speed: number;
  startRotate: number;
  endRotate: number;
  swayX: number;
  z: number;
}

export interface StreamCardItem {
  id: string;
  indexLabel: string;
  category: string;
  title: string;
  accent: AccentColor;
  type: "graphic" | "image";
  /**
   * Optional replaceable image path (e.g., "/assets/home/card-hackathon.webp")
   * or external URL. When empty or unavailable, falls back cleanly to the icon artwork.
   */
  imageUrl?: string;
  imageAlt?: string;
  icon: StreamCardIcon;
  desktop: DesktopClusterPlacement;
  mobile: MobileStreamPlacement;
}

export interface AboutChapter {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  accent: AccentColor;
}

export type EventArtworkVariant =
  | "hackathon-blueprint"
  | "speakers-acoustic"
  | "jobfair-network";

export interface EventPortraitSlot {
  id: string;
  name: string;
  role?: string;
  /** Optional path under public/assets/speakers/<slug>.webp */
  imageUrl?: string;
  imageAlt?: string;
  isPlaceholder: boolean;
}

export interface EventCompanyLogoSlot {
  id: string;
  name: string;
  /** Optional dark-background-safe SVG/PNG under public/assets/companies/<slug>.svg */
  logoUrl?: string;
  logoAlt?: string;
  isPlaceholder: boolean;
}

export interface EventExperienceMetaItem {
  label: string;
  value: string;
}

export interface EventExperienceItem {
  id: "hackathon" | "speaker-session" | "job-fair";
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  dateLabel: string;
  timingLabel: string;
  venueLabel: string;
  ctaLabel: string;
  href: string;
  /** Ready routes navigate directly; coming-soon routes show an inline preview notice. */
  status: "ready" | "coming-soon";
  comingSoonMessage?: string;
  accent: AccentColor;
  /** Intentional SVG artwork rendered automatically when photography is empty or unavailable. */
  artworkVariant: EventArtworkVariant;
  /** Optional subtle full-panel backdrop image path (leave empty for pure charcoal surface). */
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
  /** Optional primary event photograph displayed inside the #181818 cavity. */
  imageUrl?: string;
  imageAlt?: string;
  /** Configurable speaker portrait slots displayed in the Speakers & Sessions showcase. */
  speakerPortraits?: EventPortraitSlot[];
  /** Configurable company logo slots displayed in the Job Fair showcase. */
  companyLogos?: EventCompanyLogoSlot[];
  metadata: EventExperienceMetaItem[];
  stageCaptionLeft: string;
  stageCaptionRight: string;
  isProvisional: boolean;
}

export interface HomeConfig {
  brandName: string;
  navItems: NavItem[];
  cta: {
    label: string;
    href: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    editionTag: string;
    coordinates: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    scrollHint: string;
    /** Optional subtle background hero media path; keep empty for pure editorial canvas. */
    backgroundImageUrl?: string;
    backgroundImageAlt?: string;
  };
  heroStatement: string;
  litWordCountInitial: number;
  about: {
    chapterIndex: string;
    chapterLabel: string;
    scrollHighlightStatement: string;
    paragraphs: string[];
    chapters: AboutChapter[];
    previousEditionNote: {
      eyebrow: string;
      heading: string;
      description: string;
      ctaLabel: string;
      ctaHref: string;
    };
  };
  experiencesSection: {
    chapterIndex: string;
    chapterLabel: string;
    heading: string;
    description: string;
    sideNote: string;
    items: EventExperienceItem[];
  };
  statsSection: {
    chapterIndex: string;
    chapterLabel: string;
    heading: string;
    description: string;
    note: string;
    estimateDisclaimer: string;
    handoffLinkLabel: string;
    handoffLinkHref: string;
  };
  stats: StatItem[];
  finalCta: {
    chapterIndex: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    dateLabel: string;
    venueLabel: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    tertiaryLink: { label: string; href: string };
    /** Optional subtle monochrome dark backdrop image path (leave empty for pure charcoal canvas). */
    backgroundImageUrl?: string;
    backgroundImageAlt?: string;
    isTemporaryBackdrop?: boolean;
    footnote: string;
  };
  cards: StreamCardItem[];
}

/**
 * Centralized homepage configuration for Devolution '27.
 * All provisional dates, copy, metrics, and replaceable media paths live here.
 */
export const HOME_CONFIG: HomeConfig = {
  brandName: "DEVOLUTION",
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Hackathon", href: "/hackathon" },
    { label: "Speakers & Sessions", href: "/speaker-session" },
    { label: "Job Fair", href: "/job-fair" },
    { label: "Schedule", href: "/#schedule" },
  ],
  cta: {
    label: "Register",
    href: "/hackathon/register",
  },
  hero: {
    eyebrow: "GDG on Campus · MIT-WPU, Pune",
    titleLine1: "DEVOLUTION",
    titleLine2: "'27",
    editionTag: "EDITION 02 · PROVISIONAL PREVIEW",
    coordinates: "18.5196° N · 73.8152° E",
    subtitle:
      "Two days of engineering talks, a live student hackathon, and direct campus hiring — built for builders who ship.",
    primaryCta: {
      label: "Register now",
      href: "/hackathon/register",
    },
    secondaryCta: {
      label: "Explore Devolution",
      href: "#about",
    },
    scrollHint: "Scroll to explore",
    backgroundImageUrl: "",
    backgroundImageAlt: "Devolution '27 venue backdrop",
  },
  heroStatement:
    "Two days built by GDG MIT-WPU, combining speaker sessions, a live hackathon, and a Day 2 job fair.",
  litWordCountInitial: 0,
  about: {
    chapterIndex: "01",
    chapterLabel: "About Devolution",
    scrollHighlightStatement:
      "Not another auditorium conference. Devolution is a student-engineered arena where technical depth meets shipping velocity, real mentors, and direct career conversations.",
    paragraphs: [
      "Organized by GDG on Campus at MIT World Peace University, Pune, Devolution '27 brings developers, designers, researchers, and hiring teams under one roof for two focused days.",
      "Every segment is structured around practical signal: candid engineering sessions instead of sales pitches, a hands-on hackathon judged on working prototypes, and a curated Day 2 Job Fair connecting students straight with engineering teams.",
    ],
    chapters: [
      {
        id: "learn",
        index: "01",
        label: "Day 1 · Morning",
        title: "Learn from practitioners",
        description:
          "Keynotes and technical sessions spanning AI systems, cloud infrastructure, web performance, and open source engineering.",
        accent: "blue",
      },
      {
        id: "build",
        index: "02",
        label: "Day 1 → Day 2",
        title: "Build under real constraints",
        description:
          "Collaborate across tracks in the flagship Hackathon sprint with mentor check-ins, code reviews, and live stage demos.",
        accent: "red",
      },
      {
        id: "connect",
        index: "03",
        label: "Day 2 · Afternoon",
        title: "Meet hiring teams directly",
        description:
          "Walk through the campus Job Fair to discuss engineering roles, internships, and portfolios face-to-face with partner companies.",
        accent: "green",
      },
    ],
    previousEditionNote: {
      eyebrow: "Previous edition · Devolution '26",
      heading: "Built on a community that shows up and ships.",
      description:
        "Devolution '26 set the foundation across MIT-WPU. Explore the recap film showcase and temporary contact-sheet gallery from our previous edition below.",
      ctaLabel: "Watch '26 recap",
      ctaHref: "#recap",
    },
  },
  experiencesSection: {
    chapterIndex: "02",
    chapterLabel: "Event experiences",
    heading: "Three formats, one campus.",
    description:
      "Move from candid engineering talks to building working prototypes under pressure, then straight into career conversations with hiring teams.",
    sideNote: "Provisional program preview",
    items: [
      {
        id: "hackathon",
        index: "01",
        eyebrow: "Day 1 → Day 2 · Flagship Build",
        title: "Hackathon",
        description:
          "A high-focus student sprint built around real engineering constraints. Form a team, scope a practical prototype, review decisions with mentors, and demo live on stage.",
        dateLabel: SITE_CONFIG.event.datesLabel,
        timingLabel: "Provisional build sprint · Overnight schedule TBA",
        venueLabel: SITE_CONFIG.event.venueShort,
        ctaLabel: "Explore Hackathon",
        href: SITE_CONFIG.routes.hackathon,
        status: "ready",
        accent: "red",
        artworkVariant: "hackathon-blueprint",
        backgroundImageUrl: "/gdg-mitwpu/public/assets/gallery/DSC07386.JPG",
        backgroundImageAlt: "Temporary GDG MIT-WPU event photograph showing students collaborating over laptops",
        imageUrl: "",
        imageAlt: "Student teams collaborating during the Devolution Hackathon",
        metadata: [
          { label: "Schedule", value: `${SITE_CONFIG.event.datesLabel} · Provisional` },
          { label: "Format", value: "Team build · Working prototypes" },
          { label: "Venue", value: SITE_CONFIG.event.venueShort },
        ],
        stageCaptionLeft: "BUILD_TRACKS / 01–04",
        stageCaptionRight: "PROTOTYPE → LIVE DEMO",
        isProvisional: true,
      },
      {
        id: "speaker-session",
        index: "02",
        eyebrow: "Day 1 · Talks & Conversations",
        title: "Speakers & Sessions",
        description:
          "Editorial talks and candid engineering panels with practitioners sharing architecture trade-offs, lessons from production systems, and honest Q&A.",
        dateLabel: SITE_CONFIG.event.day1Date.replace(/^[^,]+,\s*/, ""),
        timingLabel: "09:30 AM – 04:30 PM IST · Provisional",
        venueLabel: "MIT-WPU Auditorium & Halls",
        ctaLabel: "Explore Sessions",
        href: SITE_CONFIG.routes.speakerSession,
        status: "coming-soon",
        comingSoonMessage:
          "The Speakers & Sessions directory (/speaker-session) is scheduled for an upcoming phase. Speaker lineup and session abstracts will be published here once confirmed.",
        accent: "blue",
        artworkVariant: "speakers-acoustic",
        backgroundImageUrl: "",
        backgroundImageAlt: "Auditorium stage backdrop for Devolution speaker sessions",
        imageUrl: "/gdg-mitwpu/public/events/embark/photo-1.jpg",
        imageAlt: "Temporary GDG MIT-WPU photograph showing a panel discussion on stage",
        speakerPortraits: [
          {
            id: "speaker-slot-1",
            name: "Speaker 01",
            role: "Lineup TBA",
            imageUrl: "",
            imageAlt: "Portrait of confirmed Devolution '27 speaker 1",
            isPlaceholder: true,
          },
          {
            id: "speaker-slot-2",
            name: "Speaker 02",
            role: "Lineup TBA",
            imageUrl: "",
            imageAlt: "Portrait of confirmed Devolution '27 speaker 2",
            isPlaceholder: true,
          },
          {
            id: "speaker-slot-3",
            name: "Speaker 03",
            role: "Lineup TBA",
            imageUrl: "",
            imageAlt: "Portrait of confirmed Devolution '27 speaker 3",
            isPlaceholder: true,
          },
        ],
        metadata: [
          { label: "Date", value: "March 13, 2027 · Provisional" },
          { label: "Timing", value: "09:30 AM – 04:30 PM IST" },
        ],
        stageCaptionLeft: "AUDITORIUM · KEYNOTES",
        stageCaptionRight: "LINEUP TBA",
        isProvisional: true,
      },
      {
        id: "job-fair",
        index: "03",
        eyebrow: "Day 2 · Careers & Networking",
        title: "Job Fair",
        description:
          "Direct face-to-face conversations with engineering and product teams hiring interns and early-career builders. Bring your work, ask sharp questions, and explore open roles.",
        dateLabel: SITE_CONFIG.event.day2Date.replace(/^[^,]+,\s*/, ""),
        timingLabel: "10:00 AM – 05:00 PM IST · Provisional",
        venueLabel: "MIT-WPU Academic Complex",
        ctaLabel: "Explore Job Fair",
        href: SITE_CONFIG.routes.jobFair,
        status: "coming-soon",
        comingSoonMessage:
          "The Job Fair overview page (/job-fair) is scheduled for an upcoming phase. Confirmed participating companies and Day 2 booth details will appear once finalized.",
        accent: "green",
        artworkVariant: "jobfair-network",
        backgroundImageUrl: "/gdg-mitwpu/public/events/devolution/photo-2.jpg",
        backgroundImageAlt: "Temporary GDG MIT-WPU event photograph showing students browsing booths",
        imageUrl: "",
        imageAlt: "Students speaking with hiring teams at the Devolution Job Fair",
        companyLogos: [
          { id: "company-1", name: "Partner 01", logoUrl: "", logoAlt: "Hiring partner 1 logo", isPlaceholder: true },
          { id: "company-2", name: "Partner 02", logoUrl: "", logoAlt: "Hiring partner 2 logo", isPlaceholder: true },
          { id: "company-3", name: "Partner 03", logoUrl: "", logoAlt: "Hiring partner 3 logo", isPlaceholder: true },
          { id: "company-4", name: "Partner 04", logoUrl: "", logoAlt: "Hiring partner 4 logo", isPlaceholder: true },
          { id: "company-5", name: "Partner 05", logoUrl: "", logoAlt: "Hiring partner 5 logo", isPlaceholder: true },
          { id: "company-6", name: "Partner 06", logoUrl: "", logoAlt: "Hiring partner 6 logo", isPlaceholder: true },
        ],
        metadata: [
          { label: "Date", value: "March 14, 2027 · Provisional" },
          { label: "Timing", value: "10:00 AM – 05:00 PM IST" },
        ],
        stageCaptionLeft: "PARTNER PAVILION",
        stageCaptionRight: "COMPANIES TBA",
        isProvisional: true,
      },
    ],
  },
  statsSection: {
    chapterIndex: "06",
    chapterLabel: "By the numbers",
    heading: "Scale built for real signal.",
    description:
      "Intentionally sized so talks stay candid, mentors can actually review code, and Day 2 hiring conversations have room to breathe.",
    note: "Confirmed figures animate · Provisional estimates stay static",
    estimateDisclaimer:
      "Metrics marked \"Provisional est.\" are realistic planning targets for Edition 02 and are not verified final registrations or confirmed partner counts.",
    handoffLinkLabel: "Explore the Hackathon →",
    handoffLinkHref: "/hackathon",
  },
  stats: [
    {
      index: "01",
      value: "02",
      label: "Flagship days",
      note: "Confirmed format",
      accent: "blue",
      confirmed: true,
      featured: true,
    },
    {
      index: "02",
      value: "600+",
      label: "Expected builders",
      note: "Provisional est.",
      accent: "yellow",
      confirmed: false,
      isEstimate: true,
      featured: true,
    },
    {
      index: "03",
      value: "120+",
      label: "Hackathon teams",
      note: "Provisional est.",
      accent: "red",
      confirmed: false,
      isEstimate: true,
    },
    {
      index: "04",
      value: "12+",
      label: "Speakers & mentors",
      note: "Provisional est.",
      accent: "blue",
      confirmed: false,
      isEstimate: true,
    },
    {
      index: "05",
      value: "15+",
      label: "Hiring partners",
      note: "Provisional est.",
      accent: "green",
      confirmed: false,
      isEstimate: true,
    },
    {
      index: "06",
      value: "04",
      label: "Core event tracks",
      note: "Confirmed structure",
      accent: "yellow",
      confirmed: true,
    },
  ],
  finalCta: {
    chapterIndex: "08",
    eyebrow: "Registration open · Frontend preview",
    titleLine1: "Ready to ship at",
    titleLine2: "DEVOLUTION '27?",
    description:
      "Bring a team, a half-formed prototype, or sharp questions for hiring engineers. Two focused days at MIT-WPU, Pune.",
    dateLabel: SITE_CONFIG.event.datesLabel,
    venueLabel: SITE_CONFIG.event.venueShort,
    primaryCta: {
      label: "Register for Hackathon",
      href: SITE_CONFIG.routes.hackathonRegister,
    },
    secondaryCta: {
      label: "Explore Hackathon",
      href: SITE_CONFIG.routes.hackathon,
    },
    tertiaryLink: {
      label: "Review two-day schedule ↑",
      href: "#schedule",
    },
    backgroundImageUrl: "/gdg-mitwpu/public/assets/bg.jpeg",
    backgroundImageAlt: "Temporary monochrome geometric background texture",
    isTemporaryBackdrop: true,
    footnote:
      "Registration is currently a client-side demo flow (no data is persisted or submitted externally).",
  },
  /**
   * 11 tightly clustered floating stream cards with neighbor overlaps,
   * differential scroll speeds (0.60x-1.60x), and dynamic scroll-linked tilt.
   * Replace `type: "image"` and populate `imageUrl` to swap in real photography.
   */
  cards: [
    // 1. Top far-left foreground hero (fast 1.55x, z: 5) — temporary GDG MIT-WPU photo
    {
      id: "opening-keynote",
      indexLabel: "[01]",
      category: "Keynote",
      title: "Opening Keynote",
      accent: "blue",
      type: "image",
      imageUrl: "/gdg-mitwpu/public/events/devolution/photo-3.jpg",
      imageAlt: "Temporary GDG MIT-WPU preview showing a speaker before the chapter banner",
      icon: "keynote",
      desktop: {
        anchor: "left",
        mdOffset: "2%",
        lgOffset: "4%",
        startY: 11,
        speed: 1.55,
        startRotate: -2,
        endRotate: -9,
        swayX: -14,
        z: 5,
      },
      mobile: {
        left: "-6%",
        startY: 11,
        speed: 1.35,
        startRotate: -1,
        endRotate: -9,
        swayX: -10,
        z: 5,
      },
    },
    // 2. Top mid-left (0.90x, z: 2)
    {
      id: "ai-data",
      indexLabel: "[02]",
      category: "Track",
      title: "AI & Data",
      accent: "yellow",
      type: "graphic",
      icon: "ai",
      desktop: {
        anchor: "left",
        mdOffset: "18%",
        lgOffset: "21%",
        startY: 2,
        speed: 0.9,
        startRotate: 2,
        endRotate: 8,
        swayX: 8,
        z: 2,
      },
      mobile: {
        left: "34%",
        startY: 7,
        speed: 0.9,
        startRotate: 1,
        endRotate: 8,
        swayX: 8,
        z: 2,
      },
    },
    // 3. Top mid-right (1.05x, z: 3) — temporary GDG MIT-WPU photo
    {
      id: "guest-speaker",
      indexLabel: "[03]",
      category: "Speaker",
      title: "Guest Speaker",
      accent: "red",
      type: "image",
      imageUrl: "/gdg-mitwpu/public/assets/gallery/DSC08773.JPG",
      imageAlt: "Temporary GDG MIT-WPU preview showing two speakers in discussion",
      icon: "speaker",
      desktop: {
        anchor: "right",
        mdOffset: "17%",
        lgOffset: "20%",
        startY: 3,
        speed: 1.05,
        startRotate: 2,
        endRotate: 10,
        swayX: 10,
        z: 3,
      },
      mobile: {
        left: "70%",
        startY: 12,
        speed: 1.05,
        startRotate: 2,
        endRotate: 10,
        swayX: 8,
        z: 3,
      },
    },
    // 4. Top far-right (0.75x, z: 2) — temporary GDG MIT-WPU campus photo
    {
      id: "mit-wpu-campus",
      indexLabel: "[04]",
      category: "Venue",
      title: "MIT-WPU Campus",
      accent: "green",
      type: "image",
      imageUrl: "/gdg-mitwpu/public/assets/g1.jpg",
      imageAlt: "Temporary preview showing the MIT-WPU campus facade with GDG banner",
      icon: "venue",
      desktop: {
        anchor: "right",
        mdOffset: "2%",
        lgOffset: "4%",
        startY: 9,
        speed: 0.75,
        startRotate: 2,
        endRotate: 12,
        swayX: 12,
        z: 2,
      },
      mobile: {
        left: "12%",
        startY: 22,
        speed: 0.75,
        startRotate: 1,
        endRotate: 13,
        swayX: 10,
        z: 2,
      },
    },
    // 5. Mid-left flank tucked beneath #1 (0.70x, z: 2) — temporary GDG MIT-WPU photo
    {
      id: "live-hackathon",
      indexLabel: "[05]",
      category: "Format",
      title: "Live Hackathon",
      accent: "red",
      type: "image",
      imageUrl: "/gdg-mitwpu/public/events/embark/photo-3.jpg",
      imageAlt: "Temporary GDG MIT-WPU preview showing developers collaborating on laptops",
      icon: "hackathon",
      desktop: {
        anchor: "left",
        mdOffset: "1%",
        lgOffset: "2.5%",
        startY: 42,
        speed: 0.7,
        startRotate: -2,
        endRotate: -10,
        swayX: -10,
        z: 2,
      },
      mobile: {
        left: "64%",
        startY: 28,
        speed: 0.75,
        startRotate: -2,
        endRotate: -10,
        swayX: -8,
        z: 2,
      },
    },
    // 6. Mid-right flank foreground hero (fast 1.60x, z: 5)
    {
      id: "web-cloud",
      indexLabel: "[06]",
      category: "Track",
      title: "Web & Cloud",
      accent: "blue",
      type: "graphic",
      icon: "cloud",
      desktop: {
        anchor: "right",
        mdOffset: "1%",
        lgOffset: "2.5%",
        startY: 43,
        speed: 1.6,
        startRotate: 1,
        endRotate: -8,
        swayX: -12,
        z: 5,
      },
      mobile: {
        left: "-8%",
        startY: 48,
        speed: 1.45,
        startRotate: 0,
        endRotate: -8,
        swayX: -10,
        z: 5,
      },
    },
    // 7. Bottom far-left (0.85x, z: 3)
    {
      id: "job-fair",
      indexLabel: "[07]",
      category: "Day 2",
      title: "Job Fair",
      accent: "green",
      type: "graphic",
      icon: "job-fair",
      desktop: {
        anchor: "left",
        mdOffset: "6%",
        lgOffset: "7%",
        startY: 79,
        speed: 0.85,
        startRotate: 2,
        endRotate: 13,
        swayX: 4,
        z: 3,
      },
      mobile: {
        left: "66%",
        startY: 54,
        speed: 0.85,
        startRotate: 2,
        endRotate: 14,
        swayX: 10,
        z: 3,
      },
    },
    // 8. Bottom inner-left underlapped by #9 (slow 0.60x, z: 2)
    {
      id: "panel-talk",
      indexLabel: "[08]",
      category: "Session",
      title: "Panel Talk",
      accent: "blue",
      type: "graphic",
      icon: "panel",
      desktop: {
        anchor: "left",
        mdOffset: "19%",
        lgOffset: "21%",
        startY: 86,
        speed: 0.6,
        startRotate: 1,
        endRotate: 12,
        swayX: 8,
        z: 2,
      },
      mobile: {
        left: "26%",
        startY: 70,
        speed: 0.6,
        startRotate: 1,
        endRotate: 13,
        swayX: 8,
        z: 2,
      },
    },
    // 9. Bottom center overlapping #8 (medium 1.20x, z: 4)
    {
      id: "open-source",
      indexLabel: "[09]",
      category: "Track",
      title: "Open Source",
      accent: "yellow",
      type: "graphic",
      icon: "open-source",
      desktop: {
        anchor: "left",
        mdOffset: "36%",
        lgOffset: "39%",
        startY: 92,
        speed: 1.2,
        startRotate: -1,
        endRotate: -8,
        swayX: -10,
        z: 4,
      },
      mobile: {
        left: "-4%",
        startY: 78,
        speed: 1.2,
        startRotate: -1,
        endRotate: -8,
        swayX: -10,
        z: 4,
      },
    },
    // 10. Bottom inner-right underlapped by #11 (slow 0.65x, z: 2)
    {
      id: "gdg-mit-wpu",
      indexLabel: "[10]",
      category: "Community",
      title: "GDG MIT-WPU",
      accent: "red",
      type: "graphic",
      icon: "community",
      desktop: {
        anchor: "right",
        mdOffset: "18%",
        lgOffset: "21%",
        startY: 85,
        speed: 0.65,
        startRotate: 1,
        endRotate: 11,
        swayX: 8,
        z: 2,
      },
      mobile: {
        left: "36%",
        startY: 88,
        speed: 0.65,
        startRotate: 1,
        endRotate: 11,
        swayX: 8,
        z: 2,
      },
    },
    // 11. Bottom far-right overlapping #10 (medium 1.15x, z: 4) — temporary GDG MIT-WPU photo
    {
      id: "workshops",
      indexLabel: "[11]",
      category: "Session",
      title: "Workshops",
      accent: "green",
      type: "image",
      imageUrl: "/gdg-mitwpu/public/events/other-events/photo-1.jpg",
      imageAlt: "Temporary GDG MIT-WPU preview showing a hands-on computer lab workshop",
      icon: "workshops",
      desktop: {
        anchor: "right",
        mdOffset: "5%",
        lgOffset: "7%",
        startY: 82,
        speed: 1.15,
        startRotate: -2,
        endRotate: -14,
        swayX: -14,
        z: 4,
      },
      mobile: {
        left: "68%",
        startY: 82,
        speed: 1.15,
        startRotate: -2,
        endRotate: -15,
        swayX: -12,
        z: 4,
      },
    },
  ],
};
