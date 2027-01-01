import { hackathonConfig } from "@/config/hackathon";
import {
  isValidEmail,
  isValidGitHubUrl,
  isValidPhone,
  normalizePhoneDigits,
} from "@/lib/validation";
import {
  createEmptyPerson,
  isValidTrackId,
  type FieldErrors,
  type PersonFields,
  type RegistrationFormState,
  type RegistrationStepNumber,
} from "./types";

function validatePersonFields(
  person: PersonFields,
  prefix: string,
  label: string,
  errors: FieldErrors,
) {
  const {
    academicYears,
    collectPrn,
    requirePrn,
    prnLabel,
    collectDepartment,
    requireDepartment,
    departmentLabel,
    collectMemberGithub,
    requireMemberGithub,
  } = hackathonConfig.registration;

  // Accept any non-empty real personal name (Unicode, hyphens, single names, initials).
  if (person.fullName.trim().length < 2) {
    errors[`${prefix}-fullName`] = `Enter ${label}'s full name.`;
  }

  const email = person.email.trim().toLowerCase();
  if (!email) {
    errors[`${prefix}-email`] = `Enter ${label}'s email address.`;
  } else if (!isValidEmail(email)) {
    errors[`${prefix}-email`] = `Enter a valid email address for ${label}.`;
  }

  const phone = person.phone.trim();
  if (!phone) {
    errors[`${prefix}-phone`] = `Enter ${label}'s phone number.`;
  } else if (!isValidPhone(phone)) {
    errors[`${prefix}-phone`] =
      `Enter a valid phone number (10–15 digits) for ${label}.`;
  }

  if (person.college.trim().length < 2) {
    errors[`${prefix}-college`] = `Enter ${label}'s college or university.`;
  }

  if (person.branch.trim().length < 2) {
    errors[`${prefix}-branch`] = `Enter ${label}'s branch or course.`;
  }

  if (!person.academicYear || !academicYears.includes(person.academicYear)) {
    errors[`${prefix}-academicYear`] = `Select ${label}'s academic year.`;
  }

  if (collectPrn && requirePrn && person.prn.trim().length < 2) {
    errors[`${prefix}-prn`] = `Enter ${label}'s ${prnLabel}.`;
  }

  if (
    collectDepartment &&
    requireDepartment &&
    person.department.trim().length < 2
  ) {
    errors[`${prefix}-department`] = `Enter ${label}'s ${departmentLabel}.`;
  }

  if (collectMemberGithub) {
    const github = person.githubUrl.trim();
    if (requireMemberGithub && !github) {
      errors[`${prefix}-githubUrl`] = `Enter ${label}'s GitHub URL.`;
    } else if (github && !isValidGitHubUrl(github)) {
      errors[`${prefix}-githubUrl`] =
        `Enter a valid github.com URL for ${label}.`;
    }
  }
}

export function validateStep1(state: RegistrationFormState): FieldErrors {
  const errors: FieldErrors = {};
  const { minTeamSize, maxTeamSize } = hackathonConfig.registration;

  if (state.teamName.trim().length < 2) {
    errors.teamName = "Enter a team name (at least 2 characters).";
  }

  if (!state.trackId || !isValidTrackId(state.trackId)) {
    errors.trackId = "Select a Hackathon track from the configured options.";
  }

  if (
    !Number.isInteger(state.teamSize) ||
    state.teamSize < minTeamSize ||
    state.teamSize > maxTeamSize
  ) {
    errors.teamSize = `Select a team size between ${minTeamSize} and ${maxTeamSize}.`;
  }

  return errors;
}

export function validateStep2(state: RegistrationFormState): FieldErrors {
  const errors: FieldErrors = {};
  validatePersonFields(state.leader, "leader", "the team leader", errors);
  return errors;
}

export function validateStep3(state: RegistrationFormState): FieldErrors {
  const errors: FieldErrors = {};
  const { collectTeamGithub, requireTeamGithub } = hackathonConfig.registration;

  const seenEmails = new Map<string, string>();
  const seenPhones = new Map<string, string>();

  const leaderEmail = state.leader.email.trim().toLowerCase();
  if (leaderEmail && isValidEmail(leaderEmail)) {
    seenEmails.set(leaderEmail, "Team leader");
  }
  const leaderPhoneDigits = normalizePhoneDigits(state.leader.phone);
  if (leaderPhoneDigits && isValidPhone(state.leader.phone)) {
    seenPhones.set(leaderPhoneDigits, "Team leader");
  }

  const additionalCount = Math.max(0, state.teamSize - 1);
  for (let i = 0; i < additionalCount; i += 1) {
    const member = state.members[i] ?? createEmptyPerson();
    const prefix = `member-${i}`;
    const label = `Member ${i + 2}`;

    validatePersonFields(member, prefix, label, errors);

    const emailKey = `${prefix}-email`;
    const normalizedEmail = member.email.trim().toLowerCase();
    if (!errors[emailKey] && normalizedEmail) {
      const existingOwner = seenEmails.get(normalizedEmail);
      if (existingOwner) {
        errors[emailKey] =
          `Duplicate email: already entered for ${existingOwner}. Each member needs a unique email.`;
      } else {
        seenEmails.set(normalizedEmail, label);
      }
    }

    const phoneKey = `${prefix}-phone`;
    const phoneDigits = normalizePhoneDigits(member.phone);
    if (!errors[phoneKey] && phoneDigits) {
      const existingOwner = seenPhones.get(phoneDigits);
      if (existingOwner) {
        errors[phoneKey] =
          `Duplicate phone number: already entered for ${existingOwner}. Each member needs a unique phone number.`;
      } else {
        seenPhones.set(phoneDigits, label);
      }
    }
  }

  if (collectTeamGithub) {
    const trimmedGithub = state.teamGithubUrl.trim();
    if (requireTeamGithub && !trimmedGithub) {
      errors.teamGithubUrl = "Enter your team's GitHub profile or repo URL.";
    } else if (trimmedGithub && !isValidGitHubUrl(trimmedGithub)) {
      errors.teamGithubUrl =
        "Enter a valid GitHub URL (e.g. https://github.com/org/repo).";
    }
  }

  return errors;
}

export function validateStep4(state: RegistrationFormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!state.acceptedRules) {
    errors.acceptedRules =
      "Confirm acknowledgement of the provisional participation rules.";
  }

  if (!state.acceptedConduct) {
    errors.acceptedConduct =
      "Confirm agreement with the GDG on Campus Code of Conduct.";
  }

  if (!state.acceptedDemoNotice) {
    errors.acceptedDemoNotice =
      "Acknowledge that this preview does not submit or save registration data.";
  }

  return errors;
}

export function validateStep(
  step: RegistrationStepNumber,
  state: RegistrationFormState,
): FieldErrors {
  if (step === 1) return validateStep1(state);
  if (step === 2) return validateStep2(state);
  if (step === 3) return validateStep3(state);
  return validateStep4(state);
}

export function validateAllSteps(state: RegistrationFormState): {
  errors: FieldErrors;
  firstInvalidStep: RegistrationStepNumber | null;
} {
  const steps: RegistrationStepNumber[] = [1, 2, 3, 4];
  let combined: FieldErrors = {};
  let firstInvalidStep: RegistrationStepNumber | null = null;

  for (const step of steps) {
    const stepErrors = validateStep(step, state);
    if (Object.keys(stepErrors).length > 0 && firstInvalidStep === null) {
      firstInvalidStep = step;
    }
    combined = { ...combined, ...stepErrors };
  }

  return { errors: combined, firstInvalidStep };
}

/** Extracts the member tab index if an error key belongs to `member-<i>-*`. */
export function getMemberIndexFromErrorKey(key: string): number | null {
  const match = key.match(/^member-(\d+)-/);
  return match ? Number(match[1]) : null;
}
