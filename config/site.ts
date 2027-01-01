export type DataStatus = "provisional" | "confirmed";

export type AccentColor = "blue" | "red" | "yellow" | "green";

export interface SiteNavItem {
  label: string;
  href: string;
  /** Used to highlight active route links in the unified global navigation. */
  matchPrefix?: string;
  /** Marks planned routes/anchors so the navbar gives graceful feedback instead of a 404. */
  status?: "ready" | "coming-soon";
  /** Optional hint shown in the temporary notice when clicking a coming-soon link. */
  comingSoonNote?: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  platform: "instagram" | "linkedin" | "github" | "x" | "youtube" | "gdg";
  isPlaceholder: boolean;
}

export interface SponsorItem {
  id: string;
  name: string;
  tier: "Title" | "Platinum" | "Gold" | "Community" | "Partner";
  logoUrl?: string;
  websiteUrl?: string;
  description?: string;
  isPlaceholder: boolean;
}

export interface SiteConfig {
  /** Flag controlling whether a quiet preview banner/notice appears for provisional content. */
  dataStatus: DataStatus;
  showProvisionalNotice: boolean;
  edition: {
    name: string;
    shortName: string;
    year: number;
    tagline: string;
    previousEditionName: string;
    previousEditionYear: number;
  };
  organizer: {
    name: string;
    shortName: string;
    institution: string;
    city: string;
    fullAttribution: string;
  };
  event: {
    datesLabel: string;
    day1Date: string;
    day2Date: string;
    timeRange: string;
    venueShort: string;
    venueFull: string;
    city: string;
    isProvisional: boolean;
  };
  contact: {
    email: string;
    phone: string;
    officeNote: string;
    isPlaceholder: boolean;
  };
  routes: {
    home: string;
    about: string;
    hackathon: string;
    hackathonRegister: string;
    speakerSession: string;
    speakerSessionRegister: string;
    jobFair: string;
    schedule: string;
    registerAnchor: string;
  };
  /** Unified global navigation rendered identically across every route. */
  navItems: SiteNavItem[];
  primaryCta: {
    label: string;
    href: string;
  };
  socials: SocialLink[];
  footerColumns: {
    navigate: SiteNavItem[];
    events: SiteNavItem[];
  };
  sponsors: {
    /** Keep false until official sponsor logos and permissions are confirmed. */
    showSampleSponsors: boolean;
    heading: string;
    note: string;
    inquiryCtaLabel: string;
    items: SponsorItem[];
  };
  assets: {
    gdgLogoFull: string;
    gdgLogoLeft: string;
    gdgLogoRight: string;
    icon192: string;
    icon512: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

/**
 * Centralized site-wide configuration for Devolution '27.
 * All provisional/placeholder values are explicitly flagged so they can be
 * replaced before public launch without editing UI components.
 */
export const SITE_CONFIG: SiteConfig = {
  dataStatus: "provisional",
  showProvisionalNotice: true,
  edition: {
    name: "Devolution '27",
    shortName: "DEVOLUTION",
    year: 2027,
    tagline:
      "Two days of engineering talks, a live student hackathon, and direct campus hiring — built by GDG on Campus MIT-WPU.",
    previousEditionName: "Devolution '26",
    previousEditionYear: 2026,
  },
  organizer: {
    name: "GDG on Campus MIT-WPU",
    shortName: "GDG MIT-WPU",
    institution: "MIT World Peace University",
    city: "Pune, India",
    fullAttribution: "GDG on Campus · MIT World Peace University, Pune",
  },
  event: {
    // Realistic provisional schedule for frontend review — confirm before launch.
    datesLabel: "March 13–14, 2027",
    day1Date: "Saturday, March 13, 2027",
    day2Date: "Sunday, March 14, 2027",
    timeRange: "09:00 AM – 06:30 PM IST",
    venueShort: "MIT-WPU Campus, Pune",
    venueFull: "MIT-WPU Auditorium & Academic Complex, Kothrud, Pune",
    city: "Pune, Maharashtra",
    isProvisional: true,
  },
  contact: {
    // Placeholder contact info — replace with official chapter details before launch.
    email: "devolution.preview@gdg-mitwpu.example",
    phone: "+91 00000 00000",
    officeNote: "Kothrud Campus, Paud Road, Pune 411038",
    isPlaceholder: true,
  },
  routes: {
    home: "/",
    about: "/#about",
    hackathon: "/hackathon",
    hackathonRegister: "/hackathon/register",
    speakerSession: "/speaker-session",
    speakerSessionRegister: "/speaker-session/register",
    jobFair: "/job-fair",
    schedule: "/#schedule",
    registerAnchor: "/#register",
  },
  navItems: [
    { label: "Home", href: "/", matchPrefix: "/", status: "ready" },
    { label: "About", href: "/#about", status: "ready" },
    {
      label: "Hackathon",
      href: "/hackathon",
      matchPrefix: "/hackathon",
      status: "ready",
    },
    {
      label: "Speakers & Sessions",
      href: "/speaker-session",
      matchPrefix: "/speaker-session",
      status: "coming-soon",
      comingSoonNote:
        "Speakers & Sessions is scheduled for an upcoming build phase.",
    },
    {
      label: "Job Fair",
      href: "/job-fair",
      matchPrefix: "/job-fair",
      status: "coming-soon",
      comingSoonNote: "Job Fair is scheduled for an upcoming build phase.",
    },
    {
      label: "Schedule",
      href: "/#schedule",
      status: "ready",
    },
  ],
  primaryCta: {
    label: "Register",
    href: "/hackathon/register",
  },
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://instagram.com",
      handle: "@gdg.mitwpu",
      platform: "instagram",
      isPlaceholder: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com",
      handle: "GDG on Campus MIT-WPU",
      platform: "linkedin",
      isPlaceholder: true,
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com",
      handle: "gdg-mitwpu",
      platform: "github",
      isPlaceholder: true,
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com",
      handle: "@gdg_mitwpu",
      platform: "x",
      isPlaceholder: true,
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "https://youtube.com",
      handle: "GDG MIT-WPU",
      platform: "youtube",
      isPlaceholder: true,
    },
  ],
  footerColumns: {
    navigate: [
      { label: "Home", href: "/", status: "ready" },
      { label: "About Devolution", href: "/#about", status: "ready" },
      { label: "Event experiences", href: "/#experiences", status: "ready" },
      { label: "Schedule", href: "/#schedule", status: "ready" },
      { label: "Statistics", href: "/#stats", status: "ready" },
      { label: "Sponsors", href: "/#sponsors", status: "ready" },
      { label: "Devolution '26 recap", href: "/#recap", status: "ready" },
      { label: "Devolution '26 gallery", href: "/#gallery", status: "ready" },
    ],
    events: [
      { label: "Hackathon", href: "/hackathon", status: "ready" },
      {
        label: "Hackathon registration",
        href: "/hackathon/register",
        status: "ready",
      },
      {
        label: "Speakers & Sessions",
        href: "/speaker-session",
        status: "coming-soon",
        comingSoonNote:
          "Speakers & Sessions (/speaker-session) is scheduled for an upcoming phase.",
      },
      {
        label: "Session registration",
        href: "/speaker-session/register",
        status: "coming-soon",
        comingSoonNote:
          "Session registration (/speaker-session/register) is scheduled for an upcoming phase.",
      },
      {
        label: "Job Fair",
        href: "/job-fair",
        status: "coming-soon",
        comingSoonNote: "Job Fair (/job-fair) is scheduled for an upcoming phase.",
      },
    ],
  },
  sponsors: {
    showSampleSponsors: false,
    heading: "Sponsors & partners",
    note: "Official sponsor and community partner announcements for Devolution '27 will appear here once confirmed.",
    inquiryCtaLabel: "Partner with us",
    items: [],
  },
  assets: {
    gdgLogoFull: "/assets/gdg-logo.png",
    gdgLogoLeft: "/assets/gdg-logo-left.png",
    gdgLogoRight: "/assets/gdg-logo-right.png",
    icon192: "/assets/icon-192.png",
    icon512: "/assets/icon-512.png",
  },
  seo: {
    title: "Devolution '27 — GDG on Campus, MIT-WPU",
    description:
      "Devolution '27 is the flagship two-day technology event by GDG on Campus, MIT-WPU, Pune — featuring a live Hackathon, Speakers & Sessions, and a Day 2 Job Fair.",
    keywords: [
      "Devolution '27",
      "Devolution 2027",
      "GDG on Campus MIT-WPU",
      "MIT-WPU Hackathon",
      "Pune tech event",
      "Speakers and Sessions",
      "Job Fair",
    ],
  },
};

export const GDG_ACCENTS: Record<
  AccentColor,
  {
    hex: string;
    dot: string;
    label: string;
  }
> = {
  blue: { hex: "#4384F3", dot: "bg-[#4384F3]", label: "Blue" },
  red: { hex: "#EA4335", dot: "bg-[#EA4335]", label: "Red" },
  yellow: { hex: "#FABB05", dot: "bg-[#FABB05]", label: "Yellow" },
  green: { hex: "#236232", dot: "bg-[#236232]", label: "Green" },
};
