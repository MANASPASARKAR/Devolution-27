export type SponsorTier =
  | "title"
  | "gold"
  | "silver"
  | "community"
  | "technology";

export interface SponsorEntry {
  id: string;
  name: string;
  tier: SponsorTier;
  /** Short descriptor rendered cleanly below placeholder wordmarks. */
  descriptor: string;
  /** Optional dark-background-safe SVG/PNG path under /public/assets/sponsors/. */
  logoUrl?: string;
  logoAlt?: string;
  /** Optional official external URL (empty strings stay non-clickable). */
  websiteUrl?: string;
  /** Explicit flag preventing sample entries from being presented as confirmed sponsors. */
  isPlaceholder: boolean;
}

export interface SponsorTierMeta {
  id: SponsorTier;
  label: string;
  description: string;
  columnsClass: string;
}

export interface SponsorsConfig {
  /** Toggle entire homepage Sponsors & Partners section. */
  showSection: boolean;
  /**
   * Toggle display of clearly labeled neutral sample slots during frontend review.
   * Set false before public launch until confirmed sponsor logos are added.
   */
  showSampleSlots: boolean;
  chapterIndex: string;
  chapterLabel: string;
  heading: string;
  description: string;
  sideNote: string;
  sampleNotice: string;
  inquiryHeading: string;
  inquiryDescription: string;
  inquiryCtaLabel: string;
  tiers: SponsorTierMeta[];
  items: SponsorEntry[];
}

export const SPONSORS_CONFIG: SponsorsConfig = {
  showSection: true,
  showSampleSlots: true,
  chapterIndex: "07",
  chapterLabel: "Sponsors & partners",
  heading: "Backed by organizations that build with students.",
  description:
    "Devolution '27 brings together industry teams, engineering communities, and technology platforms across two days at MIT-WPU.",
  sideNote: "Temporary sample layout · No sponsors confirmed yet",
  sampleNotice:
    "The slots below use neutral temporary labels solely to preview the tiered layout and replacement workflow. No real companies are represented as confirmed sponsors.",
  inquiryHeading: "Partner with Devolution '27",
  inquiryDescription:
    "Reach student builders through technical talks, hackathon problem tracks, and direct Day 2 Job Fair conversations.",
  inquiryCtaLabel: "Request partner deck",
  tiers: [
    {
      id: "title",
      label: "Title partner",
      description: "Flagship edition sponsor slot",
      columnsClass: "grid-cols-1",
    },
    {
      id: "gold",
      label: "Gold sponsors",
      description: "Keynote & track support slots",
      columnsClass: "grid-cols-1 sm:grid-cols-2",
    },
    {
      id: "silver",
      label: "Silver sponsors",
      description: "Program & workshop support slots",
      columnsClass: "grid-cols-1 sm:grid-cols-3",
    },
    {
      id: "community",
      label: "Community partners",
      description: "Developer groups & campus chapters",
      columnsClass: "grid-cols-1 sm:grid-cols-2",
    },
    {
      id: "technology",
      label: "Technology partners",
      description: "Cloud, tooling & infrastructure slots",
      columnsClass: "grid-cols-1 sm:grid-cols-2",
    },
  ],
  items: [
    {
      id: "sample-title-01",
      name: "Title Partner Slot",
      tier: "title",
      descriptor: "Reserved · Official logo TBA",
      logoUrl: "",
      logoAlt: "Title sponsor logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-gold-01",
      name: "Gold Slot 01",
      tier: "gold",
      descriptor: "Temporary placeholder",
      logoUrl: "",
      logoAlt: "Gold sponsor 1 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-gold-02",
      name: "Gold Slot 02",
      tier: "gold",
      descriptor: "Temporary placeholder",
      logoUrl: "",
      logoAlt: "Gold sponsor 2 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-silver-01",
      name: "Silver Slot 01",
      tier: "silver",
      descriptor: "Logo TBA",
      logoUrl: "",
      logoAlt: "Silver sponsor 1 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-silver-02",
      name: "Silver Slot 02",
      tier: "silver",
      descriptor: "Logo TBA",
      logoUrl: "",
      logoAlt: "Silver sponsor 2 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-silver-03",
      name: "Silver Slot 03",
      tier: "silver",
      descriptor: "Logo TBA",
      logoUrl: "",
      logoAlt: "Silver sponsor 3 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-community-01",
      name: "Community Partner 01",
      tier: "community",
      descriptor: "Chapter / group TBA",
      logoUrl: "",
      logoAlt: "Community partner 1 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-community-02",
      name: "Community Partner 02",
      tier: "community",
      descriptor: "Chapter / group TBA",
      logoUrl: "",
      logoAlt: "Community partner 2 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-tech-01",
      name: "Tech Partner 01",
      tier: "technology",
      descriptor: "Platform slot TBA",
      logoUrl: "",
      logoAlt: "Technology partner 1 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
    {
      id: "sample-tech-02",
      name: "Tech Partner 02",
      tier: "technology",
      descriptor: "Platform slot TBA",
      logoUrl: "",
      logoAlt: "Technology partner 2 logo placeholder",
      websiteUrl: "",
      isPlaceholder: true,
    },
  ],
};
