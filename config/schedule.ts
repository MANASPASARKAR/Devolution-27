import { SITE_CONFIG, type AccentColor } from "@/config/site";

export type ScheduleCategory =
  | "ceremony"
  | "session"
  | "workshop"
  | "hackathon"
  | "job-fair"
  | "networking";

export type ScheduleBranch = "main" | "hackathon" | "careers";

export interface ScheduleEntry {
  id: string;
  /** Short Git commit-style identifier displayed in monospace. */
  commitHash: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
  category: ScheduleCategory;
  categoryLabel: string;
  branch: ScheduleBranch;
  /** Controls accent dot & SVG branch rail stroke color. */
  accent: AccentColor;
  venue: string;
  description: string;
  speakerOrHost: string;
  /** Optional destination link for exploring the track or event. */
  href?: string;
  hrefLabel?: string;
  hrefStatus?: "ready" | "coming-soon";
  comingSoonNote?: string;
  /** Marks commit rows that branch off or merge back into the main timeline. */
  gitAction?: "fork" | "merge";
  isProvisional: boolean;
}

export interface ScheduleDay {
  id: "day-1" | "day-2";
  shortLabel: string;
  label: string;
  dateLabel: string;
  branchName: string;
  summary: string;
  entries: ScheduleEntry[];
}

export interface ScheduleConfig {
  chapterIndex: string;
  chapterLabel: string;
  heading: string;
  description: string;
  sideNote: string;
  terminalCommand: string;
  provisionalNotice: string;
  categories: {
    id: ScheduleCategory | "all";
    label: string;
    accent?: AccentColor;
  }[];
  days: ScheduleDay[];
}

export const SCHEDULE_CONFIG: ScheduleConfig = {
  chapterIndex: "05",
  chapterLabel: "Event schedule",
  heading: "Two days, mapped commit by commit.",
  description:
    "Follow the main program rail across talks, workshops, and ceremonies while the Hackathon and Day 2 Job Fair run on coordinated branches. Select any commit to inspect venue, speaker, and route details.",
  sideNote: "Provisional timeline · IST (UTC+05:30)",
  terminalCommand: "git log --graph --all --branch=devolution-27",
  provisionalNotice:
    "All dates, session timings, room allocations, and host labels below are provisional estimates pending final confirmation from MIT-WPU and event partners.",
  categories: [
    { id: "all", label: "All" },
    { id: "ceremony", label: "Ceremony", accent: "yellow" },
    { id: "session", label: "Sessions", accent: "blue" },
    { id: "workshop", label: "Workshops", accent: "yellow" },
    { id: "hackathon", label: "Hackathon", accent: "red" },
    { id: "job-fair", label: "Job Fair", accent: "green" },
    { id: "networking", label: "Networking", accent: "green" },
  ],
  days: [
    {
      id: "day-1",
      shortLabel: "Day 01",
      label: "Day 1 · Talks & Build Kickoff",
      dateLabel: SITE_CONFIG.event.day1Date,
      branchName: "day-1/talks-and-kickoff",
      summary:
        "Keynotes, engineering talks, a hands-on technical workshop, and the flagship Hackathon kickoff sprint.",
      entries: [
        {
          id: "d1-checkin",
          commitHash: "a1c04d1",
          title: "Check-in & badge pickup",
          date: SITE_CONFIG.event.day1Date,
          startTime: "08:30",
          endTime: "09:30",
          duration: "60m",
          category: "networking",
          categoryLabel: "Check-in",
          branch: "main",
          accent: "green",
          venue: "Main Auditorium Foyer · MIT-WPU",
          description:
            "Participant verification, welcome kit distribution, and quick campus orientation before the opening session begins.",
          speakerOrHost: "GDG MIT-WPU Organizing Team",
          isProvisional: true,
        },
        {
          id: "d1-opening",
          commitHash: "b4f92e0",
          title: "Opening ceremony & welcome keynote",
          date: SITE_CONFIG.event.day1Date,
          startTime: "09:30",
          endTime: "10:30",
          duration: "60m",
          category: "ceremony",
          categoryLabel: "Ceremony",
          branch: "main",
          accent: "yellow",
          venue: "MIT-WPU Main Auditorium",
          description:
            "Setting the agenda for Devolution '27, introducing tracks and partner communities, and opening with a practitioner keynote.",
          speakerOrHost: "Chapter Lead & Keynote Guest (TBA)",
          href: SITE_CONFIG.routes.speakerSession,
          hrefLabel: "Speakers & Sessions",
          hrefStatus: "coming-soon",
          comingSoonNote:
            "The Speakers & Sessions directory (/speaker-session) is scheduled for an upcoming phase.",
          isProvisional: true,
        },
        {
          id: "d1-talk-ai",
          commitHash: "c7d18a3",
          title: "Production AI systems & evaluation",
          date: SITE_CONFIG.event.day1Date,
          startTime: "10:45",
          endTime: "11:45",
          duration: "60m",
          category: "session",
          categoryLabel: "Session",
          branch: "main",
          accent: "blue",
          venue: "MIT-WPU Main Auditorium",
          description:
            "A grounded engineering talk covering latency budgets, deterministic evals, guardrails, and architecture trade-offs when shipping AI products.",
          speakerOrHost: "Guest Speaker · Lineup TBA",
          href: SITE_CONFIG.routes.speakerSession,
          hrefLabel: "View session track",
          hrefStatus: "coming-soon",
          comingSoonNote:
            "Confirmed speaker profiles and session abstracts will appear in /speaker-session.",
          isProvisional: true,
        },
        {
          id: "d1-talk-cloud",
          commitHash: "d2e65b7",
          title: "Designing resilient cloud-native backends",
          date: SITE_CONFIG.event.day1Date,
          startTime: "12:00",
          endTime: "12:45",
          duration: "45m",
          category: "session",
          categoryLabel: "Session",
          branch: "main",
          accent: "blue",
          venue: "Seminar Hall A · Academic Complex",
          description:
            "Real-world patterns for observability, zero-downtime deployments, and cost-aware scaling with open Q&A.",
          speakerOrHost: "Cloud Practitioner · Lineup TBA",
          href: SITE_CONFIG.routes.speakerSession,
          hrefLabel: "Speakers & Sessions",
          hrefStatus: "coming-soon",
          comingSoonNote:
            "Session abstracts and speaker details will be published in an upcoming phase.",
          isProvisional: true,
        },
        {
          id: "d1-lunch",
          commitHash: "e0a31c9",
          title: "Lunch break & hallway networking",
          date: SITE_CONFIG.event.day1Date,
          startTime: "12:45",
          endTime: "13:45",
          duration: "60m",
          category: "networking",
          categoryLabel: "Networking",
          branch: "main",
          accent: "green",
          venue: "Campus Courtyard & Food Plaza",
          description:
            "Unstructured time to meet fellow builders, form Hackathon teams, and connect with mentors ahead of the afternoon sprint.",
          speakerOrHost: "All Attendees & Mentors",
          isProvisional: true,
        },
        {
          id: "d1-workshop",
          commitHash: "f3b84d2",
          title: "Hands-on lab: modern web performance & tooling",
          date: SITE_CONFIG.event.day1Date,
          startTime: "13:45",
          endTime: "15:00",
          duration: "75m",
          category: "workshop",
          categoryLabel: "Workshop",
          branch: "main",
          accent: "yellow",
          venue: "Computer Lab 02 · Engineering Block",
          description:
            "Bring a laptop for an interactive walkthrough on profiling, Core Web Vitals optimization, and fast developer workflows.",
          speakerOrHost: "GDG Technical Lead · TBA",
          isProvisional: true,
        },
        {
          id: "d1-hack-kickoff",
          commitHash: "91f20e4",
          title: "Hackathon kickoff & problem statements",
          date: SITE_CONFIG.event.day1Date,
          startTime: "15:15",
          endTime: "16:00",
          duration: "45m",
          category: "hackathon",
          categoryLabel: "Hackathon",
          branch: "hackathon",
          accent: "red",
          venue: "Hackathon Arena · Innovation Hall",
          description:
            "Official release of provisional problem tracks, submission rules, repo expectations, and judging rubric before hacking begins.",
          speakerOrHost: "Hackathon Leads & Jury Chairs",
          href: SITE_CONFIG.routes.hackathon,
          hrefLabel: "Explore Hackathon",
          hrefStatus: "ready",
          gitAction: "fork",
          isProvisional: true,
        },
        {
          id: "d1-mentor-sync",
          commitHash: "98d44f6",
          title: "Architecture review & mentor check-in",
          date: SITE_CONFIG.event.day1Date,
          startTime: "18:00",
          endTime: "19:30",
          duration: "90m",
          category: "hackathon",
          categoryLabel: "Hackathon",
          branch: "hackathon",
          accent: "red",
          venue: "Hackathon Arena · Mentor Tables",
          description:
            "Teams walk mentors through initial architecture, API contracts, and demo scope to de-risk their build early.",
          speakerOrHost: "Engineering Mentors (TBA)",
          href: SITE_CONFIG.routes.hackathon,
          hrefLabel: "Hackathon rules",
          hrefStatus: "ready",
          isProvisional: true,
        },
        {
          id: "d1-sprint",
          commitHash: "a4e11b8",
          title: "Evening build sprint & progress checkpoint",
          date: SITE_CONFIG.event.day1Date,
          startTime: "20:00",
          endTime: "23:30",
          duration: "3h 30m",
          category: "hackathon",
          categoryLabel: "Hackathon",
          branch: "hackathon",
          accent: "red",
          venue: "Hackathon Arena (Overnight policy TBA)",
          description:
            "Focused implementation window with mid-sprint repository check-ins. Final overnight venue rules will be announced before registration closes.",
          speakerOrHost: "Registered Hackathon Teams",
          href: SITE_CONFIG.routes.hackathonRegister,
          hrefLabel: "Register team",
          hrefStatus: "ready",
          isProvisional: true,
        },
      ],
    },
    {
      id: "day-2",
      shortLabel: "Day 02",
      label: "Day 2 · Demos, Job Fair & Closing",
      dateLabel: SITE_CONFIG.event.day2Date,
      branchName: "day-2/demos-and-job-fair",
      summary:
        "Code freeze, live stage demos, direct campus hiring conversations at the Job Fair, awards, and closing ceremony.",
      entries: [
        {
          id: "d2-standup",
          commitHash: "b7c09e1",
          title: "Morning standup & final polish window",
          date: SITE_CONFIG.event.day2Date,
          startTime: "09:00",
          endTime: "10:15",
          duration: "75m",
          category: "hackathon",
          categoryLabel: "Hackathon",
          branch: "hackathon",
          accent: "red",
          venue: "Hackathon Arena · Innovation Hall",
          description:
            "Final sprint to stabilize prototypes, record backup demo flows, clean README instructions, and prepare pitch decks.",
          speakerOrHost: "Registered Hackathon Teams",
          href: SITE_CONFIG.routes.hackathon,
          hrefLabel: "Explore Hackathon",
          hrefStatus: "ready",
          isProvisional: true,
        },
        {
          id: "d2-jobfair-open",
          commitHash: "c3a52f0",
          title: "Job Fair doors open & partner booths",
          date: SITE_CONFIG.event.day2Date,
          startTime: "10:00",
          endTime: "13:00",
          duration: "3h",
          category: "job-fair",
          categoryLabel: "Job Fair",
          branch: "careers",
          accent: "green",
          venue: "Academic Complex · Partner Pavilion",
          description:
            "Direct face-to-face conversations with engineering and product teams hiring interns and early-career builders.",
          speakerOrHost: "Participating Hiring Partners (TBA)",
          href: SITE_CONFIG.routes.jobFair,
          hrefLabel: "Job Fair overview",
          hrefStatus: "coming-soon",
          comingSoonNote:
            "The Job Fair overview page (/job-fair) is scheduled for an upcoming phase.",
          gitAction: "fork",
          isProvisional: true,
        },
        {
          id: "d2-freeze",
          commitHash: "d5e81a4",
          title: "Code freeze & repository submission",
          date: SITE_CONFIG.event.day2Date,
          startTime: "10:30",
          endTime: "11:00",
          duration: "30m",
          category: "hackathon",
          categoryLabel: "Hackathon",
          branch: "hackathon",
          accent: "red",
          venue: "Hackathon Submission Desk",
          description:
            "Hard deadline for final Git commits, live demo links, and short technical summaries ahead of judging.",
          speakerOrHost: "Hackathon Jury & Operations",
          href: SITE_CONFIG.routes.hackathon,
          hrefLabel: "View criteria",
          hrefStatus: "ready",
          isProvisional: true,
        },
        {
          id: "d2-judging",
          commitHash: "e8b14d9",
          title: "Prototype evaluation & live demos",
          date: SITE_CONFIG.event.day2Date,
          startTime: "11:15",
          endTime: "13:30",
          duration: "2h 15m",
          category: "hackathon",
          categoryLabel: "Judging",
          branch: "hackathon",
          accent: "red",
          venue: "MIT-WPU Seminar Halls & Stage",
          description:
            "Shortlisted teams walk judges through working demos, code quality, technical trade-offs, and practical impact.",
          speakerOrHost: "Judging Panel (TBA)",
          href: SITE_CONFIG.routes.hackathon,
          hrefLabel: "Judging criteria",
          hrefStatus: "ready",
          gitAction: "merge",
          isProvisional: true,
        },
        {
          id: "d2-portfolios",
          commitHash: "f1c63b5",
          title: "Afternoon hiring conversations & portfolio reviews",
          date: SITE_CONFIG.event.day2Date,
          startTime: "14:00",
          endTime: "16:30",
          duration: "2h 30m",
          category: "job-fair",
          categoryLabel: "Job Fair",
          branch: "careers",
          accent: "green",
          venue: "Academic Complex · Partner Pavilion",
          description:
            "Extended booth hours for students showcasing projects built during the Hackathon or personal portfolios.",
          speakerOrHost: "Recruiters & Engineering Managers (TBA)",
          href: SITE_CONFIG.routes.jobFair,
          hrefLabel: "Job Fair overview",
          hrefStatus: "coming-soon",
          comingSoonNote:
            "Confirmed participating companies and Day 2 booth details will appear in /job-fair.",
          gitAction: "merge",
          isProvisional: true,
        },
        {
          id: "d2-closing",
          commitHash: "0a4d7c2",
          title: "Awards, acknowledgments & closing ceremony",
          date: SITE_CONFIG.event.day2Date,
          startTime: "16:45",
          endTime: "17:45",
          duration: "60m",
          category: "ceremony",
          categoryLabel: "Ceremony",
          branch: "main",
          accent: "yellow",
          venue: "MIT-WPU Main Auditorium",
          description:
            "Hackathon winners announcement, partner and volunteer thank-yous, and closing remarks for Devolution '27.",
          speakerOrHost: "Jury Chairs & GDG MIT-WPU Team",
          isProvisional: true,
        },
        {
          id: "d2-wrap",
          commitHash: "1f9e0a6",
          title: "Community photo & wrap-up",
          date: SITE_CONFIG.event.day2Date,
          startTime: "17:45",
          endTime: "18:30",
          duration: "45m",
          category: "networking",
          categoryLabel: "Networking",
          branch: "main",
          accent: "green",
          venue: "Main Auditorium Steps · MIT-WPU",
          description:
            "Group photo with attendees, speakers, partners, and student organizers to close Edition 02.",
          speakerOrHost: "All Attendees & Volunteers",
          isProvisional: true,
        },
      ],
    },
  ],
};
