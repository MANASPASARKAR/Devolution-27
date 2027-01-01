import { SCHEDULE_CONFIG } from "@/config/schedule";
import { SITE_CONFIG, type AccentColor } from "@/config/site";

export type SessionCategory =
  | "AI & ML"
  | "Agentic AI"
  | "Cloud & DevOps"
  | "Backend Engineering"
  | "Distributed Systems"
  | "Cybersecurity"
  | "Career Development";

export type SessionFormat =
  | "Technical talk"
  | "Workshop"
  | "Panel discussion"
  | "Fireside chat";

export interface MediaAssetRef {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  isTemporaryAsset: boolean;
}

export interface SpeakerProfile {
  id: string;
  slug: string;
  fullName: string;
  initials: string;
  /** Empty by default so real GDG member photos are never assigned to fictional speakers. */
  portraitUrl: string;
  portraitAlt: string;
  portraitObjectPosition?: string;
  isPortraitPlaceholder: boolean;
  designation: string;
  company: string;
  location: string;
  shortBio: string;
  detailedBio: string[];
  expertise: string[];
  sessionIds: string[];
  accent: AccentColor;
  featured?: boolean;
  isProvisional: true;
  socials: {
    linkedinUrl: string;
    githubUrl?: string;
    websiteUrl?: string;
    isPlaceholder: true;
  };
}

export interface SessionItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  shortDescription: string;
  detailedDescription: string[];
  speakerIds: string[];
  category: SessionCategory;
  format: SessionFormat;
  dayId: "day-1" | "day-2";
  dayLabel: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
  venue: string;
  topics: string[];
  intendedAudience: string;
  prerequisites?: string;
  learningOutcomes: string[];
  registrationAvailable: boolean;
  registrationStatusLabel: string;
  futureRegisterHref: string;
  accent: AccentColor;
  isProvisional: true;
  /** Optional link back to matching homepage SCHEDULE_CONFIG entry id. */
  scheduleEntryId?: string;
}

export interface SessionRegistrationStepConfig {
  number: 1 | 2 | 3;
  code: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  guidance: string[];
}

export interface SessionRegistrationConfig {
  submissionEnabled: false;
  availabilityLabel: string;
  demoIdPrefix: string;
  /** Extensible flag kept false for single-session registration default. */
  allowMultipleSessions: boolean;
  academicYears: string[];
  collectPrn: boolean;
  requirePrn: boolean;
  prnLabel: string;
  prnPlaceholder: string;
  collectDepartment: boolean;
  requireDepartment: boolean;
  departmentLabel: string;
  departmentPlaceholder: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  steps: SessionRegistrationStepConfig[];
  consents: {
    rulesLabel: string;
    conductLabel: string;
    demoConsentLabel: string;
    demoNotice: string;
  };
  confirmation: {
    eyebrow: string;
    title: string;
    description: string;
    disclaimer: string;
    copyLabel: string;
    copiedLabel: string;
    viewSessionLabel: string;
    browseSessionsLabel: string;
    homeLabel: string;
    restartLabel: string;
  };
  media: {
    sidePhoto: MediaAssetRef;
  };
}

export interface SpeakerSessionConfig {
  dataStatus: "provisional" | "confirmed";
  identity: {
    eyebrow: string;
    title: string;
    brandLine: string;
    editionNote: string;
    dateLabel: string;
    venueLabel: string;
  };
  hero: {
    lines: [string, string, string];
    lead: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    registerCtaLabel: string;
    stats: Array<{ label: string; value: string; accent: AccentColor }>;
  };
  subnav: Array<{ id: string; label: string; href: string }>;
  intro: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    scrollStatement: string;
    paragraphs: string[];
    themes: Array<{
      index: string;
      title: string;
      description: string;
      accent: AccentColor;
    }>;
  };
  speakersSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  sessionsSection: {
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
  categories: SessionCategory[];
  formats: SessionFormat[];
  registrationNotice: {
    enabled: false;
    title: string;
    body: string;
    futureRoutePrefix: string;
    phaseNote: string;
  };
  registration: SessionRegistrationConfig;
  cta: {
    eyebrow: string;
    line1: string;
    line2: string;
    description: string;
    registerLabel: string;
    exploreLabel: string;
    footnote: string;
  };
  media: {
    heroStagePhoto: MediaAssetRef;
    introAuditoriumPhoto: MediaAssetRef;
    introSpeakerBannerPhoto: MediaAssetRef;
    ctaBackdrop: MediaAssetRef;
  };
  speakers: SpeakerProfile[];
  sessions: SessionItem[];
}

const DAY1_DATE =
  SCHEDULE_CONFIG.days.find((d) => d.id === "day-1")?.dateLabel ??
  SITE_CONFIG.event.day1Date;
const DAY2_DATE =
  SCHEDULE_CONFIG.days.find((d) => d.id === "day-2")?.dateLabel ??
  SITE_CONFIG.event.day2Date;

export const SPEAKER_SESSION_CONFIG: SpeakerSessionConfig = {
  dataStatus: "provisional",
  identity: {
    eyebrow: "Speakers & Sessions",
    title: "Speakers & Sessions",
    brandLine: `${SITE_CONFIG.edition.name} · ${SITE_CONFIG.organizer.name}`,
    editionNote: "Provisional Lineup · Sample Profiles",
    dateLabel: SITE_CONFIG.event.datesLabel,
    venueLabel: SITE_CONFIG.event.venueShort,
  },
  hero: {
    lines: ["Voices.", "Systems.", "Candor."],
    lead: "Engineering talks, workshops, and unfiltered conversations from people who build in production.",
    description:
      "Step inside the MIT-WPU auditorium for practitioner-led sessions covering applied AI, cloud reliability, distributed backends, cybersecurity, and real engineering career growth — designed with time for sharp Q&A.",
    primaryCtaLabel: "Explore speakers",
    primaryCtaHref: "#speakers",
    secondaryCtaLabel: "Explore sessions",
    secondaryCtaHref: "#sessions",
    registerCtaLabel: "Register for a session",
    stats: [
      { label: "Sample speakers", value: "08 Provisional", accent: "blue" },
      { label: "Sample sessions", value: "08 Formats", accent: "red" },
      { label: "Schedule window", value: SITE_CONFIG.event.datesLabel, accent: "yellow" },
      { label: "Primary venue", value: "MIT-WPU Auditorium", accent: "green" },
    ],
  },
  subnav: [
    { id: "intro", label: "Overview", href: "#intro" },
    { id: "speakers", label: "Speakers", href: "#speakers" },
    { id: "sessions", label: "Sessions", href: "#sessions" },
    { id: "program", label: "Schedule", href: "#program" },
  ],
  intro: {
    chapterIndex: "01",
    eyebrow: "Why attend the sessions",
    heading: "Real trade-offs over rehearsed slides.",
    scrollStatement:
      "Every talk is curated to show how engineering decisions actually unfold — constraints, failures, benchmarks, and lessons you can apply the next day.",
    paragraphs: [
      "Devolution '27 Speakers & Sessions brings together fictional placeholder practitioner tracks representing the calibre of talks planned across Day 1 and Day 2. Once confirmed, official speaker bios, company affiliations, and 4:5 portraits will replace every provisional slot below.",
      "Sessions balance depth and pacing: focused keynotes in the Main Auditorium, technical breakouts in Seminar Hall A, a hands-on performance lab, and open Q&A corridors for students exploring internships and engineering roles.",
    ],
    themes: [
      {
        index: "01",
        title: "Industry practitioners",
        description:
          "First-hand stories from engineers debugging latency spikes, shipping models, and reviewing architecture at scale.",
        accent: "blue",
      },
      {
        index: "02",
        title: "Emerging technologies",
        description:
          "Grounded looks at agentic workflows, multimodal evaluation, passkeys, and modern cloud-native infrastructure.",
        accent: "red",
      },
      {
        index: "03",
        title: "Engineering craft",
        description:
          "Practical patterns for observability, reliability budgets, API contracts, testing, and calm incident response.",
        accent: "yellow",
      },
      {
        index: "04",
        title: "Career & networking",
        description:
          "Candid conversations on building credible student portfolios, open-source contributions, and Day 2 hiring prep.",
        accent: "green",
      },
    ],
  },
  speakersSection: {
    chapterIndex: "02",
    eyebrow: "Speaker directory",
    heading: "Eight sample voices across the stack.",
    description:
      "Filter by expertise area or search by name, role, or topic. Select any speaker to inspect their full biography, sessions, and links.",
    notice:
      "All speaker profiles, names, designations, and organizations below are fictional sample data for frontend preview only. No real professionals or companies are confirmed.",
  },
  sessionsSection: {
    chapterIndex: "03",
    eyebrow: "Sessions directory",
    heading: "Explore talks, labs, and conversations.",
    description:
      "Filter sessions by day, technical category, or format. Timings align directly with the provisional Devolution '27 homepage schedule.",
    notice:
      "Session titles, abstracts, speakers, and room allocations are provisional placeholders pending final organizer confirmation.",
  },
  scheduleSection: {
    chapterIndex: "04",
    eyebrow: "Session schedule",
    heading: "Program timetable, hour by hour.",
    description:
      "A calm conference program grid aligned with the homepage schedule — switch days to scan timings, rooms, formats, and speaker links.",
    notice:
      "Timings shown in IST (UTC+05:30). Provisional entries synced with config/schedule.ts.",
  },
  categories: [
    "AI & ML",
    "Agentic AI",
    "Cloud & DevOps",
    "Backend Engineering",
    "Distributed Systems",
    "Cybersecurity",
    "Career Development",
  ],
  formats: [
    "Technical talk",
    "Workshop",
    "Panel discussion",
    "Fireside chat",
  ],
  registrationNotice: {
    enabled: false,
    title: "Session registration opens in Phase 10",
    body: "Individual session registration and seat selection are scheduled for the next development phase. The link below is pre-wired to support direct session preselection once enabled.",
    futureRoutePrefix: "/speaker-session/register",
    phaseNote:
      "No registration has been submitted, saved, or used to reserve a seat.",
  },
  registration: {
    submissionEnabled: false,
    availabilityLabel: "Frontend preview · Not live",
    demoIdPrefix: "DEMO-SS-",
    allowMultipleSessions: false,
    academicYears: [
      "1st Year",
      "2nd Year",
      "3rd Year",
      "4th Year",
      "Postgraduate",
      "Other",
    ],
    collectPrn: false,
    requirePrn: false,
    prnLabel: "PRN / Student ID",
    prnPlaceholder: "e.g. 1032240000",
    collectDepartment: false,
    requireDepartment: false,
    departmentLabel: "Department",
    departmentPlaceholder: "e.g. School of Computer Engineering",
    eyebrow: "Session pass preview",
    heading: "Reserve a preview seat.",
    subtitle:
      "Pick one provisional talk, workshop, or fireside chat and test the three-step registration flow. All details remain strictly in browser memory.",
    steps: [
      {
        number: 1,
        code: "STEP 01",
        label: "Select session",
        shortLabel: "Session",
        title: "Choose your session",
        description:
          "Filter by day or speaker and select one available session. You can switch your selection anytime before confirmation.",
        guidance: [
          "Sessions opened via a direct link (?session=) are validated and preselected automatically.",
          "Official seat caps and multi-session registration rules will be confirmed before launch.",
        ],
      },
      {
        number: 2,
        code: "STEP 02",
        label: "Your details",
        shortLabel: "Details",
        title: "Participant information",
        description:
          "Enter your academic and contact details for this individual session registration preview.",
        guidance: [
          "Optional PRN and Department fields stay disabled in config/speaker-session.ts until required.",
          "Only minimal contact fields are requested — nothing is stored in cookies or browser storage.",
        ],
      },
      {
        number: 3,
        code: "STEP 03",
        label: "Review & consent",
        shortLabel: "Confirm",
        title: "Review & confirm preview",
        description:
          "Verify your selected session and participant details, acknowledge the preview notices, and generate a demo ID.",
        guidance: [
          "Use Edit links to update either your chosen session or participant info without losing progress.",
          "Your DEMO-SS-XXXX identifier is a browser-generated preview value, not an official ticket.",
        ],
      },
    ],
    consents: {
      rulesLabel:
        "I have reviewed the provisional session details, timings, and participation guidelines.",
      conductLabel:
        "I agree to uphold the GDG on Campus Code of Conduct and respect speakers and attendees.",
      demoConsentLabel:
        "I understand this is a frontend-only demonstration: no seat is reserved and no data is submitted or saved.",
      demoNotice:
        "Frontend demonstration only. No backend service, database, email delivery, or seat reservation system is connected. Participant details stay purely in browser memory.",
    },
    confirmation: {
      eyebrow: "Session preview complete",
      title: "Demo pass generated.",
      description:
        "All three steps passed client-side validation. Below is your browser-generated preview reference for the selected session.",
      disclaimer:
        "Important: This DEMO-SS identifier is strictly for frontend demonstration. No data was transmitted or stored, and no official seat has been reserved at Devolution '27.",
      copyLabel: "Copy demo ID",
      copiedLabel: "Copied",
      viewSessionLabel: "View session details",
      browseSessionsLabel: "Browse other sessions",
      homeLabel: "Return to homepage",
      restartLabel: "Preview another session",
    },
    media: {
      sidePhoto: {
        src: "/gdg-mitwpu/public/events/embark/photo-1.jpg",
        alt: "Panel discussion on stage at a GDG MIT-WPU event (temporary archive photo)",
        caption: "Main auditorium stage preview (temp asset)",
        objectPosition: "object-[50%_38%]",
        isTemporaryAsset: true,
      },
    },
  },
  cta: {
    eyebrow: "Save the dates",
    line1: "Good questions",
    line2: "deserve a room.",
    description:
      "Explore the full provisional agenda, bookmark the talks that match your craft, and be ready when session registration opens.",
    registerLabel: "Register for a session",
    exploreLabel: "Browse all sessions",
    footnote:
      "Provisional preview · Official speaker announcements, portraits, and session registration will launch prior to Devolution '27.",
  },
  media: {
    heroStagePhoto: {
      src: "/gdg-mitwpu/public/events/embark/photo-1.jpg",
      alt: "On-stage panel discussion at a GDG MIT-WPU event (temporary archive photo)",
      caption: "Main auditorium panel staging · temporary preview image",
      objectPosition: "object-[50%_38%]",
      isTemporaryAsset: true,
    },
    introAuditoriumPhoto: {
      src: "/gdg-mitwpu/public/assets/gallery/DSC08770.JPG",
      alt: "Audience gathered inside the auditorium during a technical event (temporary GDG MIT-WPU photo)",
      caption: "Previous campus audience & Q&A energy (temp preview)",
      objectPosition: "object-[50%_35%]",
      isTemporaryAsset: true,
    },
    introSpeakerBannerPhoto: {
      src: "/gdg-mitwpu/public/events/devolution/photo-3.jpg",
      alt: "Technical session staging in front of the GDG on Campus MIT-WPU banner (temporary event photo)",
      caption: "Devolution archive staging environment (temp preview)",
      objectPosition: "object-[50%_28%]",
      isTemporaryAsset: true,
    },
    ctaBackdrop: {
      src: "/gdg-mitwpu/public/assets/bg.jpeg",
      alt: "Dark monochrome geometric architectural backdrop",
      objectPosition: "object-bottom",
      isTemporaryAsset: true,
    },
  },
  speakers: [
    {
      id: "spk-kavya-menon",
      slug: "kavya-menon",
      fullName: "Kavya Menon",
      initials: "KM",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Kavya Menon",
      isPortraitPlaceholder: true,
      designation: "Staff ML Systems Engineer (Sample)",
      company: "Example AI Labs · Provisional",
      location: "Bengaluru, India",
      shortBio:
        "Builds evaluation harnesses, low-latency retrieval pipelines, and safety guardrails for production language models.",
      detailedBio: [
        "This provisional profile represents a senior machine-learning systems practitioner focused on bridging research prototypes and dependable production services.",
        "Her sample sessions cover deterministic evals, latency budgets, citation grounding, and practical failure analysis when deploying multimodal AI products to real users.",
      ],
      expertise: ["AI & ML", "Agentic AI", "Evaluation"],
      sessionIds: ["ses-production-ai", "ses-agentic-workflows"],
      accent: "blue",
      featured: true,
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        githubUrl: "https://github.com",
        websiteUrl: "https://example.com",
        isPlaceholder: true,
      },
    },
    {
      id: "spk-siddharth-rao",
      slug: "siddharth-rao",
      fullName: "Siddharth Rao",
      initials: "SR",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Siddharth Rao",
      isPortraitPlaceholder: true,
      designation: "Principal Backend Architect (Sample)",
      company: "Northstar Cloud · Provisional",
      location: "Pune, India",
      shortBio:
        "Focuses on fault-tolerant API gateways, observability pipelines, and zero-downtime migrations across multi-region services.",
      detailedBio: [
        "A fictional placeholder profile illustrating our cloud-native and backend engineering speaker slot.",
        "He shares war stories from high-traffic rollouts, SLO burn-rate alerting, and pragmatic ways student teams can adopt resilience patterns early without over-engineering.",
      ],
      expertise: ["Cloud & DevOps", "Backend Engineering", "Distributed Systems"],
      sessionIds: ["ses-resilient-cloud", "ses-opening-keynote"],
      accent: "red",
      featured: true,
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        githubUrl: "https://github.com",
        isPlaceholder: true,
      },
    },
    {
      id: "spk-ananya-kulkarni",
      slug: "ananya-kulkarni",
      fullName: "Ananya Kulkarni",
      initials: "AK",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Ananya Kulkarni",
      isPortraitPlaceholder: true,
      designation: "Lead Security Engineer (Sample)",
      company: "Veritas Systems · Provisional",
      location: "Hyderabad, India",
      shortBio:
        "Works on software supply-chain integrity, passkey adoption, and pragmatic threat modeling for fast-shipping engineering teams.",
      detailedBio: [
        "This sample speaker represents our cybersecurity track practitioner lineup.",
        "Her talk unpacks realistic developer mistakes — leaked credentials, overly permissive IAM roles, and unverified dependencies — with hands-on guardrails anyone can add in ten minutes.",
      ],
      expertise: ["Cybersecurity", "Backend Engineering"],
      sessionIds: ["ses-zero-trust-apps"],
      accent: "yellow",
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        githubUrl: "https://github.com",
        isPlaceholder: true,
      },
    },
    {
      id: "spk-devansh-patel",
      slug: "devansh-patel",
      fullName: "Devansh Patel",
      initials: "DP",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Devansh Patel",
      isPortraitPlaceholder: true,
      designation: "Engineering Manager, Platform (Sample)",
      company: "Kestrel Tech · Provisional",
      location: "Mumbai, India",
      shortBio:
        "Leads developer-productivity and frontend-platform groups helping product squads ship fast, accessible web software.",
      detailedBio: [
        "Placeholder profile for our hands-on workshop and platform engineering speaker.",
        "Devansh specializes in Core Web Vitals profiling, bundle analysis, build-system caching, and turning vague performance complaints into concrete flamegraph fixes.",
      ],
      expertise: ["Cloud & DevOps", "Career Development"],
      sessionIds: ["ses-web-perf-lab"],
      accent: "green",
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        websiteUrl: "https://example.com",
        isPlaceholder: true,
      },
    },
    {
      id: "spk-meghna-iyer",
      slug: "meghna-iyer",
      fullName: "Meghna Iyer",
      initials: "MI",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Meghna Iyer",
      isPortraitPlaceholder: true,
      designation: "Staff Distributed Systems Engineer (Sample)",
      company: "Meridian Data · Provisional",
      location: "Bengaluru, India",
      shortBio:
        "Designs consensus queues, replication engines, and backpressure controls that keep event streams predictable during surges.",
      detailedBio: [
        "Fictional placeholder profile representing the distributed systems track.",
        "Meghna breaks down idempotency, retry storms, dead-letter queues, and how small mental models save engineers from 3 a.m. cascading failures.",
      ],
      expertise: ["Distributed Systems", "Backend Engineering"],
      sessionIds: ["ses-distributed-failure"],
      accent: "red",
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        githubUrl: "https://github.com",
        isPlaceholder: true,
      },
    },
    {
      id: "spk-rohan-desai",
      slug: "rohan-desai",
      fullName: "Rohan Desai",
      initials: "RD",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Rohan Desai",
      isPortraitPlaceholder: true,
      designation: "Applied AI Product Lead (Sample)",
      company: "Canvas Studio · Provisional",
      location: "Pune, India",
      shortBio:
        "Pairs human-centered interface design with reliable tool-calling agents for research and developer productivity workflows.",
      detailedBio: [
        "Sample profile representing cross-disciplinary product and Agentic AI expertise.",
        "He focuses on keeping humans in the loop, designing clear undo/review states, and measuring task completion instead of demo-day theatrics.",
      ],
      expertise: ["Agentic AI", "AI & ML"],
      sessionIds: ["ses-agentic-workflows"],
      accent: "blue",
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        websiteUrl: "https://example.com",
        isPlaceholder: true,
      },
    },
    {
      id: "spk-tanvi-joshi",
      slug: "tanvi-joshi",
      fullName: "Tanvi Joshi",
      initials: "TJ",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Tanvi Joshi",
      isPortraitPlaceholder: true,
      designation: "Senior Engineering Recruiter (Sample)",
      company: "Beacon Collective · Provisional",
      location: "Pune, India",
      shortBio:
        "Advises early-career engineers and hiring panels on structured technical portfolios, internship interviews, and clear storytelling.",
      detailedBio: [
        "Placeholder profile for the Day 1 career-readiness fireside chat and Day 2 Job Fair bridge.",
        "Tanvi translates what hiring managers actually look for when reviewing GitHub repositories, hackathon demos, and first-year resumes.",
      ],
      expertise: ["Career Development"],
      sessionIds: ["ses-career-fireside"],
      accent: "green",
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        isPlaceholder: true,
      },
    },
    {
      id: "spk-nikhil-bhatt",
      slug: "nikhil-bhatt",
      fullName: "Nikhil Bhatt",
      initials: "NB",
      portraitUrl: "",
      portraitAlt: "Portrait slot for provisional speaker Nikhil Bhatt",
      isPortraitPlaceholder: true,
      designation: "Open-Source Maintainer & SRE (Sample)",
      company: "Independent / Community · Provisional",
      location: "Ahmedabad, India",
      shortBio:
        "Maintains developer diagnostics utilities and speaks regularly on calm on-call culture, observability, and shipping open tools.",
      detailedBio: [
        "Fictional community speaker profile contributing to the opening panel discussion.",
        "He advocates for readable documentation, reproducible bug reports, and making first-time open-source contributions genuinely welcoming for students.",
      ],
      expertise: ["Cloud & DevOps", "Distributed Systems", "Career Development"],
      sessionIds: ["ses-opening-keynote"],
      accent: "yellow",
      isProvisional: true,
      socials: {
        linkedinUrl: "https://linkedin.com",
        githubUrl: "https://github.com",
        isPlaceholder: true,
      },
    },
  ],
  sessions: [
    {
      id: "ses-opening-keynote",
      slug: "opening-keynote-and-practitioner-panel",
      code: "SS-01",
      title: "Opening keynote: engineering for real constraints",
      shortDescription:
        "Setting the Devolution '27 agenda with a candid keynote and short practitioner conversation on shipping dependable software.",
      detailedDescription: [
        "Aligned directly with the homepage Day 1 opening ceremony, this keynote frames why Devolution '27 prioritizes working prototypes, honest technical trade-offs, and calm engineering craft over flashy hype.",
        "The closing segment invites two sample practitioners on stage to dissect how their teams balance velocity, reliability, and learning inside real engineering organizations.",
      ],
      speakerIds: ["spk-siddharth-rao", "spk-nikhil-bhatt"],
      category: "Distributed Systems",
      format: "Panel discussion",
      dayId: "day-1",
      dayLabel: "Day 1",
      date: DAY1_DATE,
      startTime: "09:30",
      endTime: "10:30",
      duration: "60m",
      venue: "MIT-WPU Main Auditorium",
      topics: ["Engineering Culture", "Trade-offs", "Production Readiness"],
      intendedAudience: "All Devolution '27 attendees, students, and mentors.",
      learningOutcomes: [
        "Understand how experienced teams scope ambiguous problems under tight deadlines.",
        "Spot common failure modes between hackathon demos and production systems.",
        "Pick sessions and Hackathon tracks tailored to your engineering goals.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=opening-keynote-and-practitioner-panel",
      accent: "yellow",
      isProvisional: true,
      scheduleEntryId: "d1-opening",
    },
    {
      id: "ses-production-ai",
      slug: "production-ai-systems-and-evaluation",
      code: "SS-02",
      title: "Production AI systems & evaluation",
      shortDescription:
        "Latency budgets, deterministic evals, citation grounding, and guardrails when shipping AI products to real users.",
      detailedDescription: [
        "Getting a language-model prototype to work once on stage takes an afternoon; getting it to behave reliably across messy user inputs takes disciplined evaluation.",
        "This technical talk walks through building repeatable eval suites, catching silent regressions, keeping p95 latency practical, and deciding when deterministic code beats calling a model.",
      ],
      speakerIds: ["spk-kavya-menon"],
      category: "AI & ML",
      format: "Technical talk",
      dayId: "day-1",
      dayLabel: "Day 1",
      date: DAY1_DATE,
      startTime: "10:45",
      endTime: "11:45",
      duration: "60m",
      venue: "MIT-WPU Main Auditorium",
      topics: ["LLMs", "Evaluation", "RAG Grounding", "Latency"],
      intendedAudience: "Developers, ML students, and Hackathon AI track teams.",
      prerequisites: "Basic familiarity with REST APIs and Python or TypeScript.",
      learningOutcomes: [
        "Design a lightweight offline eval harness before touching production prompts.",
        "Measure retrieval quality separately from generation phrasing.",
        "Apply abstention and fallback paths for unsupported user queries.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=production-ai-systems-and-evaluation",
      accent: "blue",
      isProvisional: true,
      scheduleEntryId: "d1-talk-ai",
    },
    {
      id: "ses-resilient-cloud",
      slug: "designing-resilient-cloud-native-backends",
      code: "SS-03",
      title: "Designing resilient cloud-native backends",
      shortDescription:
        "Real-world patterns for observability, zero-downtime deploys, and cost-aware scaling with open Q&A.",
      detailedDescription: [
        "Modern cloud platforms make it easy to spin up dozens of containers — and just as easy to create confusing failure cascades or surprise bills.",
        "Walk through practical telemetry setup, graceful shutdown handling, circuit breakers, and simple deployment pipelines suitable for both student teams and production backends.",
      ],
      speakerIds: ["spk-siddharth-rao"],
      category: "Cloud & DevOps",
      format: "Technical talk",
      dayId: "day-1",
      dayLabel: "Day 1",
      date: DAY1_DATE,
      startTime: "12:00",
      endTime: "12:45",
      duration: "45m",
      venue: "Seminar Hall A · Academic Complex",
      topics: ["Observability", "OpenTelemetry", "Kubernetes", "Reliability"],
      intendedAudience: "Backend engineers and Cloud & DevOps track participants.",
      learningOutcomes: [
        "Instrument API endpoints with actionable traces instead of noisy logs.",
        "Choose rolling vs. canary deploy strategies proportional to team size.",
        "Identify idle resource costs before they compound.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=designing-resilient-cloud-native-backends",
      accent: "red",
      isProvisional: true,
      scheduleEntryId: "d1-talk-cloud",
    },
    {
      id: "ses-web-perf-lab",
      slug: "hands-on-web-performance-and-tooling-lab",
      code: "SS-04",
      title: "Hands-on lab: modern web performance & tooling",
      shortDescription:
        "Bring a laptop to profile real rendering bottlenecks, trim JavaScript cost, and tighten Core Web Vitals.",
      detailedDescription: [
        "An interactive lab matching the homepage Day 1 afternoon workshop slot. Instead of listing abstract tips, participants inspect a deliberately sluggish sample app inside Chrome DevTools and fix bottlenecks live.",
        "Topics cover layout shifts, image optimization, main-thread blocking scripts, React re-render hotspots, and fast local build workflows.",
      ],
      speakerIds: ["spk-devansh-patel"],
      category: "Cloud & DevOps",
      format: "Workshop",
      dayId: "day-1",
      dayLabel: "Day 1",
      date: DAY1_DATE,
      startTime: "13:45",
      endTime: "15:00",
      duration: "75m",
      venue: "Computer Lab 02 · Engineering Block",
      topics: ["Core Web Vitals", "DevTools", "React", "Build Speed"],
      intendedAudience: "Frontend developers and full-stack students with laptops.",
      prerequisites: "Laptop with Node.js/Bun and Chromium DevTools installed.",
      learningOutcomes: [
        "Diagnose LCP, INP, and CLS issues using trace recordings.",
        "Eliminate unnecessary bundle weight and hydration delays.",
        "Adopt repeatable performance checks inside CI.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=hands-on-web-performance-and-tooling-lab",
      accent: "green",
      isProvisional: true,
      scheduleEntryId: "d1-workshop",
    },
    {
      id: "ses-agentic-workflows",
      slug: "agentic-ai-workflows-with-humans-in-the-loop",
      code: "SS-05",
      title: "Agentic AI workflows with humans in the loop",
      shortDescription:
        "Practical patterns for tool-calling agents that stay transparent, reversible, and trustworthy in real products.",
      detailedDescription: [
        "Autonomous loops look exciting in short clips, yet users quickly lose trust when an agent silently mutates data or stalls in a retry cycle.",
        "This joint session contrasts unbounded autonomy against structured workflow graphs with explicit checkpoints, clear tool permissions, and graceful human takeover.",
      ],
      speakerIds: ["spk-rohan-desai", "spk-kavya-menon"],
      category: "Agentic AI",
      format: "Technical talk",
      dayId: "day-1",
      dayLabel: "Day 1",
      date: DAY1_DATE,
      startTime: "11:00",
      endTime: "11:45",
      duration: "45m",
      venue: "Seminar Hall B · Academic Complex",
      topics: ["Tool Calling", "Agent UX", "Guardrails", "State Machines"],
      intendedAudience: "AI builders, product designers, and Hackathon teams.",
      learningOutcomes: [
        "Decide where deterministic workflows outperform open-ended agents.",
        "Design safe approval and undo UX for irreversible tool actions.",
        "Cap token spend, loop iterations, and timeout budgets cleanly.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=agentic-ai-workflows-with-humans-in-the-loop",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "ses-zero-trust-apps",
      slug: "practical-appsec-and-supply-chain-hygiene",
      code: "SS-06",
      title: "Practical AppSec & supply-chain hygiene",
      shortDescription:
        "Close the gap between fast student shipping and safe defaults: secret scanning, passkeys, and dependency verification.",
      detailedDescription: [
        "Security often gets postponed until after demo day — leaving API keys exposed in Git history or auth flows vulnerable to trivial bypasses.",
        "Learn a pragmatic checklist covering local secret hooks, strict server-side authorization checks, passkey/WebAuthn basics, and pinning/auditing open-source packages.",
      ],
      speakerIds: ["spk-ananya-kulkarni"],
      category: "Cybersecurity",
      format: "Technical talk",
      dayId: "day-1",
      dayLabel: "Day 1",
      date: DAY1_DATE,
      startTime: "12:15",
      endTime: "13:00",
      duration: "45m",
      venue: "Seminar Hall B · Academic Complex",
      topics: ["AppSec", "WebAuthn", "Supply Chain", "OWASP"],
      intendedAudience: "Full-stack developers and Cybersecurity track builders.",
      learningOutcomes: [
        "Block accidental credential commits locally before pushing to GitHub.",
        "Threat-model an API endpoint in under ten minutes.",
        "Spot risky transitive dependencies and unverified build scripts.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=practical-appsec-and-supply-chain-hygiene",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "ses-distributed-failure",
      slug: "when-distributed-systems-fail-quietly",
      code: "SS-07",
      title: "When distributed systems fail quietly",
      shortDescription:
        "Idempotency, retry storms, partial outages, and backpressure explained with crisp visual failure scenarios.",
      detailedDescription: [
        "The hardest backend bugs rarely crash a server outright; they slow down queues, duplicate writes, or cascade retries until healthy nodes fall over too.",
        "Using concrete whiteboard diagrams, this session unpacks timeouts, exponential backoff with jitter, dead-letter queues, and safe schema changes.",
      ],
      speakerIds: ["spk-meghna-iyer"],
      category: "Backend Engineering",
      format: "Technical talk",
      dayId: "day-2",
      dayLabel: "Day 2",
      date: DAY2_DATE,
      startTime: "11:00",
      endTime: "11:45",
      duration: "45m",
      venue: "Seminar Hall A · Academic Complex",
      topics: ["Idempotency", "Queues", "Backpressure", "Databases"],
      intendedAudience: "Intermediate backend developers and systems enthusiasts.",
      learningOutcomes: [
        "Design retry-safe API writes using idempotency keys.",
        "Prevent thundering-herd retries during downstream hiccups.",
        "Monitor queue lag and saturation before users report errors.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=when-distributed-systems-fail-quietly",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "ses-career-fireside",
      slug: "portfolios-interviews-and-first-engineering-roles",
      code: "SS-08",
      title: "Portfolios, interviews & first engineering roles",
      shortDescription:
        "An honest fireside chat bridging student projects, open-source work, and conversations with hiring managers.",
      detailedDescription: [
        "Timed to complement Day 2 Job Fair conversations, this informal Q&A strips away resume myths and focuses on concrete signals recruiters and engineers remember.",
        "Expect practical advice on README clarity, walking through technical trade-offs during live demos, and asking sharp questions back to interviewers.",
      ],
      speakerIds: ["spk-tanvi-joshi"],
      category: "Career Development",
      format: "Fireside chat",
      dayId: "day-2",
      dayLabel: "Day 2",
      date: DAY2_DATE,
      startTime: "13:15",
      endTime: "14:00",
      duration: "45m",
      venue: "Main Auditorium · MIT-WPU",
      topics: ["Portfolios", "Internships", "Interviews", "Networking"],
      intendedAudience: "Students attending Day 2 Job Fair and early-career builders.",
      learningOutcomes: [
        "Turn a Hackathon project into a recruiter-ready technical case study.",
        "Frame engineering decisions clearly in 3-minute portfolio walkthroughs.",
        "Prepare thoughtful questions for hiring engineers at booth chats.",
      ],
      registrationAvailable: true,
      registrationStatusLabel: "Open (preview)",
      futureRegisterHref: "/speaker-session/register?session=portfolios-interviews-and-first-engineering-roles",
      accent: "green",
      isProvisional: true,
    },
  ],
};

export function getSpeakerBySlug(slug: string): SpeakerProfile | undefined {
  return SPEAKER_SESSION_CONFIG.speakers.find((s) => s.slug === slug);
}

export function getSessionBySlug(slug: string): SessionItem | undefined {
  return SPEAKER_SESSION_CONFIG.sessions.find((s) => s.slug === slug);
}

export function getSpeakersForSession(session: SessionItem): SpeakerProfile[] {
  return session.speakerIds
    .map((id) => SPEAKER_SESSION_CONFIG.speakers.find((s) => s.id === id))
    .filter((s): s is SpeakerProfile => Boolean(s));
}

export function getSessionsForSpeaker(speaker: SpeakerProfile): SessionItem[] {
  return speaker.sessionIds
    .map((id) => SPEAKER_SESSION_CONFIG.sessions.find((s) => s.id === id))
    .filter((s): s is SessionItem => Boolean(s));
}

export function getAllSpeakerSessionSlugs(): string[] {
  return [
    ...SPEAKER_SESSION_CONFIG.sessions.map((s) => s.slug),
    ...SPEAKER_SESSION_CONFIG.speakers.map((s) => s.slug),
  ];
}
