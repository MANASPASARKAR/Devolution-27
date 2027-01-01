import { SITE_CONFIG } from "@/config/site";

export type AccentColor = "blue" | "red" | "yellow" | "green";

export type TrackArtworkKey =
  | "ai-ml"
  | "cloud-devops"
  | "cybersecurity"
  | "open-innovation";

export interface HackathonMediaRef {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  isTemporaryAsset: boolean;
}

export interface HackathonSubnavItem {
  id: string;
  label: string;
  href: string;
}

export interface HackathonHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
  accent: AccentColor;
  isProvisional?: boolean;
}

export interface HackathonTrack {
  id: string;
  index: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  technologies: string[];
  exampleChallenges: string[];
  artworkKey: TrackArtworkKey;
  /** Optional configurable image overriding or pairing with the SVG schematic. */
  imageUrl?: string;
  imageAlt?: string;
  isTemporaryImage?: boolean;
  relatedProblemIds: string[];
  accent: AccentColor;
  status: "Provisional" | "Confirmed";
}

export interface ProblemStatement {
  id: string;
  code: string;
  title: string;
  trackId: string;
  difficulty: "Core" | "Advanced" | "Open";
  summary: string;
  description: string;
  expectedOutcome: string;
  constraints: string[];
  /** Optional link to an official downloadable PDF/brief when published. */
  documentUrl?: string;
  documentLabel?: string;
  accent: AccentColor;
  status: "Provisional" | "Confirmed";
}

export interface TimelinePhase {
  id: string;
  step: string;
  tMark: string;
  group: "pre-event" | "sprint" | "evaluation";
  phase: string;
  date: string;
  timeWindow: string;
  venue: string;
  description: string;
  accent: AccentColor;
  isProvisional?: boolean;
}

export interface GuidelineGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  status: "Provisional" | "TBA" | "Confirmed";
  items: string[];
  accent: AccentColor;
}

export interface JudgingCriterion {
  id: string;
  index: string;
  title: string;
  weight: number;
  summary: string;
  signals: string[];
  accent: AccentColor;
}

export interface RewardItem {
  id: string;
  rankLabel: string;
  category: string;
  title: string;
  amount: string;
  description: string;
  perks: string[];
  accent: AccentColor;
  tier: "podium" | "special" | "benefit";
  isProvisional: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface RegistrationStepConfig {
  number: 1 | 2 | 3 | 4;
  code: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  guidance: string[];
}

export interface RegistrationConfig {
  /** Whether registration is currently accepting real submissions. */
  submissionEnabled: boolean;
  /** Quiet status label shown in the registration header. */
  availabilityLabel: string;
  /** Prefix used when generating client-side demo confirmation IDs. */
  demoIdPrefix: string;
  /** Whether team size rules have been officially confirmed by organizers. */
  teamSizeConfirmed: boolean;
  /** Configurable allowed team sizes (including the team leader). */
  minTeamSize: number;
  maxTeamSize: number;
  defaultTeamSize: number;
  /** Explicitly states whether the leader counts toward teamSize. */
  teamSizeIncludesLeader: boolean;
  /** Label shown alongside the configurable team size selector. */
  teamSizeNote: string;
  /** Provisional academic year choices. */
  academicYears: string[];
  /** Registration fee text until official pricing is announced. */
  registrationFee: string;
  /** Toggle visibility and requirement for PRN / Student ID (disabled by default). */
  collectPrn: boolean;
  requirePrn: boolean;
  prnLabel: string;
  prnPlaceholder: string;
  /** Toggle visibility and requirement for Department (disabled by default). */
  collectDepartment: boolean;
  requireDepartment: boolean;
  departmentLabel: string;
  departmentPlaceholder: string;
  /** Team-level GitHub profile or repository URL (enabled optional by default). */
  collectTeamGithub: boolean;
  requireTeamGithub: boolean;
  teamGithubLabel: string;
  teamGithubPlaceholder: string;
  teamGithubHint: string;
  /** Optional individual GitHub URLs per participant (disabled by default). */
  collectMemberGithub: boolean;
  requireMemberGithub: boolean;
  eyebrow: string;
  heading: string;
  subtitle: string;
  eligibilitySummary: string[];
  steps: RegistrationStepConfig[];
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
    returnHackathonLabel: string;
    returnHomeLabel: string;
    restartLabel: string;
  };
  media: {
    sidePhoto: HackathonMediaRef;
  };
}

export interface HackathonConfig {
  dataStatus: "provisional" | "confirmed";
  event: {
    brand: string;
    organizer: string;
    institution: string;
    edition: string;
    title: string;
    heroLines: [string, string, string];
    themeName: string;
    themeTagline: string;
    subtitle: string;
    description: string;
    statusBadge: string;
    date: string;
    duration: string;
    venue: string;
    venueDetail: string;
    teamSizeSummary: string;
    mode: string;
    registrationFee: string;
    contactEmail: string;
  };
  media: {
    heroPhoto: HackathonMediaRef;
    introPrimaryPhoto: HackathonMediaRef;
    introSecondaryPhoto: HackathonMediaRef;
    ctaBackdrop: HackathonMediaRef;
  };
  subnav: HackathonSubnavItem[];
  about: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    scrollStatement: string;
    lead: string;
    paragraphs: string[];
    expectedDeliverables: string[];
    pillars: Array<{
      number: string;
      title: string;
      description: string;
      accent: AccentColor;
    }>;
  };
  highlights: HackathonHighlight[];
  tracksSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  tracksNotice: string;
  tracks: HackathonTrack[];
  problemsSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  problems: ProblemStatement[];
  prizesSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    poolDisplay: string;
    poolLabel: string;
    notice: string;
  };
  prizesNotice: string;
  rewards: RewardItem[];
  rulesSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  guidelinesNotice: string;
  guidelines: GuidelineGroup[];
  timelineSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  timelineNotice: string;
  timeline: TimelinePhase[];
  judgingSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
    notice: string;
  };
  judgingCriteria: JudgingCriterion[];
  faqSection: {
    chapterIndex: string;
    eyebrow: string;
    heading: string;
    description: string;
  };
  faqs: FaqItem[];
  cta: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    footnote: string;
  };
  registration: RegistrationConfig;
}

/**
 * Centralized Hackathon content, media references, and provisional rules.
 * Reuses SITE_CONFIG for event dates, venue, and contact consistency across routes.
 * Swap temporary media paths and provisional labels here without editing components.
 */
export const hackathonConfig: HackathonConfig = {
  dataStatus: "provisional",
  event: {
    brand: SITE_CONFIG.edition.name,
    organizer: SITE_CONFIG.organizer.name,
    institution: `${SITE_CONFIG.organizer.institution}, Pune`,
    edition: "Flagship Build Sprint · 2027",
    title: "Hackathon",
    heroLines: ["Build.", "Break.", "Ship."],
    themeName: "Systems That Serve",
    themeTagline:
      "Practical software engineered for real campus, civic, and developer bottlenecks.",
    subtitle: "24 hours of focused engineering at MIT-WPU, Pune.",
    description:
      "The flagship build sprint of Devolution '27 by GDG on Campus, MIT-WPU. Assemble a cross-functional team, scope an honest technical problem, build a working prototype with mentor reviews, and demo live before practitioners.",
    statusBadge: "Provisional blueprint · Official details pending confirmation",
    date: SITE_CONFIG.event.datesLabel,
    duration: "24 Hours (provisional)",
    venue: SITE_CONFIG.event.venueShort,
    venueDetail: "Hackathon Arena · Innovation Hall (exact room TBA)",
    teamSizeSummary: "2–4 Members (configurable)",
    mode: "On-campus · In-person (TBA)",
    registrationFee: "Free · TBA",
    contactEmail: SITE_CONFIG.contact.email,
  },
  media: {
    heroPhoto: {
      src: "/gdg-mitwpu/public/assets/gallery/DSC07386.JPG",
      alt: "Student developers collaborating and debugging over laptops inside a campus lab (temporary GDG MIT-WPU photo)",
      caption: "Build floor mentoring & architecture check-ins",
      objectPosition: "object-[50%_28%]",
      isTemporaryAsset: true,
    },
    introPrimaryPhoto: {
      src: "/gdg-mitwpu/public/events/embark/photo-3.jpg",
      alt: "Hackathon team building and testing code together on laptops in the auditorium (temporary GDG MIT-WPU photo)",
      caption: "Rapid prototyping & live debugging at team tables",
      objectPosition: "object-[50%_30%]",
      isTemporaryAsset: true,
    },
    introSecondaryPhoto: {
      src: "/gdg-mitwpu/public/events/devolution/photo-1.jpg",
      alt: "Devolution student cohort gathered on campus steps (temporary GDG MIT-WPU photo)",
      caption: "Previous edition community & organizing cohort",
      objectPosition: "object-[50%_40%]",
      isTemporaryAsset: true,
    },
    ctaBackdrop: {
      src: "/gdg-mitwpu/public/assets/bg.jpeg",
      alt: "Dark monochrome geometric architectural backdrop",
      objectPosition: "object-bottom",
      isTemporaryAsset: true,
    },
  },
  subnav: [
    { id: "overview", label: "Overview", href: "#overview" },
    { id: "tracks", label: "Tracks", href: "#tracks" },
    { id: "problems", label: "Problems", href: "#problems" },
    { id: "prizes", label: "Prizes", href: "#prizes" },
    { id: "rules", label: "Rules", href: "#rules" },
    { id: "timeline", label: "Timeline", href: "#timeline" },
    { id: "judging", label: "Judging", href: "#judging" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ],
  about: {
    chapterIndex: "01",
    eyebrow: "Theme & introduction",
    heading: "Designed for builders who ship, not just pitch.",
    scrollStatement:
      "Twenty-four focused hours where rough ideas get scoped, architected, tested, and demonstrated as working software.",
    lead: "Devolution '27 Hackathon centers on the provisional theme Systems That Serve — rewarding teams that trade buzzwords for dependable engineering, clear trade-offs, and measurable user utility.",
    paragraphs: [
      "Hosted on campus by GDG on Campus MIT-WPU alongside Day 1 talks and Day 2 campus hiring conversations, the sprint puts developers, designers, and systems thinkers in the same room with active mentors and structured technical checkpoints.",
      "Every team is expected to leave with a runnable repository, reproducible setup instructions, and a live demonstration showing how the prototype handles realistic inputs and edge cases. Final rules, problem statements, and overnight venue guidelines will be confirmed before registration opens.",
    ],
    expectedDeliverables: [
      "Public or jury-accessible Git repository with commit history",
      "Working deployed prototype or reproducible local live demo",
      "Concise README covering architecture, stack & known limits",
      "3–5 minute stage or table demo focused on real engineering",
    ],
    pillars: [
      {
        number: "01",
        title: "Working prototypes first",
        description:
          "Functional software, clean system boundaries, and honest trade-offs always outweigh static slide decks.",
        accent: "blue",
      },
      {
        number: "02",
        title: "Balanced team craft",
        description:
          "Pair backend, frontend, ML, security, and interface design skills inside tight, collaborative student teams.",
        accent: "red",
      },
      {
        number: "03",
        title: "Mentor-reviewed progress",
        description:
          "Structured architecture and mid-sprint check-ins help teams de-risk scope early and sharpen final demos.",
        accent: "green",
      },
    ],
  },
  highlights: [
    {
      id: "date",
      label: "Event dates",
      value: SITE_CONFIG.event.datesLabel,
      detail: "Synced with homepage provisional schedule",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "duration",
      label: "Sprint window",
      value: "24 Hours",
      detail: "Kickoff Day 1 afternoon · freeze Day 2 morning",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "venue",
      label: "Campus venue",
      value: "MIT-WPU",
      detail: "Kothrud, Pune · Innovation Hall room TBA",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "team-size",
      label: "Team size",
      value: "2–4",
      detail: "Configurable range pending final rulebook",
      accent: "green",
      isProvisional: true,
    },
  ],
  tracksSection: {
    chapterIndex: "02",
    eyebrow: "Tracks & domains",
    heading: "Four engineering lanes, built for depth.",
    description:
      "Select a track to inspect its technical scope, representative stack, example engineering challenges, and linked provisional problem statements.",
    notice:
      "Provisional track lineup — domains, partner sponsorships, and final briefs will be confirmed before kickoff.",
  },
  tracksNotice:
    "The domains below are provisional placeholders to outline potential themes. Official hackathon tracks and problem statements will be announced before registration opens.",
  tracks: [
    {
      id: "ai-ml",
      index: "01",
      code: "TRK-AI",
      title: "Artificial Intelligence & Machine Learning",
      shortTitle: "AI & ML",
      tagline: "Grounded inference, evaluation pipelines, and applied ML",
      description:
        "Design intelligent systems that earn trust in the real world. Focus on deterministic evaluation, latency budgets, citation-backed retrieval, vision models, or edge inference solving concrete student, accessibility, or civic needs.",
      focusAreas: ["Applied ML", "Evaluation", "Multimodal AI"],
      technologies: [
        "Python",
        "PyTorch",
        "Vertex AI / Gemini API",
        "ONNX Runtime",
        "Vector Search",
        "FastAPI",
      ],
      exampleChallenges: [
        "Low-latency lecture & lab note retrieval grounded in verified syllabus sources",
        "Offline-friendly accessibility tooling converting visual signage or math into speech",
        "Automated regression harness that catches hallucinations before deployment",
      ],
      artworkKey: "ai-ml",
      imageUrl: "/gdg-mitwpu/public/events/other-events/photo-3.jpg",
      imageAlt:
        "Workshop display illustrating structured AI prompting techniques (temporary GDG MIT-WPU image)",
      isTemporaryImage: true,
      relatedProblemIds: ["ps-ai-01", "ps-ai-02"],
      accent: "blue",
      status: "Provisional",
    },
    {
      id: "cloud-devops",
      index: "02",
      code: "TRK-CLD",
      title: "Cloud Computing & DevOps",
      shortTitle: "Cloud & DevOps",
      tagline: "Resilient infrastructure, automation, and developer tooling",
      description:
        "Engineer software that stays predictable under load and transparent when things break. Build deployment workflows, observability dashboards, cost-aware serverless platforms, or self-healing developer environments.",
      focusAreas: ["Cloud Native", "Observability", "Platform Tooling"],
      technologies: [
        "Google Cloud",
        "Docker",
        "Kubernetes",
        "Terraform",
        "OpenTelemetry",
        "Go / Node.js",
      ],
      exampleChallenges: [
        "Automated preview-environment provisioning with idle teardown for campus clubs",
        "Lightweight trace & latency explorer tuned for student microservices",
        "Smart build-cache and CI bottleneck profiler for monorepo teams",
      ],
      artworkKey: "cloud-devops",
      relatedProblemIds: ["ps-cl-01", "ps-cl-02"],
      accent: "red",
      status: "Provisional",
    },
    {
      id: "cybersecurity",
      index: "03",
      code: "TRK-SEC",
      title: "Cybersecurity",
      shortTitle: "Cybersecurity",
      tagline: "Defensive engineering, privacy, and verifiable trust",
      description:
        "Protect users and infrastructure without sacrificing usability. Explore supply-chain verification, secret-leak prevention, phishing detection, zero-trust access control, or privacy-preserving campus authentication.",
      focusAreas: ["AppSec", "Privacy", "Supply Chain"],
      technologies: [
        "OWASP Tooling",
        "WebAuthn / Passkeys",
        "Rust / Go",
        "eBPF",
        "Sigstore",
        "Static Analysis",
      ],
      exampleChallenges: [
        "Git pre-push scanner that catches leaked tokens and risky IAM policies locally",
        "Browser-side phishing triage explaining suspicious redirects in plain language",
        "Tamper-evident digital credential verifier for student event certificates",
      ],
      artworkKey: "cybersecurity",
      relatedProblemIds: ["ps-cs-01", "ps-cs-02"],
      accent: "yellow",
      status: "Provisional",
    },
    {
      id: "open-innovation",
      index: "04",
      code: "TRK-OPN",
      title: "Open Innovation",
      shortTitle: "Open Innovation",
      tagline: "Interdisciplinary products across web, mobile, and civic tech",
      description:
        "An open lane for ambitious ideas that cross domain boundaries — from campus logistics and sustainable transit to interactive education, hardware-adjacent prototypes, and accessible public-interest software.",
      focusAreas: ["Civic Tech", "Accessibility", "Sustainability"],
      technologies: [
        "Next.js / React",
        "Flutter",
        "PostgreSQL / SQLite",
        "WebRTC",
        "Maps & GIS",
        "Arduino / ESP32",
      ],
      exampleChallenges: [
        "Peer-verified campus resource sharing and quiet-study room availability map",
        "Offline-first disaster coordination checklist for dense urban neighborhoods",
        "Interactive visual debugger helping first-year students learn data structures",
      ],
      artworkKey: "open-innovation",
      imageUrl: "/gdg-mitwpu/public/assets/gallery/DSC08262.JPG",
      imageAlt:
        "Three GDG student builders collaborating on campus (temporary GDG MIT-WPU image)",
      isTemporaryImage: true,
      relatedProblemIds: ["ps-oi-01", "ps-oi-02"],
      accent: "green",
      status: "Provisional",
    },
  ],
  problemsSection: {
    chapterIndex: "03",
    eyebrow: "Problem statements",
    heading: "Sample briefs to calibrate your build.",
    description:
      "Filter by track and expand any brief to inspect its problem scope, expected outcome, and engineering constraints.",
    notice:
      "All problem statements below are provisional samples for planning and preview only. Official briefs will be unlocked at Hackathon kickoff.",
  },
  problems: [
    {
      id: "ps-ai-01",
      code: "PS-AI-01",
      title: "Grounded Course Companion with Citation Checks",
      trackId: "ai-ml",
      difficulty: "Core",
      summary:
        "Build a study assistant that answers questions strictly from uploaded syllabus PDFs and flags unsupported claims.",
      description:
        "Students frequently rely on general-purpose chatbots that fabricate formulas, skip course-specific conventions, or blend outdated syllabus rules. Design a retrieval pipeline that indexes structured lecture handouts, answers natural-language queries with exact page citations, and explicitly refuses to guess when evidence is missing.",
      expectedOutcome:
        "A working web interface demonstrating ingestion of sample lecture PDFs, inline source citations, and a repeatable benchmark table comparing grounded vs. ungrounded responses.",
      constraints: [
        "Every factual claim must link to a specific source document chunk or page number.",
        "Graceful abstention required when the query falls outside provided material.",
        "Response p95 latency target under 4 seconds on sample corpus.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "blue",
      status: "Provisional",
    },
    {
      id: "ps-ai-02",
      code: "PS-AI-02",
      title: "Real-Time Accessibility Lens for Campus Navigation",
      trackId: "ai-ml",
      difficulty: "Advanced",
      summary:
        "Translate dense campus signage, room directories, and printed notices into concise spoken summaries on mobile.",
      description:
        "Navigating multi-building campuses can be frustrating for visually impaired students or first-time visitors trying to read glare-heavy boards and timetable posters. Build a lightweight vision-and-OCR workflow that extracts structured room numbers, timings, and directional cues and converts them into clear audio or high-contrast cards.",
      expectedOutcome:
        "A responsive mobile-first web or app demo reading real sample signage photos offline or over low bandwidth, returning structured JSON + concise voice output.",
      constraints: [
        "Must degrade gracefully with blurry, tilted, or low-light inputs.",
        "Do not store captured photos externally without explicit user action.",
        "Include keyboard/screen-reader accessible output alongside speech.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "blue",
      status: "Provisional",
    },
    {
      id: "ps-cl-01",
      code: "PS-CL-01",
      title: "Ephemeral Preview Environments for Student Teams",
      trackId: "cloud-devops",
      difficulty: "Advanced",
      summary:
        "Create a self-service tool that spins up temporary PR environments and auto-sleeps them after inactivity.",
      description:
        "Student clubs and hackathon teams often share a single staging server or run up unnecessary cloud bills from forgotten containers. Build a declarative orchestrator that watches pull requests, deploys isolated containers with clear URLs, shows basic health/log status, and tears environments down automatically when idle or merged.",
      expectedOutcome:
        "A working CLI or dashboard connected to a sample repository demonstrating automated spin-up, live log streaming, and scheduled idle shutdown.",
      constraints: [
        "Zero plaintext secrets in generated configs or dashboard responses.",
        "Demonstrable teardown preventing orphaned containers or ports.",
        "Reproducible local setup via Docker Compose or documented scripts.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "red",
      status: "Provisional",
    },
    {
      id: "ps-cl-02",
      code: "PS-CL-02",
      title: "Zero-Overhead API Latency & Error Budget Monitor",
      trackId: "cloud-devops",
      difficulty: "Core",
      summary:
        "Design an observability dashboard that turns OpenTelemetry traces into actionable alerts for small engineering teams.",
      description:
        "Enterprise monitoring suites overwhelm small teams with dozens of noisy charts while missing simple regressions like sudden p99 spikes or failing upstream retries. Build an ingestion and visualization workflow focused on clear SLO burn rates, slow-endpoint diffs, and human-readable incident timelines.",
      expectedOutcome:
        "A live dashboard ingesting synthetic traffic from a sample microservice showing latency percentiles, error spikes, and diffed trace bottlenecks.",
      constraints: [
        "Must accept standard OpenTelemetry HTTP/OTLP spans or JSON traces.",
        "Include a reproducible traffic generator script for live judging.",
        "Alert thresholds must be configurable without editing source code.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "red",
      status: "Provisional",
    },
    {
      id: "ps-cs-01",
      code: "PS-CS-01",
      title: "Developer Secret & Misconfiguration Guardrail",
      trackId: "cybersecurity",
      difficulty: "Core",
      summary:
        "Build a fast local scanner preventing API keys, private tokens, and overly permissive rules from entering Git history.",
      description:
        "Accidental credential commits remain one of the most common security incidents in student and early-stage repositories. Create a lightweight Git hook and companion web report that identifies high-entropy secrets, risky cloud policies, and insecure defaults before push — with clear remediation steps rather than cryptic regex dumps.",
      expectedOutcome:
        "An installable CLI hook + interactive review UI tested against a synthetic dataset of clean and intentionally flawed sample commits.",
      constraints: [
        "Scanning must run locally with zero source code transmitted off-machine.",
        "Target under 1 second execution for typical staged diffs.",
        "Report precision/recall metrics on a documented test suite.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "yellow",
      status: "Provisional",
    },
    {
      id: "ps-cs-02",
      code: "PS-CS-02",
      title: "Verifiable Event Certificate Ledger & Checker",
      trackId: "cybersecurity",
      difficulty: "Advanced",
      summary:
        "Eliminate forged participation certificates using cryptographically signed records and instant QR verification.",
      description:
        "PDF certificates issued by campus clubs and workshops are trivially edited and difficult for recruiters to confirm. Build a signing and verification workflow that generates tamper-evident proofs (e.g., Ed25519 signatures) embedded in a QR code so anyone can validate authenticity offline or in a browser in seconds.",
      expectedOutcome:
        "An issuer tool generating signed sample credentials and a public verifier detecting both valid records and tampered name/date modifications.",
      constraints: [
        "Verification must rely on standard asymmetric cryptography (no fake hashes).",
        "Avoid exposing unnecessary personal data in public verification links.",
        "Include revocation handling for mistakenly issued credentials.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "yellow",
      status: "Provisional",
    },
    {
      id: "ps-oi-01",
      code: "PS-OI-01",
      title: "Live Campus Room & Lab Availability Finder",
      trackId: "open-innovation",
      difficulty: "Core",
      summary:
        "Help students find open quiet rooms, power outlets, and lab desks using crowd-verified schedules.",
      description:
        "Finding a quiet table to debug code or rehearse a presentation between lectures often means walking across multiple floors. Build a fast, mobile-first map and timetable view combining baseline class schedules with lightweight peer check-ins to surface genuinely open spaces right now.",
      expectedOutcome:
        "An interactive web app seeded with sample MIT-WPU-style building schedules, real-time filtering (quiet, outlets, Wi-Fi), and check-in conflict handling.",
      constraints: [
        "Must stay usable on mid-range mobile devices over spotty campus Wi-Fi.",
        "Label crowd-sourced data with freshness timestamps and confidence.",
        "No mandatory account walls just to inspect room availability.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "green",
      status: "Provisional",
    },
    {
      id: "ps-oi-02",
      code: "PS-OI-02",
      title: "Interactive Algorithm & System Failure Sandbox",
      trackId: "open-innovation",
      difficulty: "Open",
      summary:
        "Craft an interactive visual tool that lets learners break and debug real engineering concepts in the browser.",
      description:
        "Textbooks explain rate limiters, consensus queues, and caching cleanly on paper, yet students only grasp them once they watch failures unfold. Design an interactive client-side simulator where users inject latency spikes, dropped packets, or hot keys and inspect how the architecture responds step by step.",
      expectedOutcome:
        "A polished browser sandbox with at least two configurable scenarios, deterministic playback controls (play/pause/step), and plain-English annotations.",
      constraints: [
        "Full keyboard control and readable reduced-motion fallback mode.",
        "Shareable scenario state encoded in URL query parameters.",
        "Runs smoothly at 60fps in modern desktop and mobile browsers.",
      ],
      documentLabel: "Brief PDF · TBA",
      accent: "green",
      status: "Provisional",
    },
  ],
  prizesSection: {
    chapterIndex: "04",
    eyebrow: "Prizes & rewards",
    heading: "Built for recognition that lasts past closing.",
    description:
      "Dummy figures below illustrate the planned reward structure across overall winners, track standouts, and every participating builder.",
    poolDisplay: "₹1,85,000*",
    poolLabel: "Indicative sample pool · Not officially confirmed",
    notice:
      "All prize amounts, category bounties, and partner perks displayed below are dummy placeholders for preview only. Official rewards will be announced by the organizing committee before registration closes.",
  },
  prizesNotice:
    "Prize pool values, sponsor bounties, and reward tiers are provisional dummy figures for layout preview and are not officially confirmed.",
  rewards: [
    {
      id: "first-prize",
      rankLabel: "01",
      category: "Overall Winner",
      title: "First Prize",
      amount: "₹75,000*",
      description:
        "Awarded to the highest-scoring team across innovation, working execution, feasibility, and live technical demonstration.",
      perks: ["Winner trophy & citations", "Verified GDG certificates", "Partner credits (TBA)"],
      accent: "yellow",
      tier: "podium",
      isProvisional: true,
    },
    {
      id: "second-prize",
      rankLabel: "02",
      category: "First Runner-Up",
      title: "Second Prize",
      amount: "₹45,000*",
      description:
        "Recognizing standout engineering rigor, thoughtful scoping, and a resilient end-to-end prototype.",
      perks: ["Runner-up trophy & citations", "Verified GDG certificates", "Partner swag (TBA)"],
      accent: "blue",
      tier: "podium",
      isProvisional: true,
    },
    {
      id: "third-prize",
      rankLabel: "03",
      category: "Second Runner-Up",
      title: "Third Prize",
      amount: "₹25,000*",
      description:
        "Honoring strong problem-solving depth, clean UX execution, and compelling live demo clarity.",
      perks: ["Finalist trophy & citations", "Verified GDG certificates", "Community spotlight"],
      accent: "red",
      tier: "podium",
      isProvisional: true,
    },
    {
      id: "special-ai",
      rankLabel: "S1",
      category: "Special Category",
      title: "Best AI Implementation",
      amount: "₹10,000*",
      description: "Cleanest applied inference pipeline with measurable evaluation and responsible guardrails.",
      perks: ["Track citation"],
      accent: "blue",
      tier: "special",
      isProvisional: true,
    },
    {
      id: "special-cloud",
      rankLabel: "S2",
      category: "Special Category",
      title: "Best Cloud & DevOps Build",
      amount: "₹10,000*",
      description: "Strongest reliability engineering, reproducibility, or developer tooling workflow.",
      perks: ["Track citation"],
      accent: "red",
      tier: "special",
      isProvisional: true,
    },
    {
      id: "special-security",
      rankLabel: "S3",
      category: "Special Category",
      title: "Best Security Design",
      amount: "₹10,000*",
      description: "Most thoughtful threat modeling, defensive implementation, or privacy-preserving UX.",
      perks: ["Track citation"],
      accent: "yellow",
      tier: "special",
      isProvisional: true,
    },
    {
      id: "special-freshers",
      rankLabel: "S4",
      category: "Special Category",
      title: "Best First-Year Team",
      amount: "₹10,000*",
      description: "Celebrating standout first-year builders shipping a working prototype end to end.",
      perks: ["Track citation"],
      accent: "green",
      tier: "special",
      isProvisional: true,
    },
    {
      id: "benefit-certs",
      rankLabel: "B1",
      category: "All Valid Submissions",
      title: "Verified Certificates",
      amount: "Included",
      description: "Official digital participation certificates issued by GDG on Campus MIT-WPU for teams completing check-in and submission.",
      perks: ["Shareable verification ID (TBA)"],
      accent: "green",
      tier: "benefit",
      isProvisional: true,
    },
    {
      id: "benefit-mentorship",
      rankLabel: "B2",
      category: "Participant Benefits",
      title: "Mentorship & Networking",
      amount: "Included",
      description: "Direct architecture reviews with engineers, alumni, and access to Day 2 Job Fair partner conversations.",
      perks: ["On-floor mentor desks", "Day 2 campus exposure"],
      accent: "blue",
      tier: "benefit",
      isProvisional: true,
    },
    {
      id: "benefit-perks",
      rankLabel: "B3",
      category: "Event Hospitality",
      title: "Swag, Refreshments & Credits",
      amount: "TBA",
      description: "Confirmed cloud credit allocations, event merchandise, and overnight meal schedule will be announced prior to kickoff.",
      perks: ["Stickers & welcome kit (TBA)"],
      accent: "yellow",
      tier: "benefit",
      isProvisional: true,
    },
  ],
  rulesSection: {
    chapterIndex: "05",
    eyebrow: "Rules & eligibility",
    heading: "Clear guardrails, zero ambiguity.",
    description:
      "Review the provisional handbook covering eligibility, originality, tooling, submissions, conduct, and disqualification conditions.",
    notice:
      "Handbook entries below are structured placeholders pending final approval by the Devolution '27 organizing committee.",
  },
  guidelinesNotice:
    "Guidelines below are structured placeholders pending approval by the Devolution '27 organizing committee. Final rules will be shared prior to kickoff.",
  guidelines: [
    {
      id: "eligibility",
      index: "01",
      title: "Participant eligibility",
      summary: "Who can attend and what verification is required at check-in.",
      status: "Provisional",
      accent: "blue",
      items: [
        "Open to currently enrolled undergraduate and postgraduate students; inter-college eligibility details will be confirmed in the final circular.",
        "First-year students and interdisciplinary teams (design, product, electronics, management) are encouraged to participate.",
        "Every attendee must carry a valid college/university photo ID card during on-campus check-in.",
        "Each participant may only register under one team for the duration of the Hackathon.",
      ],
    },
    {
      id: "team-size",
      index: "02",
      title: "Team size requirements",
      summary: "Configurable squad bounds for balanced engineering velocity.",
      status: "Provisional",
      accent: "red",
      items: [
        "Provisionally configured as 2 to 4 members per team (including the team leader).",
        "Exact solo participation permissions and inter-branch mix rules are TBA.",
        "Team roster modifications close prior to the registration deadline; on-spot substitutions require organizer approval.",
        "All members are expected to remain actively involved during mentoring and final evaluation.",
      ],
    },
    {
      id: "registration",
      index: "03",
      title: "Registration requirements",
      summary: "How teams enroll and confirm attendance before Day 1.",
      status: "TBA",
      accent: "yellow",
      items: [
        "The current /hackathon/register route is a frontend-only validation preview and does not reserve a slot.",
        "Official registration fees (if any), waiver policies, and payment instructions are TBA.",
        "Shortlisted or confirmed teams will receive reporting instructions through official GDG MIT-WPU communication channels.",
        "Failure to check in before the reporting cutoff may forfeit the team's arena table.",
      ],
    },
    {
      id: "originality",
      index: "04",
      title: "Originality & plagiarism rules",
      summary: "Commit history expectations and fair-build standards.",
      status: "Provisional",
      accent: "green",
      items: [
        "All core product code, design assets, and architecture must be built during the official Hackathon sprint window.",
        "Pre-built projects, recycled capstone repos, or direct forks presented as original work are strictly prohibited.",
        "Public Git commit history should show steady, verifiable progress throughout the sprint.",
        "Teams must credit all third-party datasets, templates, and open-source packages inside their README.",
      ],
    },
    {
      id: "permitted-tools",
      index: "05",
      title: "Permitted technologies & tools",
      summary: "Libraries, APIs, hardware, and AI coding assistant policy.",
      status: "Provisional",
      accent: "blue",
      items: [
        "Any programming language, framework, cloud provider, or open-source library is permitted unless restricted by a specific partner brief.",
        "Boilerplate scaffolding (e.g., create-next-app, standard UI primitives) and public APIs are allowed when properly disclosed.",
        "AI coding assistants and generative APIs are permitted subject to final disclosure guidelines — teams must be able to explain every line of critical logic.",
        "Bring your own laptops, chargers, extension cords, and any specialized hardware kits you plan to demo.",
      ],
    },
    {
      id: "submission",
      index: "06",
      title: "Submission requirements",
      summary: "Artifacts required at code freeze before judging starts.",
      status: "TBA",
      accent: "red",
      items: [
        "Accessible Git repository URL containing source code and a reproducible README.",
        "Working live deployment link or verified local setup ready for in-person jury testing.",
        "Short technical summary noting track, problem statement ID, architecture diagram, and known trade-offs.",
        "Optional backup screen recording (2–3 min) in case venue Wi-Fi fluctuates during live demos. Late submission cutoff policy is TBA.",
      ],
    },
    {
      id: "code-of-conduct",
      index: "07",
      title: "Code of conduct",
      summary: "Expectations for a respectful, inclusive engineering floor.",
      status: "Confirmed",
      accent: "yellow",
      items: [
        "All participants, mentors, judges, and volunteers must uphold the GDG on Campus Code of Conduct.",
        "Harassment, discrimination, disruptive behavior, or damage to MIT-WPU lab facilities will not be tolerated.",
        "Respect neighboring team desks, shared power outlets, and quiet briefing windows.",
        "Report any concern immediately to an organizer desk badge holder on the arena floor.",
      ],
    },
    {
      id: "disqualification",
      index: "08",
      title: "Disqualification conditions",
      summary: "Actions resulting in immediate removal from evaluation.",
      status: "Provisional",
      accent: "green",
      items: [
        "Plagiarized codebases, fabricated demo metrics, or undisclosed pre-built submissions.",
        "Tampering with other teams' repositories, deployments, credentials, or arena equipment.",
        "Violating campus safety rules, registration identity checks, or the Code of Conduct.",
        "Missing mandatory code freeze or failing to show a verifiable working build during evaluation.",
      ],
    },
  ],
  timelineSection: {
    chapterIndex: "06",
    eyebrow: "Hackathon timeline",
    heading: "From registration to closing stage.",
    description:
      "Consistent with the main Devolution '27 provisional schedule (March 13–14, 2027), laid out as an elapsed-time sprint runbook.",
    notice:
      "All dates, reporting cutoffs, checkpoint hours, and overnight policies are provisional pending official campus confirmation.",
  },
  timelineNotice:
    "All dates, deadlines, and checkpoint times are provisional estimates consistent with the main Devolution '27 schedule.",
  timeline: [
    {
      id: "reg-open",
      step: "01",
      tMark: "PRE-01",
      group: "pre-event",
      phase: "Registration opening",
      date: "TBA · Feb 2027",
      timeWindow: "Online portal announcement",
      venue: "Official GDG MIT-WPU channels",
      description:
        "Official rulebook, verified team size limits, fee structure, and application portal link go live.",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "reg-close",
      step: "02",
      tMark: "PRE-02",
      group: "pre-event",
      phase: "Registration deadline",
      date: "TBA · Mar 2027",
      timeWindow: "Team roster lock",
      venue: "Online submission portal",
      description:
        "Final cutoff for team formation, member edits, and pre-event confirmation notices before reporting day.",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "reporting",
      step: "03",
      tMark: "D1 · 08:30",
      group: "sprint",
      phase: "Participant reporting",
      date: SITE_CONFIG.event.day1Date,
      timeWindow: "08:30 – 09:30 IST",
      venue: "Main Auditorium Foyer · MIT-WPU",
      description:
        "ID verification, badge pickup, team table assignment, and power/network readiness check.",
      accent: "green",
      isProvisional: true,
    },
    {
      id: "opening-ceremony",
      step: "04",
      tMark: "D1 · 09:30",
      group: "sprint",
      phase: "Opening ceremony",
      date: SITE_CONFIG.event.day1Date,
      timeWindow: "09:30 – 10:30 IST",
      venue: "MIT-WPU Main Auditorium",
      description:
        "Devolution '27 welcome keynote, overview of Day 1 talks, mentor introductions, and logistics briefing.",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "commencement",
      step: "05",
      tMark: "T+00:00",
      group: "sprint",
      phase: "Hackathon commencement",
      date: SITE_CONFIG.event.day1Date,
      timeWindow: "15:15 – 16:00 IST kickoff",
      venue: "Hackathon Arena · Innovation Hall",
      description:
        "Official release of problem statements, track confirmation, repository rules, and start of the build clock.",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "mentoring",
      step: "06",
      tMark: "T+03:00",
      group: "sprint",
      phase: "Mentoring & checkpoints",
      date: "Mar 13 evening – Mar 14 morning",
      timeWindow: "18:00, 22:00 & 09:00 rounds",
      venue: "Hackathon Arena · Mentor Tables",
      description:
        "Architecture reviews, API/scope de-risking, mid-sprint Git commit checks, and overnight policy guidance (TBA).",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "submission",
      step: "07",
      tMark: "T+19:00",
      group: "evaluation",
      phase: "Final submission & code freeze",
      date: SITE_CONFIG.event.day2Date,
      timeWindow: "10:30 – 11:00 IST",
      venue: "Hackathon Submission Desk",
      description:
        "Hard deadline for final Git commits, deployed demo links, technical README, and optional backup video.",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "judging",
      step: "08",
      tMark: "T+20:00",
      group: "evaluation",
      phase: "Judging & live demos",
      date: SITE_CONFIG.event.day2Date,
      timeWindow: "11:15 – 13:30 IST",
      venue: "Seminar Halls & Main Stage",
      description:
        "Panel evaluations and live walkthroughs scoring code quality, problem fit, feasibility, UX, and demo clarity.",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "results",
      step: "09",
      tMark: "T+25:30",
      group: "evaluation",
      phase: "Results & prize distribution",
      date: SITE_CONFIG.event.day2Date,
      timeWindow: "16:45 – 17:45 IST",
      venue: "MIT-WPU Main Auditorium",
      description:
        "Closing ceremony announcing overall winners, special category citations, and verified participation certificates.",
      accent: "green",
      isProvisional: true,
    },
  ],
  judgingSection: {
    chapterIndex: "07",
    eyebrow: "Judging criteria",
    heading: "Scored transparently on what actually works.",
    description:
      "Inspect how teams are evaluated across six weighted dimensions totaling exactly 100%. Select or hover any bar segment to focus its rubric details.",
    notice:
      "Provisional rubric — criteria definitions and percentage weightings may be refined once final tracks and jury chairs are confirmed.",
  },
  judgingCriteria: [
    {
      id: "technical",
      index: "01",
      title: "Technical implementation",
      weight: 25,
      summary:
        "Soundness of architecture, working code quality, reliability under realistic inputs, and effective engineering depth.",
      signals: ["Clean codebase & commit history", "Handles edge cases", "End-to-end live execution"],
      accent: "red",
    },
    {
      id: "innovation",
      index: "02",
      title: "Innovation",
      weight: 20,
      summary:
        "Originality of approach, creative synthesis of tools, and fresh perspective on an underserved problem.",
      signals: ["Distinct angle over templates", "Smart constraint framing", "Meaningful differentiation"],
      accent: "blue",
    },
    {
      id: "problem-solving",
      index: "03",
      title: "Problem-solving effectiveness",
      weight: 20,
      summary:
        "How directly and accurately the prototype addresses the chosen track brief and real user pain points.",
      signals: ["Clear root-cause focus", "Measurable outcome", "Tight scope discipline"],
      accent: "yellow",
    },
    {
      id: "feasibility",
      index: "04",
      title: "Practical feasibility",
      weight: 15,
      summary:
        "Cost awareness, deployment realism, security hygiene, and whether the solution can survive beyond demo day.",
      signals: ["Realistic infra & ops", "Privacy & safety thought", "Clear next-step roadmap"],
      accent: "green",
    },
    {
      id: "ux",
      index: "05",
      title: "User experience",
      weight: 10,
      summary:
        "Clarity of interaction flow, responsive polish, accessibility basics, and frictionless onboarding for judges and users.",
      signals: ["Intuitive core workflow", "Accessible contrast & states", "Responsive layout"],
      accent: "blue",
    },
    {
      id: "presentation",
      index: "06",
      title: "Presentation",
      weight: 10,
      summary:
        "Concise storytelling, live demo composure, technical honesty about trade-offs, and crisp Q&A handling.",
      signals: ["Shows product early", "Honest about limitations", "Direct answers to jury"],
      accent: "yellow",
    },
  ],
  faqSection: {
    chapterIndex: "08",
    eyebrow: "Frequently asked questions",
    heading: "Straight answers before you apply.",
    description:
      "Key clarity on eligibility, teams, gear, problem statements, judging, and frontend preview status.",
  },
  faqs: [
    {
      id: "who-can-participate",
      category: "Eligibility",
      question: "Who is eligible to participate in the Devolution '27 Hackathon?",
      answer:
        "Eligibility is provisionally open to currently enrolled undergraduate and postgraduate students across disciplines. Final rules covering inter-college participation and valid ID verification will be published before official registration opens.",
    },
    {
      id: "team-formation",
      category: "Teams",
      question: "How does team formation and team size work?",
      answer:
        "Team size is provisionally configurable at 2–4 members (including the team leader). Inter-branch and mixed-year teams are encouraged. If official solo participation or teammate-matching rooms are added, details will appear in this handbook.",
    },
    {
      id: "registration-preview",
      category: "Registration",
      question: "Does submitting the registration page reserve our team slot right now?",
      answer:
        "No. The current /hackathon/register route is a frontend-only validation preview. No form data is transmitted, stored, or used to reserve a seat until the official backend or registration portal is connected.",
    },
    {
      id: "registration-fee",
      category: "Fees",
      question: "Is there a participation fee for the Hackathon?",
      answer:
        "Participation fee status is currently TBA (listed as provisional Free · TBA). Any confirmed fee, waiver criteria, or refund rules will be clearly published prior to registration opening.",
    },
    {
      id: "equipment",
      category: "Equipment",
      question: "What equipment should participants bring to the venue?",
      answer:
        "Bring your own laptop, charger, valid college ID, water bottle, and any adapters, mobile test devices, or hardware components needed for your prototype. Extension boards, seating, and campus Wi-Fi details will be confirmed before reporting day.",
    },
    {
      id: "tech-restrictions",
      category: "Technology",
      question: "Are there restrictions on frameworks, cloud providers, or AI tools?",
      answer:
        "Teams may generally use any language, open-source framework, or public API unless a specific partner brief states otherwise. Using AI coding tools is provisionally permitted with proper disclosure, provided your team understands and can explain every critical part of the codebase.",
    },
    {
      id: "problem-statements",
      category: "Problems",
      question: "Are the problem statements and tracks on this page final?",
      answer:
        "No. All four tracks and eight sample briefs above are provisional placeholders designed to illustrate scope and structure. Official problem statements will be announced at Hackathon kickoff.",
    },
    {
      id: "submission-requirements",
      category: "Submission",
      question: "What do teams need to submit at code freeze?",
      answer:
        "Expected deliverables include an accessible Git repository with sprint commit history, a working live demo or reproducible local setup, and a concise README covering architecture and trade-offs. Final submission platform links are TBA.",
    },
    {
      id: "judging-process",
      category: "Judging",
      question: "How will projects be evaluated?",
      answer:
        "Provisional evaluation weights span Technical Implementation (25%), Innovation (20%), Problem-Solving Effectiveness (20%), Practical Feasibility (15%), User Experience (10%), and Presentation (10%), totaling 100%. Final jury chairs and rubric tweaks are TBA.",
    },
    {
      id: "certificates-prizes",
      category: "Prizes",
      question: "Are the displayed prize amounts confirmed, and do all teams receive certificates?",
      answer:
        "No — the prize amounts shown on this page are dummy provisional figures for layout preview and are not officially confirmed. Verified digital participation certificates are planned for teams completing check-in and valid final submission (exact criteria TBA).",
    },
  ],
  cta: {
    eyebrow: "Ready for kickoff?",
    headingLine1: "Bring a team.",
    headingLine2: "Ship something real.",
    heading: "Bring a team. Ship something real.",
    description:
      "Review the current registration preview, check required team details, and be ready when Devolution '27 Hackathon applications officially open.",
    primaryLabel: "Register now",
    primaryHref: SITE_CONFIG.routes.hackathonRegister,
    secondaryLabel: "Back to Devolution '27",
    secondaryHref: SITE_CONFIG.routes.home,
    footnote:
      "Frontend preview only · /hackathon/register validates inputs locally and does not submit or save personal data.",
  },
  registration: {
    submissionEnabled: false,
    availabilityLabel: "Frontend preview · Not live",
    demoIdPrefix: "DEMO-HK-",
    teamSizeConfirmed: false,
    minTeamSize: 2,
    maxTeamSize: 4,
    defaultTeamSize: 3,
    teamSizeIncludesLeader: true,
    teamSizeNote:
      "Team size includes the team leader. Allowed range (2–4) is provisional and configurable in config/hackathon.ts.",
    academicYears: [
      "1st Year",
      "2nd Year",
      "3rd Year",
      "4th Year",
      "Postgraduate",
      "Other",
    ],
    registrationFee: "TBA",
    collectPrn: false,
    requirePrn: false,
    prnLabel: "PRN / Student ID",
    prnPlaceholder: "e.g. 1032240000",
    collectDepartment: false,
    requireDepartment: false,
    departmentLabel: "Department",
    departmentPlaceholder: "e.g. School of Computer Engineering",
    collectTeamGithub: true,
    requireTeamGithub: false,
    teamGithubLabel: "Team GitHub profile or repository URL",
    teamGithubPlaceholder: "https://github.com/your-org/your-repo",
    teamGithubHint:
      "Optional. Provide a public GitHub profile or repository link you plan to build in.",
    collectMemberGithub: false,
    requireMemberGithub: false,
    eyebrow: "Team registration preview",
    heading: "Register your team.",
    subtitle:
      "Walk through the four-step Devolution '27 Hackathon enrollment flow. Inputs stay strictly in browser memory for validation testing.",
    eligibilitySummary: [
      "Currently enrolled UG / PG students (inter-college policy TBA)",
      "Valid college photo ID required at Day 1 reporting",
      "One team per participant across the entire sprint",
    ],
    steps: [
      {
        number: 1,
        code: "STEP 01",
        label: "Team details",
        shortLabel: "Team",
        title: "Team details",
        description:
          "Name your squad, choose a provisional track, and pick your total team size including the team leader.",
        guidance: [
          "Track choices are provisional — you can refine your problem brief once official statements release at kickoff.",
          "Changing team size later preserves already-typed member records and asks before discarding populated slots.",
        ],
      },
      {
        number: 2,
        code: "STEP 02",
        label: "Team leader",
        shortLabel: "Leader",
        title: "Team leader information",
        description:
          "Member 1 serves as the primary contact for reporting notices, mentor slots, and submission links.",
        guidance: [
          "Use an email address and phone number you check regularly during the event week.",
          "Every team member must provide a unique email address and phone number across the roster.",
        ],
      },
      {
        number: 3,
        code: "STEP 03",
        label: "Team members",
        shortLabel: "Members",
        title: "Additional team members",
        description:
          "Complete identical details for every remaining teammate based on your selected team size.",
        guidance: [
          "Use the member switcher to jump between teammates — green dots mark completed member records.",
          "A team-level GitHub URL is optional now and can be swapped before code freeze.",
        ],
      },
      {
        number: 4,
        code: "STEP 04",
        label: "Review & confirm",
        shortLabel: "Review",
        title: "Review & consent",
        description:
          "Verify your full roster, jump back to edit any section, and confirm acknowledgements to preview your demo ID.",
        guidance: [
          "Clicking any Edit action takes you straight to the relevant step without clearing your entered data.",
          "No data leaves your browser — the generated DEMO-HK-XXXX ID is for preview verification only.",
        ],
      },
    ],
    consents: {
      rulesLabel:
        "I have reviewed the provisional participation rules and eligibility requirements, and understand final guidelines and fees (TBA) will be confirmed prior to kickoff.",
      conductLabel:
        "Our team agrees to uphold the GDG on Campus Code of Conduct, originality standards, and campus safety rules.",
      demoConsentLabel:
        "I understand this is a frontend-only demonstration: no registration is submitted, saved, or used to reserve an official seat.",
      demoNotice:
        "Frontend demonstration only. No backend service, database, email delivery, or payment gateway is connected. All information lives solely in memory for this browser session.",
    },
    confirmation: {
      eyebrow: "Frontend preview complete",
      title: "Demo registration generated.",
      description:
        "Every step passed full client-side validation. Below is a browser-generated preview identifier for your team configuration.",
      disclaimer:
        "Important: This is a frontend-only demonstration. No data has been transmitted, saved, or used to register your team or reserve a seat at Devolution '27. Do not treat this DEMO-HK identifier as an official ticket.",
      copyLabel: "Copy demo ID",
      copiedLabel: "Copied",
      returnHackathonLabel: "Return to Hackathon",
      returnHomeLabel: "Return to homepage",
      restartLabel: "Start another preview",
    },
    media: {
      sidePhoto: {
        src: "/gdg-mitwpu/public/assets/gallery/DSC07386.JPG",
        alt: "Student developers collaborating around laptops in a campus lab (temporary GDG MIT-WPU photo)",
        caption: "Temporary campus preview · reused from Hackathon hero",
        objectPosition: "object-[50%_28%]",
        isTemporaryAsset: true,
      },
    },
  },
};

export const accentStyles: Record<
  AccentColor,
  {
    hex: string;
    dot: string;
    softBorder: string;
  }
> = {
  blue: {
    hex: "#4384F3",
    dot: "bg-[#4384F3]",
    softBorder: "rgba(67, 132, 243, 0.35)",
  },
  red: {
    hex: "#EA4335",
    dot: "bg-[#EA4335]",
    softBorder: "rgba(234, 67, 53, 0.35)",
  },
  yellow: {
    hex: "#FABB05",
    dot: "bg-[#FABB05]",
    softBorder: "rgba(250, 187, 5, 0.35)",
  },
  green: {
    hex: "#236232",
    dot: "bg-[#236232]",
    softBorder: "rgba(35, 98, 50, 0.45)",
  },
};
