import { getSessionBySlug } from "@/config/speaker-session";

export type SessionRegStepNumber = 1 | 2 | 3;

export type PreselectionStatus =
  | "none"
  | "preselected"
  | "invalid"
  | "unavailable";

export interface ParticipantDetails {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  branch: string;
  academicYear: string;
  prn: string;
  department: string;
}

export interface SessionRegistrationState {
  selectedSessionSlug: string;
  participant: ParticipantDetails;
  acceptedRules: boolean;
  acceptedConduct: boolean;
  acceptedDemoNotice: boolean;
}

export type SessionFieldErrors = Record<string, string>;

export interface SessionDemoConfirmation {
  demoId: string;
  participantName: string;
  sessionSlug: string;
  sessionTitle: string;
  speakerNames: string[];
  date: string;
  timeRange: string;
  duration: string;
  venue: string;
  format: string;
}

export function createEmptyParticipant(): ParticipantDetails {
  return {
    fullName: "",
    email: "",
    phone: "",
    college: "",
    branch: "",
    academicYear: "",
    prn: "",
    department: "",
  };
}

export function resolveSessionQueryParam(slug: string | null | undefined): {
  validSlug: string;
  status: PreselectionStatus;
  rawSlug: string;
} {
  const cleaned = slug?.trim() ?? "";
  if (!cleaned) {
    return { validSlug: "", status: "none", rawSlug: "" };
  }

  const found = getSessionBySlug(cleaned);
  if (!found) {
    return { validSlug: "", status: "invalid", rawSlug: cleaned };
  }

  if (!found.registrationAvailable) {
    return { validSlug: "", status: "unavailable", rawSlug: cleaned };
  }

  return { validSlug: found.slug, status: "preselected", rawSlug: cleaned };
}

export function buildInitialSessionRegState(
  initialSessionSlug: string,
): SessionRegistrationState {
  return {
    selectedSessionSlug: initialSessionSlug,
    participant: createEmptyParticipant(),
    acceptedRules: false,
    acceptedConduct: false,
    acceptedDemoNotice: false,
  };
}

export function hasSessionRegProgress(
  state: SessionRegistrationState,
): boolean {
  if (state.selectedSessionSlug) return true;
  if (
    state.acceptedRules ||
    state.acceptedConduct ||
    state.acceptedDemoNotice
  ) {
    return true;
  }
  return Object.values(state.participant).some((v) => v.trim().length > 0);
}

/**
 * Generates a browser-local demo confirmation ID (e.g. DEMO-SS-K7M2).
 * Never persisted or treated as an official ticket.
 */
export function generateDemoSessionId(prefix: string): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const length = 4;
  let code = "";

  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const bytes = new Uint32Array(length);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < length; i += 1) {
      code += alphabet[bytes[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < length; i += 1) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }

  return `${prefix}${code}`;
}
