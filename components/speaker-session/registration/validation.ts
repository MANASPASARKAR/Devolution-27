import {
  getSessionBySlug,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { isValidEmail, isValidPhone } from "@/lib/validation";
import type {
  SessionFieldErrors,
  SessionRegistrationState,
  SessionRegStepNumber,
} from "./types";

export function validateSessionStep1(
  state: SessionRegistrationState,
): SessionFieldErrors {
  const errors: SessionFieldErrors = {};

  if (!state.selectedSessionSlug) {
    errors.selectedSessionSlug = "Select one available session to continue.";
    return errors;
  }

  const found = getSessionBySlug(state.selectedSessionSlug);
  if (!found) {
    errors.selectedSessionSlug =
      "The selected session is not valid. Please choose a session from the list.";
  } else if (!found.registrationAvailable) {
    errors.selectedSessionSlug =
      "Registration preview is currently unavailable for this session. Select another session.";
  }

  return errors;
}

export function validateSessionStep2(
  state: SessionRegistrationState,
): SessionFieldErrors {
  const errors: SessionFieldErrors = {};
  const { participant } = state;
  const {
    academicYears,
    collectPrn,
    requirePrn,
    prnLabel,
    collectDepartment,
    requireDepartment,
    departmentLabel,
  } = SPEAKER_SESSION_CONFIG.registration;

  if (participant.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }

  const email = participant.email.trim().toLowerCase();
  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!isValidEmail(email)) {
    errors.email = "Enter a valid email address.";
  }

  const phone = participant.phone.trim();
  if (!phone) {
    errors.phone = "Enter your phone number.";
  } else if (!isValidPhone(phone)) {
    errors.phone = "Enter a valid phone number (10–15 digits).";
  }

  if (participant.college.trim().length < 2) {
    errors.college = "Enter your college or university name.";
  }

  if (participant.branch.trim().length < 2) {
    errors.branch = "Enter your branch or course.";
  }

  if (
    !participant.academicYear ||
    !academicYears.includes(participant.academicYear)
  ) {
    errors.academicYear = "Select your current academic year.";
  }

  if (collectPrn && requirePrn && participant.prn.trim().length < 2) {
    errors.prn = `Enter your ${prnLabel}.`;
  }

  if (
    collectDepartment &&
    requireDepartment &&
    participant.department.trim().length < 2
  ) {
    errors.department = `Enter your ${departmentLabel}.`;
  }

  return errors;
}

export function validateSessionStep3(
  state: SessionRegistrationState,
): SessionFieldErrors {
  const errors: SessionFieldErrors = {};

  if (!state.acceptedRules) {
    errors.acceptedRules =
      "Confirm acknowledgement of the provisional session guidelines.";
  }

  if (!state.acceptedConduct) {
    errors.acceptedConduct =
      "Confirm agreement with the GDG on Campus Code of Conduct.";
  }

  if (!state.acceptedDemoNotice) {
    errors.acceptedDemoNotice =
      "Acknowledge that this preview does not reserve an official seat or save data.";
  }

  return errors;
}

export function validateSessionStep(
  step: SessionRegStepNumber,
  state: SessionRegistrationState,
): SessionFieldErrors {
  if (step === 1) return validateSessionStep1(state);
  if (step === 2) return validateSessionStep2(state);
  return validateSessionStep3(state);
}

export function validateAllSessionSteps(state: SessionRegistrationState): {
  errors: SessionFieldErrors;
  firstInvalidStep: SessionRegStepNumber | null;
} {
  let combined: SessionFieldErrors = {};
  let firstInvalidStep: SessionRegStepNumber | null = null;

  for (const step of [1, 2, 3] as const) {
    const stepErr = validateSessionStep(step, state);
    if (Object.keys(stepErr).length > 0 && firstInvalidStep === null) {
      firstInvalidStep = step;
    }
    combined = { ...combined, ...stepErr };
  }

  return { errors: combined, firstInvalidStep };
}
