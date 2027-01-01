

import { SITE_CONFIG, type DataStatus } from "@/config/site";

export type SessionFormat =
  | "keynote"
  | "talk"
  | "panel"
  | "workshop"
  | "tba";

export type SessionFormatFilter = SessionFormat | "all";

export interface SpeakerSessionMetaItem {
  label: string;
  value: string;
}

export interface SpeakerProfile {
  name: string;
  designation: string;
  organization: string;
  bio: string;
  imageUrl?: string;
  imageAlt: string;
  fallbackLabel: string;
  linkedinUrl?: string;
  isPlaceholder: boolean;
}

export interface SpeakerSessionEntry {
  /** Stable identifier used for React keys and anchor IDs. */
  id: string;
  slug: string;
  index: string;
  title: string;
  /** Concise summary for directory cards. */
  shortDescription: string;
  abstract: string;
  keyTakeaways: string[];
  format: SessionFormat;
  /** Monochrome label displayed inside StatusBadge muted (e.g., "Keynote", "Session"). */
  formatLabel: string;
  /** Optional link to corresponding entry ID in config/schedule.ts for cross-reference. */
  scheduleEntryId?: string;
  dateLabel: string;
  timeRange: string;
  duration: string;
  venue: string;
  speaker: SpeakerProfile;
  /** Marks whether this specific session slot is still provisional/unconfirmed. */
  isProvisional: boolean;
  isPlaceholder: boolean;
}

export interface SpeakerSessionConfig {
  /** Overall confirmation state for this route's content. */
  dataStatus: DataStatus;
  /** Controls whether the quiet provisional lineup notice renders on /speaker-session. */
  showProvisionalNotice: boolean;
  /** Keeps session registration actions in preview/disabled state until /speaker-session/register is built. */
  registrationEnabled: boolean;
  seo: {
    title: string;
    description: string;
  };
  event: {
    brand: string;
    organizer: string;
    institution: string;
    title: string;
    subtitle: string;
    description: string;
    statusBadge: string;
    dateLabel: string;
    timeRange: string;
    venue: string;
    formatSummary: string;
  };
  /** Hairline-divided metadata strip rendered directly below the editorial hero. */
  heroMetadata: SpeakerSessionMetaItem[];
  lineupNotice: string;
  directorySection: {
    eyebrow: string;
    heading: string;
    description: string;

    filters: Array<{
      id: SessionFormatFilter;
      label: string;
    }>;
    emptyState: string;
  };
  /**
   * Portrait-led session slots rendered in a 3–4 column grid on desktop
   * and horizontal snap-scroll carousel on mobile.
   * All speaker names, designations, organizations, bios, and LinkedIn URLs
   * are strictly TBA / Provisional until officially confirmed.
   */
  sessions: SpeakerSessionEntry[];
  upcomingRoutesNote: string;
  cta: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    footnote: string;
  };
}

/**
 * Centralized Speakers & Sessions configuration for Devolution '27 (/speaker-session).
 * Replace TBA / provisional values here once speakers, abstracts, and room allocations
 */
export const SPEAKER_SESSION_CONFIG: SpeakerSessionConfig = {
  dataStatus: "provisional",
  showProvisionalNotice: true,
  registrationEnabled: false,
  seo: {
    title: "Speakers & Sessions",
    description:
      "Explore the Speakers & Sessions directory for Devolution '27 hosted by GDG on Campus, MIT-WPU, Pune. Speaker lineup, abstracts, and schedules are currently provisional and TBA.",
  },
  event: {
    brand: SITE_CONFIG.edition.name,
    organizer: SITE_CONFIG.organizer.name,
    institution: SITE_CONFIG.organizer.institution,
    title: "Speakers & Sessions",
    subtitle: "Engineering talks, keynotes, and candid technical conversations.",
    description:
      "The Day 1 speaker track of Devolution '27 by GDG on Campus, MIT-WPU. Confirmed speaker profiles, session abstracts, and room allocations will be published here once finalized.",
    statusBadge: "Lineup TBA · Provisional schedule",
    dateLabel: `${SITE_CONFIG.event.day1Date.replace(/^[^,]+,\s*/, "")} (Provisional)`,
    timeRange: "09:30 – 16:30 IST (Provisional)",
    venue: "MIT-WPU Auditorium & Halls · Exact halls TBA",
    formatSummary: "Keynotes, talks & panels · TBA",
  },
  heroMetadata: [
    {
      label: "Date",
      value: `${SITE_CONFIG.event.day1Date.replace(/^[^,]+,\s*/, "")} · Provisional`,
    },
    {
      label: "Timing",
      value: "09:30 – 16:30 IST",
    },
    {
      label: "Venue",
      value: "MIT-WPU Auditorium & Halls",
    },
    {
      label: "Lineup",
      value: "TBA · Pending confirmation",
    },
  ],
  lineupNotice:
    "Speaker profiles, bios, organizations, LinkedIn links, and final session abstracts have not been announced yet. All entries below are provisional slots reserved for the confirmed Day 1 lineup.",
  directorySection: {
    eyebrow: "Day 1 directory",
    heading: "Lineup & session slots",
    description:
      "Planned speaking slots aligned with the provisional Day 1 program rail. Exact titles, speakers, and venues remain subject to confirmation.",
    filters: [
      { id: "all", label: "All slots" },
      { id: "keynote", label: "Keynote" },
      { id: "talk", label: "Session" },
      { id: "panel", label: "Panel" },
    ],
    emptyState: "No session slots match this format filter yet.",
  },
  sessions: [
    {
      id: "slot-01",
      slug: "opening-keynote-tba",
      index: "01",
      title: "Opening Keynote — TBA",
      shortDescription:
        "Welcome address and opening keynote slot. Final topic and speaker details are TBA.",
      abstract:
        "Full session abstract and speaker notes will be published once the opening keynote is confirmed.",
      keyTakeaways: [],
      format: "keynote",
      formatLabel: "Keynote",
      scheduleEntryId: "d1-opening",
      dateLabel: SITE_CONFIG.event.day1Date.replace(/^[^,]+,\s*/, ""),
      timeRange: "09:30 – 10:30 IST",
      duration: "60m",
      venue: "MIT-WPU Main Auditorium (Provisional)",
      speaker: {
        name: "Speaker 01",
        designation: "TBA",
        organization: "TBA",
        bio: "Speaker biography will be published once confirmed.",
        imageUrl: "",
        imageAlt: "Portrait placeholder for Speaker 01 (TBA)",
        fallbackLabel: "01",
        isPlaceholder: true,
      },
      isProvisional: true,
      isPlaceholder: true,
    },
    {
      id: "slot-02",
      slug: "technical-session-01-tba",
      index: "02",
      title: "Technical Session 01 — TBA",
      shortDescription:
        "Morning engineering session slot. Final talk title, abstract, and speaker profile are TBA.",
      abstract:
        "Full session abstract and speaker notes will be published once confirmed.",
      keyTakeaways: [],
      format: "talk",
      formatLabel: "Session",
      scheduleEntryId: "d1-talk-ai",
      dateLabel: SITE_CONFIG.event.day1Date.replace(/^[^,]+,\s*/, ""),
      timeRange: "10:45 – 11:45 IST",
      duration: "60m",
      venue: "MIT-WPU Main Auditorium (Provisional)",
      speaker: {
        name: "Speaker 02",
        designation: "TBA",
        organization: "TBA",
        bio: "Speaker biography will be published once confirmed.",
        imageUrl: "",
        imageAlt: "Portrait placeholder for Speaker 02 (TBA)",
        fallbackLabel: "02",
        isPlaceholder: true,
      },
      isProvisional: true,
      isPlaceholder: true,
    },
    {
      id: "slot-03",
      slug: "technical-session-02-tba",
      index: "03",
      title: "Technical Session 02 — TBA",
      shortDescription:
        "Late-morning technical talk slot. Final topic, venue hall, and speaker profile are TBA.",
      abstract:
        "Full session abstract and speaker notes will be published once confirmed.",
      keyTakeaways: [],
      format: "talk",
      formatLabel: "Session",
      scheduleEntryId: "d1-talk-cloud",
      dateLabel: SITE_CONFIG.event.day1Date.replace(/^[^,]+,\s*/, ""),
      timeRange: "12:00 – 12:45 IST",
      duration: "45m",
      venue: "Seminar Hall A · Academic Complex (Provisional)",
      speaker: {
        name: "Speaker 03",
        designation: "TBA",
        organization: "TBA",
        bio: "Speaker biography will be published once confirmed.",
        imageUrl: "",
        imageAlt: "Portrait placeholder for Speaker 03 (TBA)",
        fallbackLabel: "03",
        isPlaceholder: true,
      },
      isProvisional: true,
      isPlaceholder: true,
    },
    {
      id: "slot-04",
      slug: "afternoon-panel-tba",
      index: "04",
      title: "Panel & Q&A — TBA",
      shortDescription:
        "Afternoon conversation and audience Q&A slot. Panelists, timing, and hall details are TBA.",
      abstract:
        "Full panel overview and participant profiles will be published once confirmed.",
      keyTakeaways: [],
      format: "panel",
      formatLabel: "Panel",
      dateLabel: SITE_CONFIG.event.day1Date.replace(/^[^,]+,\s*/, ""),
      timeRange: "TBA",
      duration: "TBA",
      venue: "TBA",
      speaker: {
        name: "Speaker 04",
        designation: "TBA",
        organization: "TBA",
        bio: "Panelist details will be published once confirmed.",
        imageUrl: "",
        imageAlt: "Portrait placeholder for Speaker 04 (TBA)",
        fallbackLabel: "04",
        isPlaceholder: true,
      },
      isProvisional: true,
      isPlaceholder: true,
    },
  ],
  upcomingRoutesNote:
    "Individual session detail pages (/speaker-session/[slug]) and session registration (/speaker-session/register) are planned for a follow-on build phase.",
  cta: {
    eyebrow: "Schedule & next steps",
    heading: "Follow the full two-day program.",
    description:
      "Speakers & Sessions runs alongside the Day 1 schedule before transitioning into the Hackathon sprint and Day 2 Job Fair.",
    primaryLabel: "View full schedule",
    primaryHref: SITE_CONFIG.routes.schedule,
    secondaryLabel: "Explore Hackathon",
    secondaryHref: SITE_CONFIG.routes.hackathon,
    footnote:
      "Session registration is not open yet. This directory displays provisional slot metadata pending official lineup confirmation.",
  },
};
