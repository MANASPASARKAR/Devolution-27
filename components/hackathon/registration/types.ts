import { hackathonConfig } from "@/config/hackathon";

export type RegistrationStepNumber = 1 | 2 | 3 | 4;

export interface PersonFields {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  branch: string;
  academicYear: string;
  prn: string;
  department: string;
  githubUrl: string;
}

export interface RegistrationFormState {
  teamName: string;
  trackId: string;
  teamSize: number;
  leader: PersonFields;
  /** Always allocated up to maxTeamSize - 1 so member inputs persist across resize. */
  members: PersonFields[];
  teamGithubUrl: string;
  acceptedRules: boolean;
  acceptedConduct: boolean;
  acceptedDemoNotice: boolean;
}

export type FieldErrors = Record<string, string>;

export interface DemoConfirmationRecord {
  demoId: string;
  teamName: string;
  trackId: string;
  trackTitle: string;
  teamSize: number;
  generatedAtLabel: string;
}

export function createEmptyPerson(): PersonFields {
  return {
    fullName: "",
    email: "",
    phone: "",
    college: "",
    branch: "",
    academicYear: "",
    prn: "",
    department: "",
    githubUrl: "",
  };
}

export function isValidTrackId(trackId: string | null | undefined): boolean {
  if (!trackId) return false;
  return hackathonConfig.tracks.some((track) => track.id === trackId);
}

export function buildInitialRegistrationState(
  preselectedTrackId?: string | null,
): RegistrationFormState {
  const { defaultTeamSize, maxTeamSize } = hackathonConfig.registration;
  const maxExtraMembers = Math.max(0, maxTeamSize - 1);
  const validTrack = isValidTrackId(preselectedTrackId)
    ? (preselectedTrackId as string)
    : "";

  return {
    teamName: "",
    trackId: validTrack,
    teamSize: defaultTeamSize,
    leader: createEmptyPerson(),
    members: Array.from({ length: maxExtraMembers }, () => createEmptyPerson()),
    teamGithubUrl: "",
    acceptedRules: false,
    acceptedConduct: false,
    acceptedDemoNotice: false,
  };
}

export function hasPersonData(person: PersonFields | undefined): boolean {
  if (!person) return false;
  return Object.values(person).some((value) => value.trim().length > 0);
}

export function isPersonComplete(person: PersonFields): boolean {
  const {
    collectPrn,
    requirePrn,
    collectDepartment,
    requireDepartment,
    collectMemberGithub,
    requireMemberGithub,
  } = hackathonConfig.registration;

  const baseComplete =
    person.fullName.trim().length > 0 &&
    person.email.trim().length > 0 &&
    person.phone.trim().length > 0 &&
    person.college.trim().length > 0 &&
    person.branch.trim().length > 0 &&
    person.academicYear.trim().length > 0;

  if (!baseComplete) return false;
  if (collectPrn && requirePrn && !person.prn.trim()) return false;
  if (collectDepartment && requireDepartment && !person.department.trim()) {
    return false;
  }
  if (collectMemberGithub && requireMemberGithub && !person.githubUrl.trim()) {
    return false;
  }
  return true;
}

export function hasAnyFormProgress(state: RegistrationFormState): boolean {
  if (state.teamName.trim() || state.trackId || state.teamGithubUrl.trim()) {
    return true;
  }
  if (
    state.acceptedRules ||
    state.acceptedConduct ||
    state.acceptedDemoNotice
  ) {
    return true;
  }
  if (hasPersonData(state.leader)) return true;
  return state.members.some((member) => hasPersonData(member));
}

/**
 * Generates a browser-local demo registration ID using Web Crypto when available.
 * Explicitly non-persisted and never treated as an official ticket.
 */
export function generateDemoRegistrationId(prefix: string): string {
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
