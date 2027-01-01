import type { AccentColor } from "@/config/site";

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  /** Explicitly flags whether the metric is confirmed ahead of event day. */
  confirmed: boolean;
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
  statsSection: {
    heading: string;
    note: string;
    handoffLinkLabel: string;
    handoffLinkHref: string;
  };
  stats: StatItem[];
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
        "Devolution '26 set the foundation across MIT-WPU. Recap video and verified archive photographs from the previous edition will appear in the upcoming gallery section.",
      ctaLabel: "See event numbers",
      ctaHref: "#stats",
    },
  },
  statsSection: {
    heading: "By the numbers",
    // Unconfirmed placeholder notice until final headcount & partner lineup lock
    note: "Confirmed totals to be published ahead of event day.",
    handoffLinkLabel: "Explore the Hackathon →",
    handoffLinkHref: "/hackathon",
  },
  stats: [
    { value: "[TBD]", label: "Speakers & mentors", confirmed: false },
    { value: "[TBD]", label: "Expected builders", confirmed: false },
    { value: "02", label: "Flagship days", confirmed: true },
    { value: "[TBD]", label: "Hiring partners", confirmed: false },
  ],
  /**
   * 11 tightly clustered floating stream cards with neighbor overlaps,
   * differential scroll speeds (0.60x-1.60x), and dynamic scroll-linked tilt.
   * Replace `type: "image"` and populate `imageUrl` to swap in real photography.
   */
  cards: [
    // 1. Top far-left foreground hero (fast 1.55x, z: 5)
    {
      id: "opening-keynote",
      indexLabel: "[01]",
      category: "Keynote",
      title: "Opening Keynote",
      accent: "blue",
      type: "graphic",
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
    // 3. Top mid-right (1.05x, z: 3)
    {
      id: "guest-speaker",
      indexLabel: "[03]",
      category: "Speaker",
      title: "Guest Speaker",
      accent: "red",
      type: "graphic",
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
    // 4. Top far-right (0.75x, z: 2)
    {
      id: "mit-wpu-campus",
      indexLabel: "[04]",
      category: "Venue",
      title: "MIT-WPU Campus",
      accent: "green",
      type: "graphic",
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
    // 5. Mid-left flank tucked beneath #1 (0.70x, z: 2)
    {
      id: "live-hackathon",
      indexLabel: "[05]",
      category: "Format",
      title: "Live Hackathon",
      accent: "red",
      type: "graphic",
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
    // 11. Bottom far-right overlapping #10 (medium 1.15x, z: 4)
    {
      id: "workshops",
      indexLabel: "[11]",
      category: "Session",
      title: "Workshops",
      accent: "green",
      type: "graphic",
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
