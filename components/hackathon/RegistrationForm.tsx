"use client";

import { useMemo, useRef, useState } from "react";
import { hackathonConfig } from "@/config/hackathon";
import { CheckCircleIcon, InfoIcon } from "@/components/ui/Icons";
import { isValidEmail, isValidPhone } from "@/lib/validation";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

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
  } else if (!isValidEmail(normalizedLeaderEmail)) {
    errors.leaderEmail = "Enter a valid email address.";
  }

  const trimmedPhone = state.leaderPhone.trim();
  if (!trimmedPhone) {
    errors.leaderPhone = "Enter a contact phone number.";
  } else if (!isValidPhone(trimmedPhone)) {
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
  if (normalizedLeaderEmail && isValidEmail(normalizedLeaderEmail)) {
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
    } else if (!isValidEmail(normalizedEmail)) {
      errors[`${prefix}-email`] =
        `Enter a valid email address for Member ${i + 2}.`;
    } else if (seenEmails.has(normalizedEmail)) {
      errors[`${prefix}-email`] =
        "Each team member must use a unique email address.";
    } else {
      seenEmails.add(normalizedEmail);
    }

    if (member.college.trim().length < 2) {
      errors[`${prefix}-college`] =
        `Enter Member ${i + 2}'s college or university.`;
    }
  }

  if (!state.acceptedRules) {
    errors.acceptedRules =
      "Confirm acknowledgment of the provisional participation rules to continue.";
  }

  return errors;
}

const inputBaseClass =
  "mt-2 block min-h-[44px] w-full rounded-none border bg-[#111111] px-3.5 py-2.5 text-[16px] leading-6 text-[#F3F2EE] placeholder:text-[rgba(243,242,238,0.36)] transition-colors duration-[180ms]";

const inputValidClass =
  "hk-input border-[rgba(243,242,238,0.16)] hover:border-[rgba(243,242,238,0.28)]";
const inputErrorClass = "hk-input-error border-[#D94B4B]";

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
      {/* Validation error summary */}
      {hasAttemptedSubmit && activeErrorEntries.length > 0 && (
        <div
          ref={statusBannerRef}
          tabIndex={-1}
          role="alert"
          className="border border-[#D94B4B] bg-[#111111] p-5 focus:outline-none"
        >
          <p className="text-[14px] font-medium text-[#F3F2EE]">
            Please fix{" "}
            <span className="tabular-nums">{activeErrorEntries.length}</span>{" "}
            {activeErrorEntries.length === 1 ? "field" : "fields"} before
            validating the preview.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
            {activeErrorEntries.slice(0, 6).map(([fieldId, message]) => (
              <li key={fieldId}>
                <a
                  href={`#${fieldId}`}
                  className="text-[#F3F2EE] underline decoration-[#D94B4B] underline-offset-4 hover:text-[rgba(243,242,238,0.88)]"
                >
                  {message}
                </a>
              </li>
            ))}
            {activeErrorEntries.length > 6 && (
              <li>
                And{" "}
                <span className="tabular-nums">
                  {activeErrorEntries.length - 6}
                </span>{" "}
                more inline{" "}
                {activeErrorEntries.length - 6 === 1 ? "error" : "errors"}{" "}
                below.
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Preview-only validation success banner */}
      {previewValidated && (
        <div
          ref={statusBannerRef}
          tabIndex={-1}
          role="status"
          className="border border-[#4384F3] bg-[#111111] p-5 focus:outline-none"
        >
          <div className="flex items-start gap-3">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#4384F3]" />
            <div className="space-y-2">
              <h2 className="text-[16px] font-medium text-[#F3F2EE]">
                Client-side validation passed — preview only
              </h2>
              <p className="text-[14px] leading-5 text-[#F3F2EE]">
                All entered fields for{" "}
                <span className="font-medium">{formState.teamName.trim()}</span>{" "}
                (<span className="tabular-nums">{formState.teamSize}</span>{" "}
                {formState.teamSize === 1 ? "member" : "members"}) satisfy the
                preview validation checks.
              </p>
              <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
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
        className="divide-y divide-[rgba(243,242,238,0.16)] border-y border-[rgba(243,242,238,0.16)]"
        aria-label="Hackathon registration preview form"
      >
        {/* 1. Team information */}
        <fieldset className="py-8 md:py-10">
          <legend className="sr-only">Team information</legend>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="tabular-nums text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
                01
              </p>
              <h2 className="mt-1 text-[22px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
                Team information
              </h2>
            </div>
            {!registration.teamSizeConfirmed && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(243,242,238,0.08)] bg-[#111111] px-2.5 py-1.5 text-[14px] leading-5 text-[#F3F2EE]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#FABB05]"
                />
                Size TBA
              </span>
            )}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="teamName"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Team name{" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                style={{ transitionTimingFunction: MASTER_EASE }}
              />
              {errors.teamName && (
                <p
                  id="teamName-error"
                  className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.teamName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="teamSize"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Team size (including leader){" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                  errors.teamSize
                    ? "teamSize-error teamSize-hint"
                    : "teamSize-hint"
                }
                value={formState.teamSize}
                onChange={(e) => handleTeamSizeChange(Number(e.target.value))}
                className={getInputClass(Boolean(errors.teamSize), "hk-select")}
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                {teamSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size} {size === 1 ? "member (solo)" : "members"}
                  </option>
                ))}
              </select>
              <p
                id="teamSize-hint"
                className="mt-2 text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.62)]"
              >
                {registration.teamSizeNote}
              </p>
              {errors.teamSize && (
                <p
                  id="teamSize-error"
                  className="mt-1.5 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.teamSize}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* 2. Team leader information */}
        <fieldset className="py-8 md:py-10">
          <legend className="sr-only">Team leader information</legend>
          <div>
            <p className="tabular-nums text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              02
            </p>
            <h2 className="mt-1 text-[22px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
              Team leader information
            </h2>
            <p className="mt-1 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              Member 1 — primary point of contact for the team.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="leaderName"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Full name{" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                style={{ transitionTimingFunction: MASTER_EASE }}
              />
              {errors.leaderName && (
                <p
                  id="leaderName-error"
                  className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.leaderName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="leaderEmail"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Email address{" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                style={{ transitionTimingFunction: MASTER_EASE }}
              />
              {errors.leaderEmail && (
                <p
                  id="leaderEmail-error"
                  className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.leaderEmail}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="leaderPhone"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Contact number{" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                style={{ transitionTimingFunction: MASTER_EASE }}
              />
              {errors.leaderPhone && (
                <p
                  id="leaderPhone-error"
                  className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.leaderPhone}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* 3. Academic information */}
        <fieldset className="py-8 md:py-10">
          <legend className="sr-only">Academic information</legend>
          <div>
            <p className="tabular-nums text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              03
            </p>
            <h2 className="mt-1 text-[22px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
              Academic information
            </h2>
            <p className="mt-1 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              Team leader&apos;s current academic affiliation.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="college"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                College or university{" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                style={{ transitionTimingFunction: MASTER_EASE }}
              />
              {errors.college && (
                <p
                  id="college-error"
                  className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.college}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="course"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Course{" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                style={{ transitionTimingFunction: MASTER_EASE }}
              />
              {errors.course && (
                <p
                  id="course-error"
                  className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.course}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="academicYear"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Academic year{" "}
                <span aria-hidden="true" className="text-[#D94B4B]">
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
                style={{ transitionTimingFunction: MASTER_EASE }}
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
                  className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.academicYear}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* 4. Dynamic team member information */}
        {additionalMemberCount > 0 && (
          <fieldset className="py-8 md:py-10">
            <legend className="sr-only">Team member information</legend>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="tabular-nums text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
                  04
                </p>
                <h2 className="mt-1 text-[22px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
                  Team member information
                </h2>
                <p className="mt-1 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                  Showing{" "}
                  <span className="tabular-nums">{additionalMemberCount}</span>{" "}
                  additional{" "}
                  {additionalMemberCount === 1 ? "member" : "members"} based on
                  a team size of{" "}
                  <span className="tabular-nums">{formState.teamSize}</span>.
                </p>
              </div>
              <span className="tabular-nums rounded-full border border-[rgba(243,242,238,0.08)] bg-[#111111] px-2.5 py-1.5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                {additionalMemberCount} additional{" "}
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
                    className="border-t border-[rgba(243,242,238,0.08)] pt-6"
                  >
                    <h3 className="flex items-center gap-2.5 text-[16px] font-medium text-[#F3F2EE]">
                      <span className="tabular-nums text-[14px] text-[rgba(243,242,238,0.62)]">
                        {String(memberNumber).padStart(2, "0")}
                      </span>
                      Team member {memberNumber}
                    </h3>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor={nameKey}
                          className="block text-[14px] font-medium text-[#F3F2EE]"
                        >
                          Full name{" "}
                          <span aria-hidden="true" className="text-[#D94B4B]">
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
                          style={{ transitionTimingFunction: MASTER_EASE }}
                        />
                        {errors[nameKey] && (
                          <p
                            id={`${nameKey}-error`}
                            className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                          >
                            {errors[nameKey]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={emailKey}
                          className="block text-[14px] font-medium text-[#F3F2EE]"
                        >
                          Email address{" "}
                          <span aria-hidden="true" className="text-[#D94B4B]">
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
                          style={{ transitionTimingFunction: MASTER_EASE }}
                        />
                        {errors[emailKey] && (
                          <p
                            id={`${emailKey}-error`}
                            className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
                          >
                            {errors[emailKey]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={collegeKey}
                          className="block text-[14px] font-medium text-[#F3F2EE]"
                        >
                          College or university{" "}
                          <span aria-hidden="true" className="text-[#D94B4B]">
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
                          style={{ transitionTimingFunction: MASTER_EASE }}
                        />
                        {errors[collegeKey] && (
                          <p
                            id={`${collegeKey}-error`}
                            className="mt-2 text-[14px] leading-5 text-[#D94B4B]"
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

        {/* 5. Additional information */}
        <fieldset className="py-8 md:py-10">
          <legend className="sr-only">Additional information</legend>
          <div>
            <p className="tabular-nums text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              {additionalMemberCount > 0 ? "05" : "04"}
            </p>
            <h2 className="mt-1 text-[22px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
              Additional information
            </h2>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <label
                htmlFor="preferredTrack"
                className="block text-[14px] font-medium text-[#F3F2EE]"
              >
                Preferred hackathon track{" "}
                <span className="font-normal text-[rgba(243,242,238,0.62)]">
                  (optional)
                </span>
              </label>
              <select
                id="preferredTrack"
                name="preferredTrack"
                value={formState.preferredTrack}
                onChange={(e) => updateField("preferredTrack", e.target.value)}
                className={getInputClass(false, "hk-select")}
                style={{ transitionTimingFunction: MASTER_EASE }}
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
                className="mt-2 text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.62)]"
              >
                Track options are provisional and subject to change before the
                official problem statement release.
              </p>
            </div>

            <div className="border border-[rgba(243,242,238,0.16)] bg-[#111111] p-4">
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
                  className="mt-1 h-4 w-4 shrink-0 rounded-none border-[rgba(243,242,238,0.28)] bg-[#090909] accent-[#4384F3]"
                />
                <label
                  htmlFor="acceptedRules"
                  className="text-[14px] leading-5 text-[#F3F2EE]"
                >
                  I acknowledge the provisional participation rules and understand
                  that official eligibility criteria, fees (
                  <span className="tabular-nums">
                    {registration.registrationFee}
                  </span>
                  ), and guidelines are TBA.{" "}
                  <span aria-hidden="true" className="text-[#D94B4B]">
                    *
                  </span>
                </label>
              </div>
              {errors.acceptedRules && (
                <p
                  id="acceptedRules-error"
                  className="mt-2 pl-7 text-[14px] leading-5 text-[#D94B4B]"
                >
                  {errors.acceptedRules}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* Actions */}
        <div className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between md:py-10">
          <div className="flex items-start gap-2.5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
            <p className="max-w-[44ch]">
              Frontend-only preview: clicking validate checks your inputs
              locally. No data is transmitted or saved.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#090909] px-6 text-[16px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)] hover:bg-[#111111]"
              style={{ transitionTimingFunction: MASTER_EASE }}
            >
              Clear form
            </button>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F3F2EE] px-6 text-[16px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)]"
              style={{ transitionTimingFunction: MASTER_EASE }}
            >
              Validate preview
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
