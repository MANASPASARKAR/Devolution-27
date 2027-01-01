"use client";

import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { InfoIcon } from "@/components/ui/Icons";
import {
  createEmptyPerson,
  type FieldErrors,
  type PersonFields,
  type RegistrationFormState,
  type RegistrationStepNumber,
} from "./types";

interface StepReviewProps {
  state: RegistrationFormState;
  errors: FieldErrors;
  onEditStep: (step: RegistrationStepNumber, memberIndex?: number) => void;
  onConsentChange: (
    key: "acceptedRules" | "acceptedConduct" | "acceptedDemoNotice",
    checked: boolean,
  ) => void;
}

function PersonSummaryRows({ person }: { person: PersonFields }) {
  const { collectPrn, prnLabel, collectDepartment, departmentLabel, collectMemberGithub } =
    hackathonConfig.registration;

  const rows: Array<{ label: string; value: string }> = [
    { label: "Full name", value: person.fullName || "—" },
    { label: "Email", value: person.email || "—" },
    { label: "Phone", value: person.phone || "—" },
    { label: "College", value: person.college || "—" },
    { label: "Branch / course", value: person.branch || "—" },
    { label: "Academic year", value: person.academicYear || "—" },
  ];

  if (collectPrn && person.prn.trim()) {
    rows.push({ label: prnLabel, value: person.prn });
  }
  if (collectDepartment && person.department.trim()) {
    rows.push({ label: departmentLabel, value: person.department });
  }
  if (collectMemberGithub && person.githubUrl.trim()) {
    rows.push({ label: "GitHub", value: person.githubUrl });
  }

  return (
    <dl className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {rows.map((row) => (
        <div key={row.label} className="min-w-0">
          <dt className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.46)]">
            {row.label.toUpperCase()}
          </dt>
          <dd className="mt-0.5 truncate text-[14px] text-[#F3F2EE]">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Step 4: Structured read-only summary with direct jump-to-edit actions,
 * required acknowledgements, and explicit frontend-only demonstration notice.
 */
export function StepReview({
  state,
  errors,
  onEditStep,
  onConsentChange,
}: StepReviewProps) {
  const { tracks, registration } = hackathonConfig;
  const selectedTrack = tracks.find((t) => t.id === state.trackId);
  const trackAccent = selectedTrack
    ? accentStyles[selectedTrack.accent]
    : null;
  const additionalCount = Math.max(0, state.teamSize - 1);

  return (
    <div className="space-y-6">
      {/* 1. Team Details Summary */}
      <section className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.08)] pb-3">
          <h3 className="text-[16px] font-medium text-[#F3F2EE]">
            01 · Team details
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(1)}
            className="text-[13px] font-medium text-[#4384F3] transition-colors hover:text-[#F3F2EE]"
          >
            Edit
          </button>
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.46)]">
              TEAM NAME
            </dt>
            <dd className="mt-1 text-[15px] font-medium text-[#F3F2EE]">
              {state.teamName || "—"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.46)]">
              TRACK
            </dt>
            <dd className="mt-1 inline-flex items-center gap-2 text-[15px] font-medium text-[#F3F2EE]">
              {trackAccent && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: trackAccent.hex }}
                />
              )}
              <span>{selectedTrack?.shortTitle ?? "—"}</span>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.46)]">
              TEAM SIZE
            </dt>
            <dd className="mt-1 tabular-nums text-[15px] font-medium text-[#F3F2EE]">
              {state.teamSize} {state.teamSize === 1 ? "member" : "members"}
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Team Leader Summary */}
      <section className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.08)] pb-3">
          <h3 className="text-[16px] font-medium text-[#F3F2EE]">
            02 · Team leader (Member 1)
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(2)}
            className="text-[13px] font-medium text-[#4384F3] transition-colors hover:text-[#F3F2EE]"
          >
            Edit
          </button>
        </div>
        <PersonSummaryRows person={state.leader} />
      </section>

      {/* 3. Additional Members + GitHub Summary */}
      <section className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.08)] pb-3">
          <h3 className="text-[16px] font-medium text-[#F3F2EE]">
            03 · Team members &amp; GitHub
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(3, 0)}
            className="text-[13px] font-medium text-[#4384F3] transition-colors hover:text-[#F3F2EE]"
          >
            Edit
          </button>
        </div>

        <div className="space-y-5">
          {Array.from({ length: additionalCount }).map((_, idx) => {
            const member = state.members[idx] ?? createEmptyPerson();
            return (
              <div
                key={`summary-member-${idx}`}
                className={
                  idx > 0
                    ? "border-t border-[rgba(243,242,238,0.08)] pt-4"
                    : ""
                }
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="tabular-nums font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.62)]">
                    MEMBER {idx + 2}
                  </span>
                  <button
                    type="button"
                    onClick={() => onEditStep(3, idx)}
                    className="text-[12px] text-[rgba(243,242,238,0.58)] transition-colors hover:text-[#F3F2EE]"
                  >
                    Edit Member {idx + 2}
                  </button>
                </div>
                <PersonSummaryRows person={member} />
              </div>
            );
          })}

          {registration.collectTeamGithub && (
            <div className="border-t border-[rgba(243,242,238,0.08)] pt-4">
              <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.46)]">
                TEAM GITHUB
              </p>
              <p className="mt-1 break-all text-[14px] text-[#F3F2EE]">
                {state.teamGithubUrl.trim() || "Not provided (optional)"}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Frontend-Only Notice */}
      <div
        role="note"
        className="flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#111111] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.72)]"
      >
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
        <p>{registration.consents.demoNotice}</p>
      </div>

      {/* Required Acknowledgements */}
      <fieldset className="space-y-3 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-5">
        <legend className="sr-only">Acknowledgements and consent</legend>

        {[
          {
            id: "acceptedRules" as const,
            label: registration.consents.rulesLabel,
            checked: state.acceptedRules,
          },
          {
            id: "acceptedConduct" as const,
            label: registration.consents.conductLabel,
            checked: state.acceptedConduct,
          },
          {
            id: "acceptedDemoNotice" as const,
            label: registration.consents.demoConsentLabel,
            checked: state.acceptedDemoNotice,
          },
        ].map((consent) => {
          const errorMsg = errors[consent.id];
          return (
            <div
              key={consent.id}
              className={`border-b border-[rgba(243,242,238,0.08)] pb-3 last:border-b-0 last:pb-0`}
            >
              <div className="flex items-start gap-3">
                <input
                  id={consent.id}
                  name={consent.id}
                  type="checkbox"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errorMsg)}
                  aria-describedby={errorMsg ? `${consent.id}-error` : undefined}
                  checked={consent.checked}
                  onChange={(e) => onConsentChange(consent.id, e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 rounded-none border-[rgba(243,242,238,0.3)] bg-[#090909] accent-[#4384F3]"
                />
                <label
                  htmlFor={consent.id}
                  className="text-[14px] leading-5 text-[#F3F2EE]"
                >
                  {consent.label}{" "}
                  <span aria-hidden="true" className="text-[#D94B4B]">
                    *
                  </span>
                </label>
              </div>
              {errorMsg && (
                <p
                  id={`${consent.id}-error`}
                  className="mt-1.5 pl-7 text-[13px] leading-5 text-[#D94B4B]"
                >
                  {errorMsg}
                </p>
              )}
            </div>
          );
        })}
      </fieldset>
    </div>
  );
}
