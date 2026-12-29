export type AccentColor = "blue" | "red" | "yellow" | "green";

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
  title: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  accent: AccentColor;
  status: "Provisional" | "Confirmed";
}

export interface TimelinePhase {
  id: string;
  step: string;
  phase: string;
  date: string;
  description: string;
  accent: AccentColor;
  isProvisional?: boolean;
}

export interface GuidelineGroup {
  id: string;
  title: string;
  status: "Provisional" | "TBA" | "Confirmed";
  items: string[];
  accent: AccentColor;
}

export interface RewardItem {
  id: string;
  category: string;
  title: string;
  amount: string;
  description: string;
  accent: AccentColor;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RegistrationConfig {
  /** Whether registration is currently accepting real submissions. */
  submissionEnabled: boolean;
  /** Whether team size rules have been officially confirmed by organizers. */
  teamSizeConfirmed: boolean;
  /** Configurable allowed team sizes (including the team leader). */
  minTeamSize: number;
  maxTeamSize: number;
  defaultTeamSize: number;
  /** Label shown alongside the configurable team size selector. */
  teamSizeNote: string;
  /** Provisional academic year choices. */
  academicYears: string[];
  /** Registration fee text until official pricing is announced. */
  registrationFee: string;
}

export interface HackathonConfig {
  event: {
    brand: string;
    organizer: string;
    institution: string;
    edition: string;
    title: string;
    subtitle: string;
    description: string;
    statusBadge: string;
    date: string;
    duration: string;
    venue: string;
    teamSizeSummary: string;
    mode: string;
    registrationFee: string;
    contactEmail: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    pillars: Array<{
      number: string;
      title: string;
      description: string;
      accent: AccentColor;
    }>;
  };
  highlights: HackathonHighlight[];
  tracksNotice: string;
  tracks: HackathonTrack[];
  timelineNotice: string;
  timeline: TimelinePhase[];
  guidelinesNotice: string;
  guidelines: GuidelineGroup[];
  prizesNotice: string;
  rewards: RewardItem[];
  faqs: FaqItem[];
  cta: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
  registration: RegistrationConfig;
}

/**
 * Centralized Hackathon content and configuration.
 * Update TBA / provisional values here once official Devolution-27 details are confirmed.
 */
export const hackathonConfig: HackathonConfig = {
  event: {
    brand: "Devolution '27",
    organizer: "GDG on Campus",
    institution: "MIT-WPU, Pune",
    edition: "Flagship Tech Event · 2027",
    title: "Hackathon",
    subtitle: "Build bold solutions for real-world problems.",
    description:
      "The flagship build sprint of Devolution '27 by GDG on Campus, MIT-WPU. Bring your team, prototype practical software, learn from mentors, and present working ideas on stage.",
    statusBadge: "Details provisional · Official schedule TBA",
    date: "TBA",
    duration: "TBA",
    venue: "TBA",
    teamSizeSummary: "TBA (2–4 provisional)",
    mode: "TBA",
    registrationFee: "TBA",
    contactEmail: "TBA",
  },
  about: {
    eyebrow: "About the Hackathon",
    heading: "Designed for builders who ship, not just pitch.",
    lead: "Devolution '27 Hackathon brings student developers, designers, and problem-solvers together for an intensive, collaborative engineering sprint hosted by GDG on Campus, MIT-WPU.",
    paragraphs: [
      "Whether you are shipping your first prototype or refining a production-minded architecture, the focus stays on practical execution: scoping a meaningful problem, building a working solution, and communicating your technical decisions clearly.",
      "Official format details—including exact build duration, on-campus schedule, mentorship slots, and problem statements—are being finalized and will be published here once confirmed.",
    ],
    pillars: [
      {
        number: "01",
        title: "Real Engineering",
        description:
          "Focus on functional prototypes, sound architecture, and thoughtful user experience over static slide decks.",
        accent: "blue",
      },
      {
        number: "02",
        title: "Team Collaboration",
        description:
          "Combine backend, frontend, design, and product thinking inside balanced, cross-functional student teams.",
        accent: "red",
      },
      {
        number: "03",
        title: "Community & Mentorship",
        description:
          "Connect with fellow builders and campus tech communities. Mentor lineup and review rounds are TBA.",
        accent: "green",
      },
    ],
  },
  highlights: [
    {
      id: "date",
      label: "Event Date",
      value: "TBA",
      detail: "Official schedule pending confirmation",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "duration",
      label: "Duration",
      value: "TBA",
      detail: "Sprint format and check-in windows to be announced",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "venue",
      label: "Venue",
      value: "TBA",
      detail: "MIT-WPU Campus, Pune · exact hall TBA",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "team-size",
      label: "Team Size",
      value: "TBA",
      detail: "Currently previewing 2–4 members (configurable)",
      accent: "green",
      isProvisional: true,
    },
  ],
  tracksNotice:
    "The domains below are provisional placeholders to outline potential themes. Official hackathon tracks and problem statements will be announced before registration opens.",
  tracks: [
    {
      id: "ai",
      index: "01",
      title: "Artificial Intelligence",
      tagline: "Intelligent systems & applied ML",
      description:
        "Explore generative workflows, practical automation, computer vision, and responsible AI tools that solve concrete campus or community problems.",
      focusAreas: ["Applied ML", "AI Agents", "Responsible AI"],
      accent: "blue",
      status: "Provisional",
    },
    {
      id: "cloud",
      index: "02",
      title: "Cloud & Infrastructure",
      tagline: "Scalable systems & developer tooling",
      description:
        "Build resilient backends, serverless architectures, observability tools, or cloud-native workflows engineered for reliability and speed.",
      focusAreas: ["Cloud Native", "DevTools", "APIs & Scale"],
      accent: "red",
      status: "Provisional",
    },
    {
      id: "web-mobile",
      index: "03",
      title: "Web & Mobile",
      tagline: "Fast, accessible product experiences",
      description:
        "Craft responsive web applications and mobile products with strong usability, offline resilience, and inclusive interface design.",
      focusAreas: ["Full-Stack Web", "Mobile Apps", "Accessibility"],
      accent: "yellow",
      status: "Provisional",
    },
    {
      id: "open-innovation",
      index: "04",
      title: "Open Innovation",
      tagline: "Cross-domain & unconventional ideas",
      description:
        "An open lane for interdisciplinary builds spanning sustainability, civic tech, education, hardware prototypes, or emerging tech.",
      focusAreas: ["Civic Tech", "Sustainability", "EdTech"],
      accent: "green",
      status: "Provisional",
    },
  ],
  timelineNotice:
    "All dates, deadlines, and checkpoint times are currently TBA. Milestones below reflect the expected flow of the event.",
  timeline: [
    {
      id: "registration",
      step: "01",
      phase: "Registration",
      date: "TBA",
      description:
        "Team registration opens with verified eligibility guidelines, fee details (if any), and official track documentation.",
      accent: "blue",
      isProvisional: true,
    },
    {
      id: "commencement",
      step: "02",
      phase: "Hackathon Commencement",
      date: "TBA",
      description:
        "Participant check-in, opening briefing, final problem statement reveal, and kickoff of the building sprint.",
      accent: "red",
      isProvisional: true,
    },
    {
      id: "submission",
      step: "03",
      phase: "Project Submission",
      date: "TBA",
      description:
        "Code freeze and final submission of repositories, documentation, and demo materials through the official portal (TBA).",
      accent: "yellow",
      isProvisional: true,
    },
    {
      id: "evaluation",
      step: "04",
      phase: "Evaluation",
      date: "TBA",
      description:
        "Judges review submissions and live demonstrations against published evaluation criteria and technical merit.",
      accent: "green",
      isProvisional: true,
    },
    {
      id: "winners",
      step: "05",
      phase: "Winner Announcement",
      date: "TBA",
      description:
        "Closing ceremony recognizing winning teams, track standouts, and presenting official certificates and rewards.",
      accent: "blue",
      isProvisional: true,
    },
  ],
  guidelinesNotice:
    "Guidelines below are structured placeholders pending approval by the Devolution '27 organizing committee. Final rules will be shared prior to kickoff.",
  guidelines: [
    {
      id: "eligibility",
      title: "Participation Requirements",
      status: "Provisional",
      accent: "blue",
      items: [
        "Open to eligible students — exact academic and institution criteria TBA.",
        "Valid college or university ID verification may be required during check-in (TBA).",
        "All participants are expected to follow the GDG on Campus Code of Conduct.",
        "Registration fee, if applicable, is TBA.",
      ],
    },
    {
      id: "team-formation",
      title: "Team Formation Guidelines",
      status: "Provisional",
      accent: "red",
      items: [
        "Official minimum and maximum team size are TBA (currently configurable as 2–4).",
        "Inter-college team eligibility and cross-year rules are TBA.",
        "Each participant may belong to only one team (subject to final rulebook).",
        "Team modification deadlines prior to the event are TBA.",
      ],
    },
    {
      id: "submission",
      title: "Submission Rules",
      status: "TBA",
      accent: "yellow",
      items: [
        "All project work must follow the original-work policy published at kickoff.",
        "Permitted open-source libraries, APIs, and AI tools guidelines are TBA.",
        "Required deliverables (repository, demo link, README, presentation) are TBA.",
        "Submission platform and late-submission policy are TBA.",
      ],
    },
    {
      id: "judging",
      title: "Judging Criteria",
      status: "TBA",
      accent: "green",
      items: [
        "Exact scoring rubric and criterion weights are TBA.",
        "Anticipated focus areas include problem relevance and practical impact.",
        "Technical execution, code quality, and working demo completeness.",
        "Innovation, usability, design polish, and clarity of final pitch.",
      ],
    },
  ],
  prizesNotice:
    "Prize pool values, sponsor bounties, and reward tiers have not been officially announced yet. No prize amounts are finalized until published by the organizing team.",
  rewards: [
    {
      id: "prize-pool",
      category: "Winning Teams",
      title: "Cash Prizes & Trophies",
      amount: "TBA",
      description:
        "Official prize pool breakdown for overall winners and category standouts will be announced soon.",
      accent: "yellow",
    },
    {
      id: "track-awards",
      category: "Special Recognition",
      title: "Track & Sponsor Awards",
      amount: "TBA",
      description:
        "Potential track-specific recognitions and partner bounties pending confirmation of tracks and sponsors.",
      accent: "blue",
    },
    {
      id: "certificates",
      category: "Recognition",
      title: "Official Certificates",
      amount: "Included · Details TBA",
      description:
        "Verified participation and achievement certificates issued under GDG on Campus, MIT-WPU (eligibility criteria TBA).",
      accent: "green",
    },
    {
      id: "benefits",
      category: "Experience",
      title: "Participant Benefits",
      amount: "TBA",
      description:
        "Information on mentorship access, swag, refreshments, and partner credits will be confirmed ahead of the event.",
      accent: "red",
    },
  ],
  faqs: [
    {
      id: "who-can-participate",
      question: "Who is eligible to participate in the Devolution '27 Hackathon?",
      answer:
        "Final eligibility criteria—including whether inter-college teams, first-year students, and non-engineering disciplines can join—are currently TBA and will be published before official registration opens.",
    },
    {
      id: "team-size",
      question: "What is the allowed team size?",
      answer:
        "The official team size limit has not been confirmed yet. The registration preview form currently uses a configurable 2–4 member range so it can be updated from a single config file once finalized.",
    },
    {
      id: "registration-fee",
      question: "Is there a registration fee?",
      answer:
        "Registration fee details are currently TBA. Any applicable fee or waiver information will be clearly listed here alongside official registration instructions.",
    },
    {
      id: "when-and-where",
      question: "When and where will the hackathon take place?",
      answer:
        "Devolution '27 is hosted by GDG on Campus, MIT-WPU, Pune. Exact dates, sprint duration, reporting times, and venue hall details are TBA.",
    },
    {
      id: "tracks-confirmed",
      question: "Are the hackathon tracks listed on this page final?",
      answer:
        "No. Artificial Intelligence, Cloud & Infrastructure, Web & Mobile, and Open Innovation are provisional placeholders. Official tracks and problem statements will be announced before the event.",
    },
    {
      id: "form-submission",
      question: "Does submitting the registration form reserve my spot right now?",
      answer:
        "No. The registration page is currently a frontend-only preview with client-side validation. It does not transmit, save, or confirm participant registrations until the official backend or registration portal is connected.",
    },
  ],
  cta: {
    eyebrow: "Ready to Build?",
    heading: "Prepare your team for Devolution '27.",
    description:
      "Preview the registration workflow, check required team details, and be ready when official registrations go live.",
    primaryLabel: "Go to Registration",
    secondaryLabel: "Review Rules & FAQ",
  },
  registration: {
    submissionEnabled: false,
    teamSizeConfirmed: false,
    minTeamSize: 2,
    maxTeamSize: 4,
    defaultTeamSize: 3,
    teamSizeNote:
      "Allowed team size is provisional and configurable in lib/hackathon-config.ts until official rules are announced.",
    academicYears: [
      "1st Year",
      "2nd Year",
      "3rd Year",
      "4th Year",
      "Postgraduate",
      "Other",
    ],
    registrationFee: "TBA",
  },
};

export const accentStyles: Record<
  AccentColor,
  {
    hex: string;
    text: string;
    border: string;
    bgSoft: string;
    dot: string;
  }
> = {
  blue: {
    hex: "#4285F4",
    text: "text-[#4285F4]",
    border: "border-[#4285F4]/35",
    bgSoft: "bg-[#4285F4]/10",
    dot: "bg-[#4285F4]",
  },
  red: {
    hex: "#EA4335",
    text: "text-[#EA4335]",
    border: "border-[#EA4335]/35",
    bgSoft: "bg-[#EA4335]/10",
    dot: "bg-[#EA4335]",
  },
  yellow: {
    hex: "#FBBC05",
    text: "text-[#FBBC05]",
    border: "border-[#FBBC05]/35",
    bgSoft: "bg-[#FBBC05]/10",
    dot: "bg-[#FBBC05]",
  },
  green: {
    hex: "#34A853",
    text: "text-[#34A853]",
    border: "border-[#34A853]/35",
    bgSoft: "bg-[#34A853]/10",
    dot: "bg-[#34A853]",
  },
};
