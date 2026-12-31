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
  type: "graphic" | "image";
  imageUrl?: string;
  icon: StreamCardIcon;
  desktop: DesktopClusterPlacement;
  mobile: MobileStreamPlacement;
}

export interface HomeConfig {
  brandName: string;
  navItems: NavItem[];
  cta: {
    label: string;
    href: string;
  };
  heroStatement: string;
  litWordCountInitial: number;
  statsSection: {
    heading: string;
    note: string;
    handoffLinkLabel: string;
    handoffLinkHref: string;
  };
  stats: StatItem[];
  cards: StreamCardItem[];
}

export const HOME_CONFIG: HomeConfig = {
  brandName: "DEVOLUTION",
  navItems: [
    { label: "About", href: "#stats" },
    { label: "Speakers", href: "#speakers" },
    { label: "Hackathon", href: "/hackathon" },
    { label: "Schedule", href: "#schedule" },
    { label: "Job Fair", href: "#job-fair" },
    { label: "Sponsors", href: "#sponsors" },
  ],
  cta: {
    label: "Register",
    href: "#register",
  },
  heroStatement:
    "Two days built by GDG MIT-WPU, combining speaker sessions, a live hackathon, and a Day 2 job fair.",
  litWordCountInitial: 0,
  statsSection: {
    heading: "By the numbers",
    // Unconfirmed placeholder notice until final headcount & partner lineup lock
    note: "Confirmed totals to be published ahead of event day.",
    handoffLinkLabel: "Explore event tracks →",
    handoffLinkHref: "#pillars",
  },
  stats: [
    { value: "[TBD]", label: "Speakers & mentors", confirmed: false },
    { value: "[TBD]", label: "Expected builders", confirmed: false },
    { value: "02", label: "Flagship days", confirmed: true },
    { value: "[TBD]", label: "Hiring partners", confirmed: false },
  ],
  /**
   * 11 tightly clustered Laracon-style cards with real neighbor overlaps,
   * differential scroll speeds (0.60x-1.60x), and dynamic scroll-linked tilt.
   */
  cards: [
    // 1. Top far-left foreground hero (fast 1.55x, z: 5)
    {
      id: "opening-keynote",
      indexLabel: "[01]",
      category: "Keynote",
      title: "Opening Keynote",
      type: "graphic",
      icon: "keynote",
      desktop: {
        anchor: "left",
        mdOffset: "2%",
        lgOffset: "4%",
        startY: 6,
        speed: 1.55,
        startRotate: -1,
        endRotate: -9,
        swayX: -12,
        z: 5,
      },
      mobile: {
        left: "-6%",
        startY: 9,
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
      type: "graphic",
      icon: "ai",
      desktop: {
        anchor: "left",
        mdOffset: "22%",
        lgOffset: "24%",
        startY: -1,
        speed: 0.9,
        startRotate: 1,
        endRotate: 8,
        swayX: 8,
        z: 2,
      },
      mobile: {
        left: "34%",
        startY: 6,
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
      type: "graphic",
      icon: "speaker",
      desktop: {
        anchor: "left",
        mdOffset: "51%",
        lgOffset: "52%",
        startY: 2,
        speed: 1.05,
        startRotate: 2,
        endRotate: 10,
        swayX: 10,
        z: 3,
      },
      mobile: {
        left: "70%",
        startY: 11,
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
      type: "graphic",
      icon: "venue",
      desktop: {
        anchor: "right",
        mdOffset: "2%",
        lgOffset: "4%",
        startY: 3,
        speed: 0.75,
        startRotate: 1,
        endRotate: 13,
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
      type: "graphic",
      icon: "hackathon",
      desktop: {
        anchor: "left",
        mdOffset: "1.5%",
        lgOffset: "3%",
        startY: 35,
        speed: 0.7,
        startRotate: -2,
        endRotate: -10,
        swayX: -10,
        z: 2,
      },
      mobile: {
        left: "64%",
        startY: 25,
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
      type: "graphic",
      icon: "cloud",
      desktop: {
        anchor: "right",
        mdOffset: "1.5%",
        lgOffset: "3%",
        startY: 37,
        speed: 1.6,
        startRotate: 0,
        endRotate: -8,
        swayX: -12,
        z: 5,
      },
      mobile: {
        left: "-8%",
        startY: 46,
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
      type: "graphic",
      icon: "job-fair",
      desktop: {
        anchor: "left",
        mdOffset: "8%",
        lgOffset: "9%",
        startY: 74,
        speed: 0.85,
        startRotate: 2,
        endRotate: 14,
        swayX: 4,
        z: 3,
      },
      mobile: {
        left: "66%",
        startY: 48,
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
      type: "graphic",
      icon: "panel",
      desktop: {
        anchor: "left",
        mdOffset: "19%",
        lgOffset: "21%",
        startY: 76,
        speed: 0.6,
        startRotate: 1,
        endRotate: 13,
        swayX: 8,
        z: 2,
      },
      mobile: {
        left: "26%",
        startY: 66,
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
      type: "graphic",
      icon: "open-source",
      desktop: {
        anchor: "left",
        mdOffset: "31%",
        lgOffset: "35%",
        startY: 82,
        speed: 1.2,
        startRotate: -1,
        endRotate: -8,
        swayX: -10,
        z: 4,
      },
      mobile: {
        left: "-4%",
        startY: 74,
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
      type: "graphic",
      icon: "community",
      desktop: {
        anchor: "left",
        mdOffset: "48%",
        lgOffset: "52%",
        startY: 77,
        speed: 0.65,
        startRotate: 1,
        endRotate: 11,
        swayX: 8,
        z: 2,
      },
      mobile: {
        left: "36%",
        startY: 84,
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
      type: "graphic",
      icon: "workshops",
      desktop: {
        anchor: "left",
        mdOffset: "60%",
        lgOffset: "63%",
        startY: 84,
        speed: 1.15,
        startRotate: -2,
        endRotate: -15,
        swayX: -14,
        z: 4,
      },
      mobile: {
        left: "68%",
        startY: 79,
        speed: 1.15,
        startRotate: -2,
        endRotate: -15,
        swayX: -12,
        z: 4,
      },
    },
  ],
};
