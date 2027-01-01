export type RecapSourceType = "local" | "external" | "none";

export interface RecapVideoConfig {
  /** Selects how the recap modal renders the video player. */
  sourceType: RecapSourceType;
  /** Local H.264 MP4 path inside /public (e.g. "/assets/videos/devolution-26-recap.mp4"). */
  localVideoPath: string;
  /** Optional WebM alternative for local playback. */
  localWebmPath?: string;
  /** External embed-compatible URL (YouTube watch/embed or Vimeo URL). */
  externalVideoUrl: string;
  /** Poster image displayed on the showcase frame and inside the video modal. */
  posterUrl: string;
  posterAlt: string;
  /** Short bottom-strip attribution displayed on the recap showcase frame. */
  posterAttribution?: string;
  /** True while using temporary preview photography or temporary video footage. */
  isTemporaryPoster: boolean;
  isTemporaryVideo: boolean;
  /** True only when no playable video source is configured yet. */
  isVideoPlaceholder: boolean;
  durationLabel: string;
  title: string;
  caption: string;
  fallbackHeading: string;
  fallbackMessage: string;
}

export type GalleryOrientation = "landscape" | "portrait";

export interface GalleryPhotoItem {
  id: string;
  indexLabel: string;
  src: string;
  alt: string;
  caption: string;
  detail: string;
  category: string;
  year: string;
  width: number;
  height: number;
  orientation: GalleryOrientation;
  /** Optional Tailwind object-position utility for responsive face/subject framing. */
  objectPosition?: string;
  /** Marks temporary development photography so it is replaced before public launch. */
  isTemporaryAsset: boolean;
  /** Subtle scroll-linked parallax travel in pixels (positive = drifts slightly upward). */
  parallaxOffset: number;
  featured?: boolean;
}

export interface GalleryConfig {
  previousEdition: {
    name: string;
    year: number;
    shortYear: string;
    location: string;
    attribution: string;
  };
  recapSection: {
    chapterIndex: string;
    chapterLabel: string;
    heading: string;
    description: string;
    sideNote: string;
    playCtaLabel: string;
    metadata: { label: string; value: string }[];
  };
  recap: RecapVideoConfig;
  gallerySection: {
    chapterIndex: string;
    chapterLabel: string;
    heading: string;
    description: string;
    sideNote: string;
    editorialNoteTitle: string;
    editorialNoteBody: string;
    filmstripLabel: string;
  };
  /**
   * Ordered gallery plates.
   * Currently populated with temporary GDG MIT-WPU media assets under public/gdg-mitwpu/.
   * These are NOT verified official Devolution '26 archive selections.
   * Replace with final Devolution '26 photography under public/assets/gallery/devolution-26/
   * and flip `isTemporaryAsset: false`.
   */
  items: GalleryPhotoItem[];
}

export const GALLERY_CONFIG: GalleryConfig = {
  previousEdition: {
    name: "Devolution '26",
    year: 2026,
    shortYear: "'26",
    location: "MIT-WPU Campus, Pune",
    attribution: "Archive preview · Temporary GDG MIT-WPU assets",
  },
  recapSection: {
    chapterIndex: "03",
    chapterLabel: "Previous edition recap",
    heading: "The room that started it.",
    description:
      "Before Devolution '27 opens its doors, preview the recap player layout below. The clip currently loaded is a temporary placeholder video and will be replaced with the verified Devolution '26 film.",
    sideNote: "Temporary preview · Official film pending",
    playCtaLabel: "Play temp preview",
    metadata: [
      { label: "Target edition", value: "Devolution '26" },
      { label: "Campus", value: "MIT-WPU, Pune" },
      { label: "Active clip", value: "Temporary preview · 00:27" },
      { label: "Media status", value: "Temp video · Not verified '26 film" },
    ],
  },
  recap: {
    sourceType: "local",
    localVideoPath: "/assets/video1.mp4",
    localWebmPath: "",
    externalVideoUrl: "",
    posterUrl: "/gdg-mitwpu/public/events/embark/photo-2.jpg",
    posterAlt:
      "Temporary GDG MIT-WPU event photograph showing an auditorium audience holding up phone lights",
    posterAttribution: "TEMP MEDIA · REPLACE BEFORE LAUNCH",
    isTemporaryPoster: true,
    isTemporaryVideo: true,
    isVideoPlaceholder: false,
    durationLabel: "00:27",
    title: "Devolution '26 Recap — Temporary Preview Clip",
    caption:
      "Temporary video (/assets/video1.mp4, 1280×720 H.264) and temporary poster (/gdg-mitwpu/public/events/embark/photo-2.jpg). Not verified Devolution '26 footage — replace in config/gallery.ts before launch.",
    fallbackHeading: "Recap film pending upload",
    fallbackMessage:
      "The official Devolution '26 highlight video has not been linked yet. Once available, set sourceType to \"local\" (with localVideoPath) or \"external\" (with externalVideoUrl) in config/gallery.ts — no component edits required.",
  },
  gallerySection: {
    chapterIndex: "04",
    chapterLabel: "Interactive archive",
    heading: "Frames from the floor.",
    description:
      "An asymmetric contact sheet showcasing temporary GDG MIT-WPU event photographs across community gatherings, build sessions, and campus booths. Select any plate to inspect it full-size.",
    sideNote: "09 plates · Temporary preview assets",
    editorialNoteTitle: "Temporary contact sheet preview",
    editorialNoteBody:
      "These nine plates currently use temporary photographs from public/gdg-mitwpu/ to preview layout rhythm, aspect ratios, parallax, and lightbox navigation. They are not verified Devolution '26 archive selections and will be replaced with official event photos before launch.",
    filmstripLabel: "Archive index — select a plate",
  },
  items: [
    {
      id: "plate-01-community-steps",
      indexLabel: "01",
      src: "/gdg-mitwpu/public/assets/gallery/DSC08770.JPG",
      alt: "Large group of students seated together on campus steps (temporary GDG MIT-WPU image)",
      caption: "Community cohort gathered on the campus steps",
      detail: "Temporary asset · public/gdg-mitwpu/public/assets/gallery/DSC08770.JPG",
      category: "Community",
      year: "Temp",
      width: 1600,
      height: 1067,
      orientation: "landscape",
      objectPosition: "object-[50%_42%]",
      isTemporaryAsset: true,
      parallaxOffset: 16,
      featured: true,
    },
    {
      id: "plate-02-campus-booth",
      indexLabel: "02",
      src: "/gdg-mitwpu/public/assets/g2.jpeg",
      alt: "Students gathered beneath red Google Developer Groups canopies outdoors (temporary GDG MIT-WPU image)",
      caption: "Outdoor chapter booth and student welcome desk",
      detail: "Temporary asset · public/gdg-mitwpu/public/assets/g2.jpeg",
      category: "Campus",
      year: "Temp",
      width: 960,
      height: 1280,
      orientation: "portrait",
      objectPosition: "object-[50%_58%]",
      isTemporaryAsset: true,
      parallaxOffset: 28,
    },
    {
      id: "plate-03-laptop-sprint",
      indexLabel: "03",
      src: "/gdg-mitwpu/public/assets/gallery/DSC08134.JPG",
      alt: "Student team huddled around a laptop at a project table (temporary GDG MIT-WPU image)",
      caption: "Hands-on debugging around a shared demo table",
      detail: "Temporary asset · public/gdg-mitwpu/public/assets/gallery/DSC08134.JPG",
      category: "Hackathon",
      year: "Temp",
      width: 1600,
      height: 1067,
      orientation: "landscape",
      objectPosition: "object-[50%_38%]",
      isTemporaryAsset: true,
      parallaxOffset: -14,
    },
    {
      id: "plate-04-peer-discussion",
      indexLabel: "04",
      src: "/gdg-mitwpu/public/assets/gallery/IMG_7862.JPG",
      alt: "Students talking around a table inside an event venue (temporary GDG MIT-WPU image)",
      caption: "Mid-session conversations between teams and mentors",
      detail: "Temporary asset · public/gdg-mitwpu/public/assets/gallery/IMG_7862.JPG",
      category: "Networking",
      year: "Temp",
      width: 1600,
      height: 1067,
      orientation: "landscape",
      objectPosition: "object-[50%_35%]",
      isTemporaryAsset: true,
      parallaxOffset: 14,
    },
    {
      id: "plate-05-devolution-crew",
      indexLabel: "05",
      src: "/gdg-mitwpu/public/assets/gallery/DSCN3399.JPG",
      alt: "Organizing crew smiling together with Devolution lettering (temporary GDG MIT-WPU image)",
      caption: "Volunteers and builders gathered after the program",
      detail: "Temporary asset · public/gdg-mitwpu/public/assets/gallery/DSCN3399.JPG",
      category: "Archive",
      year: "Temp",
      width: 1600,
      height: 1200,
      orientation: "landscape",
      objectPosition: "object-[50%_42%]",
      isTemporaryAsset: true,
      parallaxOffset: 24,
    },
    {
      id: "plate-06-hci-lab",
      indexLabel: "06",
      src: "/gdg-mitwpu/public/assets/gallery/DSC07213.JPG",
      alt: "Student participants smiling inside a computer lab wearing event lanyards (temporary GDG MIT-WPU image)",
      caption: "Breakout room energy during lab workshops",
      detail: "Temporary asset · public/gdg-mitwpu/public/assets/gallery/DSC07213.JPG",
      category: "Workshops",
      year: "Temp",
      width: 1600,
      height: 1067,
      orientation: "landscape",
      objectPosition: "object-[50%_35%]",
      isTemporaryAsset: true,
      parallaxOffset: 10,
    },
    {
      id: "plate-07-organizers-hall",
      indexLabel: "07",
      src: "/gdg-mitwpu/public/assets/gallery/DSCN3363.JPG",
      alt: "GDG MIT-WPU student group standing together inside a seminar hall (temporary GDG MIT-WPU image)",
      caption: "Student organizers wrapping up inside the main hall",
      detail: "Temporary asset · public/gdg-mitwpu/public/assets/gallery/DSCN3363.JPG",
      category: "Community",
      year: "Temp",
      width: 1600,
      height: 1200,
      orientation: "landscape",
      objectPosition: "object-[50%_40%]",
      isTemporaryAsset: true,
      parallaxOffset: -10,
    },
    {
      id: "plate-08-team-lineup",
      indexLabel: "08",
      src: "/gdg-mitwpu/public/events/devolution/photo-4.jpg",
      alt: "Five students standing side by side at an event booth (temporary GDG MIT-WPU image)",
      caption: "Team lineup after presenting a project demo",
      detail: "Temporary asset · public/gdg-mitwpu/public/events/devolution/photo-4.jpg",
      category: "Demos",
      year: "Temp",
      width: 1024,
      height: 682,
      orientation: "landscape",
      objectPosition: "object-[50%_35%]",
      isTemporaryAsset: true,
      parallaxOffset: 12,
    },
    {
      id: "plate-09-event-stickers",
      indexLabel: "09",
      src: "/gdg-mitwpu/public/events/other-events/photo-2.jpg",
      alt: "Table arranged with printed workshop handouts and colorful stickers (temporary GDG MIT-WPU image)",
      caption: "Swag table stickers and session cards",
      detail: "Temporary asset · public/gdg-mitwpu/public/events/other-events/photo-2.jpg",
      category: "Details",
      year: "Temp",
      width: 770,
      height: 1024,
      orientation: "portrait",
      objectPosition: "object-center",
      isTemporaryAsset: true,
      parallaxOffset: 18,
    },
  ],
};
