import { SCHEDULE_CONFIG } from "@/config/schedule";
import { SITE_CONFIG, type AccentColor } from "@/config/site";

export type JobFairIndustry =
  | "Software Engineering"
  | "Artificial Intelligence"
  | "Cloud Computing & DevOps"
  | "Cybersecurity"
  | "FinTech"
  | "Product Engineering"
  | "IT Consulting"
  | "Data Analytics";

export type OpportunityCategory =
  | "Internships"
  | "Full-Time Entry Level"
  | "Portfolio Review"
  | "Graduate Trainee";

export interface JobFairMediaRef {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  isTemporaryAsset: boolean;
}

export interface JobFairCompany {
  id: string;
  name: string;
  monogram: string;
  /** Empty by default until official dark-bg-safe SVG/PNG logos are confirmed. */
  logoUrl: string;
  logoAlt: string;
  industry: JobFairIndustry;
  shortDescription: string;
  websiteUrl: string;
  participationDate: string;
  participationTiming: string;
  boothId: string;
  boothLabel: string;
  zone: "Wing A · North" | "Wing B · South";
  opportunityCategories: OpportunityCategory[];
  rolesSample: string[];
  participationStatus: "Provisional";
  featured?: boolean;
  accent: AccentColor;
  isProvisional: true;
}

export interface JobFairScheduleSlot {
  id: string;
  code: string;
  phase: string;
  startTime: string;
  endTime: string;
  duration: string;
  title: string;
  location: string;
  description: string;
  accent: AccentColor;
  isBreak?: boolean;
  isProvisional: true;
}

export interface BoothSlot {
  id: string;
  label: string;
  companyId: string;
  zone: "Wing A · North" | "Wing B · South";
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PrepItem {
  id: string;
  index: string;
  category: "General guidance" | "Official requirement (TBA)";
  title: string;
  description: string;
  accent: AccentColor;
}

export interface JobFairFaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface JobFairConfig {
  dataStatus: "provisional" | "confirmed";
  identity: {
    brandLine: string;
    eyebrow: string;
    title: string;
    editionTag: string;
    dateLabel: string;
    timingLabel: string;
    venueShort: string;
    venueFull: string;
    reportingLocation: string;
  };
  hero: {
    lines: [string, string, string];
    lead: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    meta: Array<{ label: string; value: string; accent: AccentColor }>;
  };
  subnav: Array<{ id: string; label: string; href: string }>;
  intro: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    scrollStatement: string;
    paragraphs: string[];
    disclaimer: string;
    opportunities: Array<{
      index: string;
      title: string;
      description: string;
      accent: AccentColor;
    }>;
  };
  companiesSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  scheduleSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  venueSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
    mapHref: string;
    mapLabel: string;
    instructions: string[];
  };
  prepSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  faqSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
  };
  cta: {
    eyebrow: string;
    line1: string;
    line2: string;
    description: string;
    primaryLabel: string;
    secondaryLabel: string;
    homeLabel: string;
    contactLabel: string;
    contactHref: string;
    footnote: string;
  };
  industries: JobFairIndustry[];
  opportunityCategories: OpportunityCategory[];
  media: {
    heroPavilionPhoto: JobFairMediaRef;
    introNetworkingPhoto: JobFairMediaRef;
    ctaBackdrop: JobFairMediaRef;
  };
  companies: JobFairCompany[];
  schedule: JobFairScheduleSlot[];
  booths: BoothSlot[];
  prepItems: PrepItem[];
  faqs: JobFairFaqItem[];
}

const DAY2_DATE =
  SCHEDULE_CONFIG.days.find((d) => d.id === "day-2")?.dateLabel ??
  SITE_CONFIG.event.day2Date;

export const JOB_FAIR_CONFIG: JobFairConfig = {
  dataStatus: "provisional",
  identity: {
    brandLine: `${SITE_CONFIG.edition.name} · ${SITE_CONFIG.organizer.name}`,
    eyebrow: "Job Fair",
    title: "Job Fair",
    editionTag: "Day 2 · Career Pavilion · Provisional",
    dateLabel: DAY2_DATE,
    timingLabel: "10:00 AM – 05:00 PM IST (provisional)",
    venueShort: "Academic Complex Pavilion",
    venueFull: "MIT-WPU Academic Complex · Partner Pavilion, Kothrud, Pune",
    reportingLocation: "Pavilion North Check-in Desk · MIT-WPU Academic Complex",
  },
  hero: {
    lines: ["Talent.", "Meets.", "Industry."],
    lead: "Direct conversations with engineering and product teams — no portals, no black boxes.",
    description:
      "Hosted on Day 2 of Devolution '27 inside the MIT-WPU Academic Complex Pavilion. Meet teams exploring interns and early-career builders, walk through your Hackathon or portfolio work, and discover how real engineering organizations operate.",
    primaryCtaLabel: "Explore companies",
    primaryCtaHref: "#companies",
    secondaryCtaLabel: "View schedule",
    secondaryCtaHref: "#schedule",
    meta: [
      { label: "Event date", value: DAY2_DATE.replace(/^[^,]+,\s*/, ""), accent: "green" },
      { label: "Pavilion hours", value: "10:00 – 17:00 IST", accent: "blue" },
      { label: "Venue", value: "MIT-WPU Pavilion", accent: "yellow" },
      { label: "Format", value: "Informational · In-person", accent: "green" },
    ],
  },
  subnav: [
    { id: "overview", label: "Overview", href: "#overview" },
    { id: "companies", label: "Companies", href: "#companies" },
    { id: "schedule", label: "Schedule", href: "#schedule" },
    { id: "booths", label: "Venue & booths", href: "#booths" },
    { id: "prepare", label: "Prepare", href: "#prepare" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ],
  intro: {
    chapterIndex: "01",
    eyebrow: "Purpose & opportunities",
    heading: "Built for candid career exploration.",
    scrollStatement:
      "Skip the endless upload queues and talk directly with engineers, product leads, and recruiters about what teams actually build and value.",
    paragraphs: [
      "The Devolution '27 Job Fair is structured as a read-only informational showcase inside Day 2. Bring your curiosity, printed resumes if helpful, and concrete project demos — whether built during the Hackathon or in your own time.",
      "Participation details, visiting organizations, role focus areas, and booth assignments shown here are fictional provisional previews designed to illustrate the Day 2 pavilion layout before official partner announcements.",
    ],
    disclaimer:
      "Informational preview only: attendance at the Job Fair does not guarantee an internship, interview, or employment offer. Final hiring processes are managed independently by confirmed companies.",
    opportunities: [
      {
        index: "01",
        title: "Internship conversations",
        description:
          "Explore summer and semester engineering internship scopes directly with hiring teams (roles TBA).",
        accent: "green",
      },
      {
        index: "02",
        title: "Entry-level pathways",
        description:
          "Learn what teams expect from graduate engineers across backend, frontend, ML, security, and cloud tracks.",
        accent: "blue",
      },
      {
        index: "03",
        title: "Industry interaction",
        description:
          "Ask candid questions about code reviews, tech stacks, mentorship culture, and day-to-day engineering work.",
        accent: "yellow",
      },
      {
        index: "04",
        title: "Professional networking",
        description:
          "Build authentic connections with engineers, alumni, and recruiting leads across Pune and India.",
        accent: "red",
      },
      {
        index: "05",
        title: "Career exploration",
        description:
          "Compare product startups, FinTech teams, cloud platforms, and consulting engineering environments side by side.",
        accent: "green",
      },
      {
        index: "06",
        title: "Live portfolio feedback",
        description:
          "Walk engineers through working Hackathon prototypes or GitHub repos for practical, constructive critique.",
        accent: "blue",
      },
    ],
  },
  companiesSection: {
    chapterIndex: "02",
    eyebrow: "Participating companies",
    heading: "Ten provisional partner slots.",
    description:
      "Search by name, domain, or booth number, or filter by industry and opportunity focus. Select View booth to highlight a company on the pavilion schematic.",
    notice:
      "All ten companies below are fictional sample organizations for layout preview only. No real company participation is confirmed or implied.",
  },
  scheduleSection: {
    chapterIndex: "03",
    eyebrow: "Job Fair schedule",
    heading: "Day 2 pavilion timeline.",
    description:
      "Aligned with Day 2 of the Devolution '27 provisional schedule (March 14, 2027), spanning check-in through afternoon portfolio reviews and closing.",
    notice:
      "All timings are provisional IST estimates consistent with config/schedule.ts.",
  },
  venueSection: {
    chapterIndex: "04",
    eyebrow: "Venue & booth directory",
    heading: "Navigate the Career Pavilion.",
    description:
      "Inspect the illustrative SVG floor schematic below to see how company booths, the check-in desk, and orientation stage are arranged.",
    notice:
      "Floor plan, booth identifiers, and wing assignments are illustrative and provisional placeholders pending campus facility approval.",
    mapHref: "https://maps.google.com/?q=MIT+World+Peace+University+Pune",
    mapLabel: "Open MIT-WPU on Google Maps",
    instructions: [
      "Report to the Pavilion North Check-in Desk with your college photo ID and Devolution '27 badge.",
      "Hackathon teams joining after code freeze may enter directly via the Wing A corridor.",
      "Bring a charged laptop or tablet if walking recruiters through a live project demo.",
      "Keep booth aisles clear so neighboring conversations remain comfortable and audible.",
    ],
  },
  prepSection: {
    chapterIndex: "05",
    eyebrow: "Participant preparation",
    heading: "Show up ready to talk craft.",
    description:
      "Practical preparation advice to help you make the most of short, high-signal conversations — separated clearly from official event requirements.",
    notice:
      "General advice below is optional guidance. Official entry policies and dress code (if any) will be circulated before Day 2.",
  },
  faqSection: {
    chapterIndex: "06",
    eyebrow: "Frequently asked questions",
    heading: "What to know before Day 2.",
    description:
      "Clear provisional answers covering eligibility, applications, resumes, booths, and interview expectations.",
  },
  cta: {
    eyebrow: "Day 2 · MIT-WPU Pavilion",
    line1: "Bring your work.",
    line2: "Start a conversation.",
    description:
      "Review the provisional partner list, map out the booths you want to visit, and prepare sharp questions ahead of Devolution '27 Day 2.",
    primaryLabel: "Explore companies",
    secondaryLabel: "View Day 2 schedule",
    homeLabel: "Return to homepage",
    contactLabel: "Contact organizers",
    contactHref: `mailto:${SITE_CONFIG.contact.email}`,
    footnote:
      "Informational preview only · No applications, resume uploads, or interview bookings are collected on this website.",
  },
  industries: [
    "Software Engineering",
    "Artificial Intelligence",
    "Cloud Computing & DevOps",
    "Cybersecurity",
    "FinTech",
    "Product Engineering",
    "IT Consulting",
    "Data Analytics",
  ],
  opportunityCategories: [
    "Internships",
    "Full-Time Entry Level",
    "Portfolio Review",
    "Graduate Trainee",
  ],
  media: {
    heroPavilionPhoto: {
      src: "/gdg-mitwpu/public/assets/gallery/IMG_7862.JPG",
      alt: "Students engaging in direct conversations at booths inside the campus Job Fair pavilion (temporary GDG MIT-WPU photo)",
      caption: "Day 2 booth conversations · temporary archive photo",
      objectPosition: "object-[50%_26%]",
      isTemporaryAsset: true,
    },
    introNetworkingPhoto: {
      src: "/gdg-mitwpu/public/events/devolution/photo-2.jpg",
      alt: "Students browsing partner booths and discussing roles during Devolution (temporary GDG MIT-WPU photo)",
      caption: "Partner pavilion footfall & networking (temp preview)",
      objectPosition: "object-[50%_30%]",
      isTemporaryAsset: true,
    },
    ctaBackdrop: {
      src: "/gdg-mitwpu/public/assets/bg.jpeg",
      alt: "Dark monochrome geometric architectural backdrop",
      objectPosition: "object-bottom",
      isTemporaryAsset: true,
    },
  },
  companies: [
    {
      id: "cmp-northstar-cloud",
      name: "Northstar Cloud Systems",
      monogram: "NC",
      logoUrl: "",
      logoAlt: "Northstar Cloud Systems placeholder logo",
      industry: "Cloud Computing & DevOps",
      shortDescription:
        "Builds developer infrastructure, managed container observability, and zero-downtime deployment pipelines for growing SaaS teams.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:00 – 16:30 IST",
      boothId: "A-01",
      boothLabel: "Booth A-01",
      zone: "Wing A · North",
      opportunityCategories: ["Internships", "Full-Time Entry Level"],
      rolesSample: ["Platform Intern", "Junior SRE"],
      participationStatus: "Provisional",
      featured: true,
      accent: "green",
      isProvisional: true,
    },
    {
      id: "cmp-helios-ai",
      name: "Helios Applied AI",
      monogram: "HA",
      logoUrl: "",
      logoAlt: "Helios Applied AI placeholder logo",
      industry: "Artificial Intelligence",
      shortDescription:
        "Focuses on grounded retrieval assistants, evaluation harnesses, and domain-specific multimodal tools for enterprise research teams.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:00 – 16:30 IST",
      boothId: "A-02",
      boothLabel: "Booth A-02",
      zone: "Wing A · North",
      opportunityCategories: ["Internships", "Portfolio Review"],
      rolesSample: ["ML Engineering Intern", "Applied AI Analyst"],
      participationStatus: "Provisional",
      featured: true,
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "cmp-kestrel-software",
      name: "Kestrel Software Labs",
      monogram: "KS",
      logoUrl: "",
      logoAlt: "Kestrel Software Labs placeholder logo",
      industry: "Software Engineering",
      shortDescription:
        "Full-stack product studio shipping internal workflow tools, API platforms, and responsive web applications across B2B domains.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:00 – 16:30 IST",
      boothId: "A-03",
      boothLabel: "Booth A-03",
      zone: "Wing A · North",
      opportunityCategories: ["Internships", "Full-Time Entry Level", "Portfolio Review"],
      rolesSample: ["Software Engineer Trainee", "Frontend Intern"],
      participationStatus: "Provisional",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "cmp-veritas-shield",
      name: "Veritas Shield Security",
      monogram: "VS",
      logoUrl: "",
      logoAlt: "Veritas Shield Security placeholder logo",
      industry: "Cybersecurity",
      shortDescription:
        "Defensive security specialists working on supply-chain verification, secret detection hooks, and zero-trust identity tooling.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:30 – 16:30 IST",
      boothId: "A-04",
      boothLabel: "Booth A-04",
      zone: "Wing A · North",
      opportunityCategories: ["Internships", "Graduate Trainee"],
      rolesSample: ["AppSec Intern", "Security Analyst"],
      participationStatus: "Provisional",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "cmp-meridian-pay",
      name: "Meridian Ledger FinTech",
      monogram: "ML",
      logoUrl: "",
      logoAlt: "Meridian Ledger FinTech placeholder logo",
      industry: "FinTech",
      shortDescription:
        "Engineered payment-reconciliation APIs, fraud-signal engines, and real-time merchant dashboards built for reliability.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:00 – 16:00 IST",
      boothId: "A-05",
      boothLabel: "Booth A-05",
      zone: "Wing A · North",
      opportunityCategories: ["Full-Time Entry Level", "Internships"],
      rolesSample: ["Backend Engineer", "Payments Ops Intern"],
      participationStatus: "Provisional",
      accent: "green",
      isProvisional: true,
    },
    {
      id: "cmp-canvas-product",
      name: "Canvas Product Engineering",
      monogram: "CP",
      logoUrl: "",
      logoAlt: "Canvas Product Engineering placeholder logo",
      industry: "Product Engineering",
      shortDescription:
        "Cross-functional engineering squads partnering with designers to craft accessible mobile and web products end to end.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:00 – 16:30 IST",
      boothId: "B-01",
      boothLabel: "Booth B-01",
      zone: "Wing B · South",
      opportunityCategories: ["Portfolio Review", "Internships"],
      rolesSample: ["Design Engineer Intern", "Mobile Developer"],
      participationStatus: "Provisional",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "cmp-prism-analytics",
      name: "Prism Data Collective",
      monogram: "PD",
      logoUrl: "",
      logoAlt: "Prism Data Collective placeholder logo",
      industry: "Data Analytics",
      shortDescription:
        "Transforms raw operational streams into clear BI pipelines, forecasting notebooks, and decision-support dashboards.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:00 – 16:00 IST",
      boothId: "B-02",
      boothLabel: "Booth B-02",
      zone: "Wing B · South",
      opportunityCategories: ["Internships", "Graduate Trainee"],
      rolesSample: ["Data Analyst Intern", "BI Engineer"],
      participationStatus: "Provisional",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "cmp-beacon-consulting",
      name: "Beacon IT Advisory",
      monogram: "BA",
      logoUrl: "",
      logoAlt: "Beacon IT Advisory placeholder logo",
      industry: "IT Consulting",
      shortDescription:
        "Helps mid-market enterprises modernize legacy platforms, migrate workloads to cloud infrastructure, and automate QA pipelines.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:30 – 16:30 IST",
      boothId: "B-03",
      boothLabel: "Booth B-03",
      zone: "Wing B · South",
      opportunityCategories: ["Graduate Trainee", "Full-Time Entry Level"],
      rolesSample: ["Associate Consultant", "Cloud Migration Trainee"],
      participationStatus: "Provisional",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "cmp-orbital-compute",
      name: "Orbital Compute Works",
      monogram: "OC",
      logoUrl: "",
      logoAlt: "Orbital Compute Works placeholder logo",
      industry: "Software Engineering",
      shortDescription:
        "Systems-heavy team developing distributed job schedulers, CLI diagnostics, and telemetry collectors in Go and Rust.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "11:00 – 16:30 IST",
      boothId: "B-04",
      boothLabel: "Booth B-04",
      zone: "Wing B · South",
      opportunityCategories: ["Internships", "Portfolio Review"],
      rolesSample: ["Systems Intern", "Backend Trainee"],
      participationStatus: "Provisional",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "cmp-stratos-fin",
      name: "Stratos Risk & Data",
      monogram: "SR",
      logoUrl: "",
      logoAlt: "Stratos Risk & Data placeholder logo",
      industry: "FinTech",
      shortDescription:
        "Combines quantitative modeling with dependable backend pipelines to monitor credit risk and anomaly alerts at scale.",
      websiteUrl: "https://example.com",
      participationDate: DAY2_DATE,
      participationTiming: "10:00 – 16:00 IST",
      boothId: "B-05",
      boothLabel: "Booth B-05",
      zone: "Wing B · South",
      opportunityCategories: ["Full-Time Entry Level", "Graduate Trainee"],
      rolesSample: ["Data Engineering Associate", "Risk Tech Analyst"],
      participationStatus: "Provisional",
      accent: "green",
      isProvisional: true,
    },
  ],
  schedule: [
    {
      id: "jf-reporting",
      code: "JF-01",
      phase: "Reporting",
      startTime: "09:15",
      endTime: "10:00",
      duration: "45m",
      title: "Participant check-in & badge verification",
      location: "Pavilion North Check-in Desk",
      description:
        "Verify college ID, pick up your pavilion directory card, and orient yourself across Wings A and B.",
      accent: "green",
      isProvisional: true,
    },
    {
      id: "jf-orientation",
      code: "JF-02",
      phase: "Orientation",
      startTime: "10:00",
      endTime: "10:30",
      duration: "30m",
      title: "Opening welcome & pavilion briefing",
      location: "Orientation Stage · Academic Complex",
      description:
        "Quick overview of booth flow, etiquette, scheduled breaks, and how to make the most of short recruiter chats.",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "jf-intros",
      code: "JF-03",
      phase: "Company Intro",
      startTime: "10:30",
      endTime: "11:15",
      duration: "45m",
      title: "Rapid company spotlights (2–3 min each)",
      location: "Orientation Stage",
      description:
        "Participating partner leads introduce their engineering stacks, team sizes, and what they enjoy discussing at their booths.",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "jf-morning-floor",
      code: "JF-04",
      phase: "Employer Hours",
      startTime: "11:15",
      endTime: "13:00",
      duration: "1h 45m",
      title: "Morning booth hours & networking",
      location: "Wings A & B · Booths A-01 to B-05",
      description:
        "Direct one-on-one conversations with visiting engineers, product leads, and campus recruiting teams.",
      accent: "green",
      isProvisional: true,
    },
    {
      id: "jf-break",
      code: "JF-05",
      phase: "Break",
      startTime: "13:00",
      endTime: "14:00",
      duration: "60m",
      title: "Lunch break & open hallway networking",
      location: "Campus Courtyard & Food Plaza",
      description:
        "Pause to recharge, compare notes with peers, and catch the Day 2 career fireside chat if attending.",
      accent: "yellow",
      isBreak: true,
      isProvisional: true,
    },
    {
      id: "jf-career-discussion",
      code: "JF-06",
      phase: "Career Talk",
      startTime: "14:00",
      endTime: "14:30",
      duration: "30m",
      title: "Informal portfolio & engineering Q&A",
      location: "Orientation Stage",
      description:
        "Short practical discussion on framing Hackathon demos and side projects clearly during technical conversations.",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "jf-afternoon-floor",
      code: "JF-07",
      phase: "Networking",
      startTime: "14:30",
      endTime: "16:30",
      duration: "2h",
      title: "Afternoon employer interactions & portfolio reviews",
      location: "Wings A & B · Booths A-01 to B-05",
      description:
        "Extended booth hours aligned with the homepage schedule — ideal for Hackathon finalists showcasing live builds.",
      accent: "green",
      isProvisional: true,
    },
    {
      id: "jf-closing",
      code: "JF-08",
      phase: "Closing",
      startTime: "16:30",
      endTime: "16:45",
      duration: "15m",
      title: "Pavilion wrap-up & handoff to closing ceremony",
      location: "Academic Complex → Main Auditorium",
      description:
        "Final booth wrap-up before participants move to the Main Auditorium for Devolution '27 awards and closing remarks.",
      accent: "red",
      isProvisional: true,
    },
  ],
  booths: [
    { id: "A-01", label: "A-01", companyId: "cmp-northstar-cloud", zone: "Wing A · North", x: 56, y: 78, width: 122, height: 64 },
    { id: "A-02", label: "A-02", companyId: "cmp-helios-ai", zone: "Wing A · North", x: 192, y: 78, width: 122, height: 64 },
    { id: "A-03", label: "A-03", companyId: "cmp-kestrel-software", zone: "Wing A · North", x: 328, y: 78, width: 122, height: 64 },
    { id: "A-04", label: "A-04", companyId: "cmp-veritas-shield", zone: "Wing A · North", x: 464, y: 78, width: 122, height: 64 },
    { id: "A-05", label: "A-05", companyId: "cmp-meridian-pay", zone: "Wing A · North", x: 600, y: 78, width: 122, height: 64 },
    { id: "B-01", label: "B-01", companyId: "cmp-canvas-product", zone: "Wing B · South", x: 56, y: 244, width: 122, height: 64 },
    { id: "B-02", label: "B-02", companyId: "cmp-prism-analytics", zone: "Wing B · South", x: 192, y: 244, width: 122, height: 64 },
    { id: "B-03", label: "B-03", companyId: "cmp-beacon-consulting", zone: "Wing B · South", x: 328, y: 244, width: 122, height: 64 },
    { id: "B-04", label: "B-04", companyId: "cmp-orbital-compute", zone: "Wing B · South", x: 464, y: 244, width: 122, height: 64 },
    { id: "B-05", label: "B-05", companyId: "cmp-stratos-fin", zone: "Wing B · South", x: 600, y: 244, width: 122, height: 64 },
  ],
  prepItems: [
    {
      id: "prep-resume",
      index: "01",
      category: "General guidance",
      title: "Bring an updated, concise resume",
      description:
        "Keep it to one scannable page highlighting projects, concrete outcomes, GitHub links, and tech stacks you can defend in detail.",
      accent: "green",
    },
    {
      id: "prep-research",
      index: "02",
      category: "General guidance",
      title: "Research visiting companies early",
      description:
        "Note 3–4 teams whose engineering domain genuinely interests you and skim what problems they focus on before walking up.",
      accent: "blue",
    },
    {
      id: "prep-intro",
      index: "03",
      category: "General guidance",
      title: "Practice a 30-second introduction",
      description:
        "Share your year, core interest, one project you built recently, and what kind of team or learning environment you are exploring.",
      accent: "yellow",
    },
    {
      id: "prep-skills",
      index: "04",
      category: "General guidance",
      title: "Refresh core technical fundamentals",
      description:
        "Be ready to explain trade-offs inside your own projects — database choices, error handling, latency bottlenecks, or testing approach.",
      accent: "red",
    },
    {
      id: "prep-questions",
      index: "05",
      category: "General guidance",
      title: "Prepare thoughtful questions",
      description:
        "Ask about onboarding, code-review cadence, team mentorship, or interesting recent bugs instead of generic role checklists.",
      accent: "green",
    },
    {
      id: "prep-conduct",
      index: "06",
      category: "Official requirement (TBA)",
      title: "Carry valid ID & follow conduct rules",
      description:
        "Attendees are provisionally expected to carry a valid college photo ID and uphold the GDG on Campus Code of Conduct across all booths.",
      accent: "blue",
    },
    {
      id: "prep-networking",
      index: "07",
      category: "General guidance",
      title: "Follow up respectfully",
      description:
        "Take quick notes right after each conversation so any later LinkedIn note references a real topic you discussed.",
      accent: "yellow",
    },
  ],
  faqs: [
    {
      id: "jf-eligibility",
      category: "Eligibility",
      question: "Who can attend the Devolution '27 Job Fair?",
      answer:
        "The Job Fair is provisionally planned for enrolled undergraduate and postgraduate students attending Devolution '27 Day 2. Final inter-college eligibility details will be confirmed before the event.",
    },
    {
      id: "jf-registration",
      category: "Registration",
      question: "Do I need to apply or upload a resume on this website?",
      answer:
        "No. This page is strictly an informational preview. There is no Job Fair application form, resume upload portal, or interview booking system on this site.",
    },
    {
      id: "jf-fees",
      category: "Fees",
      question: "Is there a separate participation fee for the Job Fair?",
      answer:
        "Fee details are currently TBA. Any confirmed entry pass criteria covering Day 2 Job Fair access will be published through official GDG MIT-WPU announcements.",
    },
    {
      id: "jf-companies",
      category: "Companies",
      question: "Are the companies listed above officially confirmed?",
      answer:
        "No. All ten companies, descriptions, booth numbers, and sample roles on this page are fictional provisional placeholders demonstrating the planned directory layout.",
    },
    {
      id: "jf-internships",
      category: "Opportunities",
      question: "Does attending guarantee an internship or job offer?",
      answer:
        "No. The Job Fair creates space for direct conversations, portfolio reviews, and networking — it does not guarantee interviews, internships, or employment outcomes.",
    },
    {
      id: "jf-resume",
      category: "Resume",
      question: "Should I carry printed copies of my resume?",
      answer:
        "Bringing 3–5 clean printed copies alongside an accessible digital PDF / GitHub portfolio link is recommended general guidance, though individual company preferences vary.",
    },
    {
      id: "jf-venue",
      category: "Venue",
      question: "Where will the Job Fair take place?",
      answer:
        "Provisionally planned inside the MIT-WPU Academic Complex · Partner Pavilion, Kothrud, Pune on Day 2 (March 14, 2027). Exact room numbers will be confirmed prior to check-in.",
    },
    {
      id: "jf-interviews",
      category: "Interviews",
      question: "Will on-spot interviews happen at the booths?",
      answer:
        "Format varies by participating partner. Some teams focus on informal chats and resume shortlisting, while others may follow up independently afterward. Details are TBA.",
    },
    {
      id: "jf-prep",
      category: "Preparation",
      question: "Can Hackathon participants visit the Job Fair with their demos?",
      answer:
        "Yes — Day 2 afternoon booth hours are intentionally scheduled after Hackathon code freeze so teams can share live prototypes during portfolio conversations.",
    },
  ],
};
