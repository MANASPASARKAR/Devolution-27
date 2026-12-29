"use client";

import { useMemo, useRef, useState } from "react";
import { hackathonConfig } from "@/lib/hackathon-config";
import { CheckCircleIcon, InfoIcon } from "./icons";

interface MemberFields {
  fullName: string;
  email: string;
  college: string;
}

interface FormState {
  teamName: string;
  teamSize: number;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  college: string;
  course: string;
  academicYear: string;
  members: MemberFields[];
  preferredTrack: string;
  acceptedRules: boolean;
}

type FieldErrors = Record<string, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s()-]+$/;

function createEmptyMember(): MemberFields {
  return { fullName: "", email: "", college: "" };
}

function buildInitialState(): FormState {
  const { defaultTeamSize, maxTeamSize } = hackathonConfig.registration;
  const maxExtraMembers = Math.max(0, maxTeamSize - 1);

  return {
    teamName: "",
    teamSize: defaultTeamSize,
    leaderName: "",
    leaderEmail: "",
    leaderPhone: "",
    college: "",
    course: "",
    academicYear: "",
    members: Array.from({ length: maxExtraMembers }, () => createEmptyMember()),
    preferredTrack: "",
    acceptedRules: false,
  };
}

function validateForm(state: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const { minTeamSize, maxTeamSize, academicYears } =
    hackathonConfig.registration;

  if (state.teamName.trim().length < 2) {
    errors.teamName = "Enter a team name (at least 2 characters).";
  }

  if (
    !Number.isInteger(state.teamSize) ||
    state.teamSize < minTeamSize ||
    state.teamSize > maxTeamSize
  ) {
    errors.teamSize = `Select a team size between ${minTeamSize} and ${maxTeamSize}.`;
  }

  if (state.leaderName.trim().length < 2) {
    errors.leaderName = "Enter the team leader's full name.";
  }

  const normalizedLeaderEmail = state.leaderEmail.trim().toLowerCase();
  if (!normalizedLeaderEmail) {
    errors.leaderEmail = "Enter the team leader's email address.";
  } else if (!EMAIL_PATTERN.test(normalizedLeaderEmail)) {
    errors.leaderEmail = "Enter a valid email address.";
  }

  const trimmedPhone = state.leaderPhone.trim();
  const digitCount = trimmedPhone.replace(/\D/g, "").length;
  if (!trimmedPhone) {
    errors.leaderPhone = "Enter a contact phone number.";
  } else if (
    !PHONE_ALLOWED_PATTERN.test(trimmedPhone) ||
    digitCount < 10 ||
    digitCount > 15
  ) {
    errors.leaderPhone = "Enter a valid phone number (10–15 digits).";
  }

  if (state.college.trim().length < 2) {
    errors.college = "Enter your college or university name.";
  }

  if (state.course.trim().length < 2) {
    errors.course = "Enter your course or degree program.";
  }

  if (!state.academicYear || !academicYears.includes(state.academicYear)) {
    errors.academicYear = "Select your current academic year.";
  }

  const seenEmails = new Set<string>();
  if (normalizedLeaderEmail && EMAIL_PATTERN.test(normalizedLeaderEmail)) {
    seenEmails.add(normalizedLeaderEmail);
  }

  const additionalMemberCount = Math.max(0, state.teamSize - 1);
  for (let i = 0; i < additionalMemberCount; i += 1) {
    const member = state.members[i] ?? createEmptyMember();
    const prefix = `member-${i}`;

    if (member.fullName.trim().length < 2) {
      errors[`${prefix}-fullName`] = `Enter Member ${i + 2}'s full name.`;
    }

    const normalizedEmail = member.email.trim().toLowerCase();
    if (!normalizedEmail) {
      errors[`${prefix}-email`] = `Enter Member ${i + 2}'s email address.`;
    } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
      errors[`${prefix}-email`] = `Enter a valid email address for Member ${i + 2}.`;
    } else if (seenEmails.has(normalizedEmail)) {
      errors[`${prefix}-email`] = "Each team member must use a unique email address.";
    } else {
      seenEmails.add(normalizedEmail);
    }

    if (member.college.trim().length < 2) {
      errors[`${prefix}-college`] = `Enter Member ${i + 2}'s college or university.`;
    }
  }

  if (!state.acceptedRules) {
    errors.acceptedRules =
      "Confirm acknowledgment of the provisional participation rules to continue.";
  }

  return errors;
}

const inputBaseClass =
  "mt-2 block w-full rounded-xl border bg-[#08090B] px-4 py-3 text-sm text-white placeholder:text-[#71717A] transition-colors focus:border-[#4285F4] focus:outline-none";

const inputValidClass = "border-white/[0.12] hover:border-white/[0.22]";
const inputErrorClass = "border-[#EA4335]/80 hover:border-[#EA4335]";

function getInputClass(hasError: boolean, extra = "") {
  return `${inputBaseClass} ${hasError ? inputErrorClass : inputValidClass} ${extra}`;
}

export function RegistrationForm() {
  const { registration, tracks } = hackathonConfig;
  const [formState, setFormState] = useState<FormState>(buildInitialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [previewValidated, setPreviewValidated] = useState(false);
  const statusBannerRef = useRef<HTMLDivElement>(null);

  const teamSizeOptions = useMemo(() => {
    const options: number[] = [];
    for (
      let size = registration.minTeamSize;
      size <= registration.maxTeamSize;
      size += 1
    ) {
      options.push(size);
    }
    return options;
  }, [registration.minTeamSize, registration.maxTeamSize]);

  const additionalMemberCount = Math.max(0, formState.teamSize - 1);
  const activeErrorEntries = Object.entries(errors);

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    setPreviewValidated(false);
    if (hasAttemptedSubmit && errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const updateMemberField = (
    index: number,
    field: keyof MemberFields,
    value: string,
  ) => {
    setFormState((prev) => {
      const nextMembers = [...prev.members];
      const current = nextMembers[index] ?? createEmptyMember();
      nextMembers[index] = { ...current, [field]: value };
      return { ...prev, members: nextMembers };
    });
    setPreviewValidated(false);

    const errorKey = `member-${index}-${field}`;
    if (hasAttemptedSubmit && errors[errorKey]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[errorKey];
        return next;
      });
    }
  };

  const handleTeamSizeChange = (newSize: number) => {
    setFormState((prev) => ({ ...prev, teamSize: newSize }));
    setPreviewValidated(false);
    // Clear stale validation errors for member slots that are now hidden
    setErrors((prev) => {
      const next: FieldErrors = {};
      for (const [key, message] of Object.entries(prev)) {
        const match = key.match(/^member-(\d+)-/);
        if (!match || Number(match[1]) < newSize - 1) {
          next[key] = message;
        }
      }
      delete next.teamSize;
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const validationErrors = validateForm(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreviewValidated(false);
      requestAnimationFrame(() => {
        statusBannerRef.current?.focus();
      });
      return;
    }

    // Frontend-only mode: never pretend registration succeeded or save data.
    setPreviewValidated(true);
    requestAnimationFrame(() => {
      statusBannerRef.current?.focus();
    });
  };

  const handleReset = () => {
    setFormState(buildInitialState());
    setErrors({});
    setHasAttemptedSubmit(false);
    setPreviewValidated(false);
  };

  return (
    <div className="space-y-8">
      {/* Status / Validation feedback banner */}
      {hasAttemptedSubmit && activeErrorEntries.length > 0 && (
        <div
          ref={statusBannerRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-[#EA4335]/40 bg-[#EA4335]/[0.08] p-5 focus:outline-none"
        >
          <p className="text-sm font-semibold text-white">
            Please fix {activeErrorEntries.length}{" "}
            {activeErrorEntries.length === 1 ? "field" : "fields"} before
            validating the preview.
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#FECACA]">
            {activeErrorEntries.slice(0, 6).map(([fieldId, message]) => (
              <li key={fieldId}>
                <a
                  href={`#${fieldId}`}
                  className="underline decoration-[#EA4335]/60 underline-offset-2 hover:text-white"
                >
                  {message}
                </a>
              </li>
            ))}
            {activeErrorEntries.length > 6 && (
              <li>
                And {activeErrorEntries.length - 6} more inline{" "}
                {activeErrorEntries.length - 6 === 1 ? "error" : "errors"}{" "}
                below.
              </li>
            )}
          </ul>
        </div>
      )}

      {previewValidated && (
        <div
          ref={statusBannerRef}
          tabIndex={-1}
          role="status"
          className="rounded-2xl border border-[#4285F4]/40 bg-[#4285F4]/[0.09] p-6 focus:outline-none"
        >
          <div className="flex items-start gap-3.5">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#4285F4]" />
            <div className="space-y-2">
              <h2 className="text-base font-semibold text-white">
                Client-side validation passed — preview only
              </h2>
              <p className="text-sm leading-6 text-[#E4E4E7]">
                All entered fields for{" "}
                <span className="font-semibold text-white">
                  {formState.teamName.trim()}
                </span>{" "}
                ({formState.teamSize}{" "}
                {formState.teamSize === 1 ? "member" : "members"}) satisfy the
                preview validation checks.
              </p>
              <p className="text-sm leading-6 text-[#A1A1AA]">
                No registration has been submitted, no spot has been reserved,
                and no participant data has been transmitted or saved. Official
                registration submission will be enabled once the organizing team
                publishes final details.
              </p>
            </div>
          </div>
        </div>
      )}

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-8"
        aria-label="Hackathon registration preview form"
      >
        {/* 1. Team Information */}
        <fieldset className="rounded-2xl border border-white/[0.09] bg-[#111214] p-6 sm:p-8">
          <legend className="sr-only">Team information</legend>
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4285F4]">
                Section 01
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white">
                Team Information
              </h2>
            </div>
            {!registration.teamSizeConfirmed && (
              <span className="shrink-0 rounded-full border border-[#FBBC05]/35 bg-[#FBBC05]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#FBBC05]">
                Size TBA
              </span>
            )}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="teamName"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Team name{" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <input
                id="teamName"
                name="teamName"
                type="text"
                autoComplete="organization"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.teamName)}
                aria-describedby={errors.teamName ? "teamName-error" : undefined}
                value={formState.teamName}
                onChange={(e) => updateField("teamName", e.target.value)}
                placeholder="e.g. Null Pointers"
                className={getInputClass(Boolean(errors.teamName))}
              />
              {errors.teamName && (
                <p
                  id="teamName-error"
                  className="mt-2 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.teamName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="teamSize"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Team size (including leader){" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <select
                id="teamSize"
                name="teamSize"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.teamSize)}
                aria-describedby={
                  errors.teamSize ? "teamSize-error teamSize-hint" : "teamSize-hint"
                }
                value={formState.teamSize}
                onChange={(e) => handleTeamSizeChange(Number(e.target.value))}
                className={getInputClass(Boolean(errors.teamSize), "hk-select")}
              >
                {teamSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size} {size === 1 ? "Member (Solo)" : "Members"}
                  </option>
                ))}
              </select>
              <p
                id="teamSize-hint"
                className="mt-2 text-xs leading-5 text-[#A1A1AA]"
              >
                {registration.teamSizeNote}
              </p>
              {errors.teamSize && (
                <p
                  id="teamSize-error"
                  className="mt-1.5 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.teamSize}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* 2. Team Leader Information */}
        <fieldset className="rounded-2xl border border-white/[0.09] bg-[#111214] p-6 sm:p-8">
          <legend className="sr-only">Team leader information</legend>
          <div className="border-b border-white/[0.07] pb-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#EA4335]">
              Section 02
            </p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white">
              Team Leader Information
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Member 1 · Primary point of contact for the team.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="leaderName"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Full name{" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <input
                id="leaderName"
                name="leaderName"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.leaderName)}
                aria-describedby={
                  errors.leaderName ? "leaderName-error" : undefined
                }
                value={formState.leaderName}
                onChange={(e) => updateField("leaderName", e.target.value)}
                placeholder="Enter full name"
                className={getInputClass(Boolean(errors.leaderName))}
              />
              {errors.leaderName && (
                <p
                  id="leaderName-error"
                  className="mt-2 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.leaderName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="leaderEmail"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Email address{" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <input
                id="leaderEmail"
                name="leaderEmail"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.leaderEmail)}
                aria-describedby={
                  errors.leaderEmail ? "leaderEmail-error" : undefined
                }
                value={formState.leaderEmail}
                onChange={(e) => updateField("leaderEmail", e.target.value)}
                placeholder="leader@university.edu"
                className={getInputClass(Boolean(errors.leaderEmail))}
              />
              {errors.leaderEmail && (
                <p
                  id="leaderEmail-error"
                  className="mt-2 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.leaderEmail}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="leaderPhone"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Contact number{" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <input
                id="leaderPhone"
                name="leaderPhone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.leaderPhone)}
                aria-describedby={
                  errors.leaderPhone ? "leaderPhone-error" : undefined
                }
                value={formState.leaderPhone}
                onChange={(e) => updateField("leaderPhone", e.target.value)}
                placeholder="+91 98765 43210"
                className={getInputClass(Boolean(errors.leaderPhone))}
              />
              {errors.leaderPhone && (
                <p
                  id="leaderPhone-error"
                  className="mt-2 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.leaderPhone}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* 3. Academic Information */}
        <fieldset className="rounded-2xl border border-white/[0.09] bg-[#111214] p-6 sm:p-8">
          <legend className="sr-only">Academic information</legend>
          <div className="border-b border-white/[0.07] pb-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FBBC05]">
              Section 03
            </p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white">
              Academic Information
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Team leader&apos;s current academic affiliation.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="college"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                College or university{" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <input
                id="college"
                name="college"
                type="text"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.college)}
                aria-describedby={errors.college ? "college-error" : undefined}
                value={formState.college}
                onChange={(e) => updateField("college", e.target.value)}
                placeholder="e.g. MIT World Peace University, Pune"
                className={getInputClass(Boolean(errors.college))}
              />
              {errors.college && (
                <p
                  id="college-error"
                  className="mt-2 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.college}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="course"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Course{" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <input
                id="course"
                name="course"
                type="text"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.course)}
                aria-describedby={errors.course ? "course-error" : undefined}
                value={formState.course}
                onChange={(e) => updateField("course", e.target.value)}
                placeholder="e.g. B.Tech Computer Science"
                className={getInputClass(Boolean(errors.course))}
              />
              {errors.course && (
                <p
                  id="course-error"
                  className="mt-2 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.course}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="academicYear"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Academic year{" "}
                <span aria-hidden="true" className="text-[#EA4335]">
                  *
                </span>
              </label>
              <select
                id="academicYear"
                name="academicYear"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.academicYear)}
                aria-describedby={
                  errors.academicYear ? "academicYear-error" : undefined
                }
                value={formState.academicYear}
                onChange={(e) => updateField("academicYear", e.target.value)}
                className={getInputClass(
                  Boolean(errors.academicYear),
                  "hk-select",
                )}
              >
                <option value="">Select year</option>
                {registration.academicYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              {errors.academicYear && (
                <p
                  id="academicYear-error"
                  className="mt-2 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.academicYear}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* 4. Dynamic Team Member Information */}
        {additionalMemberCount > 0 && (
          <fieldset className="rounded-2xl border border-white/[0.09] bg-[#111214] p-6 sm:p-8">
            <legend className="sr-only">Team member information</legend>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#34A853]">
                  Section 04
                </p>
                <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white">
                  Team Member Information
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Showing {additionalMemberCount} additional{" "}
                  {additionalMemberCount === 1 ? "member" : "members"} based on
                  selected team size of {formState.teamSize}.
                </p>
              </div>
              <span className="rounded-full border border-white/[0.12] bg-[#08090B] px-3 py-1 font-mono text-[11px] text-[#E4E4E7]">
                {additionalMemberCount} / {additionalMemberCount} dynamic{" "}
                {additionalMemberCount === 1 ? "slot" : "slots"}
              </span>
            </div>

            <div className="mt-6 space-y-6">
              {Array.from({ length: additionalMemberCount }).map((_, index) => {
                const member = formState.members[index] ?? createEmptyMember();
                const memberNumber = index + 2;
                const nameKey = `member-${index}-fullName`;
                const emailKey = `member-${index}-email`;
                const collegeKey = `member-${index}-college`;

                return (
                  <div
                    key={`member-slot-${memberNumber}`}
                    className="rounded-xl border border-white/[0.07] bg-[#08090B]/60 p-5"
                  >
                    <h3 className="flex items-center gap-2.5 text-sm font-semibold text-white">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#34A853]/35 bg-[#34A853]/10 font-mono text-[11px] text-[#34A853]">
                        {memberNumber}
                      </span>
                      Team Member {memberNumber}
                    </h3>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor={nameKey}
                          className="block text-sm font-medium text-[#E4E4E7]"
                        >
                          Full name{" "}
                          <span aria-hidden="true" className="text-[#EA4335]">
                            *
                          </span>
                        </label>
                        <input
                          id={nameKey}
                          name={nameKey}
                          type="text"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors[nameKey])}
                          aria-describedby={
                            errors[nameKey] ? `${nameKey}-error` : undefined
                          }
                          value={member.fullName}
                          onChange={(e) =>
                            updateMemberField(index, "fullName", e.target.value)
                          }
                          placeholder={`Enter Member ${memberNumber}'s full name`}
                          className={getInputClass(Boolean(errors[nameKey]))}
                        />
                        {errors[nameKey] && (
                          <p
                            id={`${nameKey}-error`}
                            className="mt-2 text-xs font-medium text-[#FCA5A5]"
                          >
                            {errors[nameKey]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={emailKey}
                          className="block text-sm font-medium text-[#E4E4E7]"
                        >
                          Email address{" "}
                          <span aria-hidden="true" className="text-[#EA4335]">
                            *
                          </span>
                        </label>
                        <input
                          id={emailKey}
                          name={emailKey}
                          type="email"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors[emailKey])}
                          aria-describedby={
                            errors[emailKey] ? `${emailKey}-error` : undefined
                          }
                          value={member.email}
                          onChange={(e) =>
                            updateMemberField(index, "email", e.target.value)
                          }
                          placeholder="member@university.edu"
                          className={getInputClass(Boolean(errors[emailKey]))}
                        />
                        {errors[emailKey] && (
                          <p
                            id={`${emailKey}-error`}
                            className="mt-2 text-xs font-medium text-[#FCA5A5]"
                          >
                            {errors[emailKey]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={collegeKey}
                          className="block text-sm font-medium text-[#E4E4E7]"
                        >
                          College or university{" "}
                          <span aria-hidden="true" className="text-[#EA4335]">
                            *
                          </span>
                        </label>
                        <input
                          id={collegeKey}
                          name={collegeKey}
                          type="text"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors[collegeKey])}
                          aria-describedby={
                            errors[collegeKey]
                              ? `${collegeKey}-error`
                              : undefined
                          }
                          value={member.college}
                          onChange={(e) =>
                            updateMemberField(index, "college", e.target.value)
                          }
                          placeholder="College or university name"
                          className={getInputClass(Boolean(errors[collegeKey]))}
                        />
                        {errors[collegeKey] && (
                          <p
                            id={`${collegeKey}-error`}
                            className="mt-2 text-xs font-medium text-[#FCA5A5]"
                          >
                            {errors[collegeKey]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* 5. Additional Information */}
        <fieldset className="rounded-2xl border border-white/[0.09] bg-[#111214] p-6 sm:p-8">
          <legend className="sr-only">Additional information</legend>
          <div className="border-b border-white/[0.07] pb-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4285F4]">
              Section {additionalMemberCount > 0 ? "05" : "04"}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white">
              Additional Information
            </h2>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <label
                htmlFor="preferredTrack"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Preferred hackathon track{" "}
                <span className="font-normal text-[#A1A1AA]">(optional)</span>
              </label>
              <select
                id="preferredTrack"
                name="preferredTrack"
                value={formState.preferredTrack}
                onChange={(e) => updateField("preferredTrack", e.target.value)}
                className={getInputClass(false, "hk-select")}
                aria-describedby="preferredTrack-hint"
              >
                <option value="">Undecided / To be confirmed</option>
                {tracks.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.title} ({track.status})
                  </option>
                ))}
              </select>
              <p
                id="preferredTrack-hint"
                className="mt-2 text-xs leading-5 text-[#A1A1AA]"
              >
                Track options are provisional and subject to change before the
                official problem statement release.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#08090B]/60 p-4">
              <div className="flex items-start gap-3">
                <input
                  id="acceptedRules"
                  name="acceptedRules"
                  type="checkbox"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.acceptedRules)}
                  aria-describedby={
                    errors.acceptedRules ? "acceptedRules-error" : undefined
                  }
                  checked={formState.acceptedRules}
                  onChange={(e) =>
                    updateField("acceptedRules", e.target.checked)
                  }
                  className="mt-1 h-4 w-4 shrink-0 rounded border-white/25 bg-[#08090B] accent-[#4285F4]"
                />
                <label
                  htmlFor="acceptedRules"
                  className="text-sm leading-6 text-[#D4D4D8]"
                >
                  I acknowledge the provisional participation rules and understand
                  that official eligibility criteria, fees (
                  {registration.registrationFee}), and guidelines are TBA.{" "}
                  <span aria-hidden="true" className="text-[#EA4335]">
                    *
                  </span>
                </label>
              </div>
              {errors.acceptedRules && (
                <p
                  id="acceptedRules-error"
                  className="mt-2 pl-7 text-xs font-medium text-[#FCA5A5]"
                >
                  {errors.acceptedRules}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* Actions */}
        <div className="flex flex-col gap-5 rounded-2xl border border-white/[0.09] bg-[#111214] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3 text-xs leading-5 text-[#A1A1AA]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4285F4]" />
            <p className="max-w-md">
              Frontend-only preview: clicking validate checks your inputs
              locally. No data is transmitted or saved.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/[0.15] px-5 text-sm font-medium text-[#D4D4D8] transition-colors hover:border-white/30 hover:bg-white/[0.05] hover:text-white"
            >
              Clear Form
            </button>
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#08090B] transition-colors hover:bg-[#E4E4E7]"
            >
              Validate Preview
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
