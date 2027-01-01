"use client";

import {
  getSessionBySlug,
  getSpeakersForSession,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { GDG_ACCENTS } from "@/config/site";
import { InfoIcon } from "@/components/ui/Icons";
import type {
  SessionFieldErrors,
  SessionRegistrationState,
  SessionRegStepNumber,
} from "./types";

interface StepSessionReviewProps {
  state: SessionRegistrationState;
  errors: SessionFieldErrors;
  onEditStep: (step: SessionRegStepNumber) => void;
  onConsentChange: (
    key: "acceptedRules" | "acceptedConduct" | "acceptedDemoNotice",
    checked: boolean,
  ) => void;
}

export function StepSessionReview({
  state,
  errors,
  onEditStep,
  onConsentChange,
}: StepSessionReviewProps) {
  const { registration } = SPEAKER_SESSION_CONFIG;
  const session = getSessionBySlug(state.selectedSessionSlug);
  const speakers = session ? getSpeakersForSession(session) : [];
  const accentHex = session ? GDG_ACCENTS[session.accent].hex : "#4384F3";

  const pRows: Array<{ label: string; value: string }> = [
    { label: "Full name", value: state.participant.fullName || "—" },
    { label: "Email", value: state.participant.email || "—" },
    { label: "Phone", value: state.participant.phone || "—" },
    { label: "College", value: state.participant.college || "—" },
    { label: "Branch / course", value: state.participant.branch || "—" },
    { label: "Academic year", value: state.participant.academicYear || "—" },
  ];
  if (registration.collectPrn && state.participant.prn.trim()) {
    pRows.push({ label: registration.prnLabel, value: state.participant.prn });
  }
  if (registration.collectDepartment && state.participant.department.trim()) {
    pRows.push({
      label: registration.departmentLabel,
      value: state.participant.department,
    });
  }

  return (
    <div className="space-y-6">
      {/* Selected Session Summary */}
      <section className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.08)] pb-3">
          <h3 className="text-[16px] font-medium text-[#F3F2EE]">
            01 · Selected session
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(1)}
            className="text-[13px] font-medium text-[#4384F3] hover:text-[#F3F2EE]"
          >
            Change session
          </button>
        </div>

        {session ? (
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-mono text-[rgba(243,242,238,0.62)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentHex }}
                />
                {session.code} · {session.format}
              </span>
              <span className="rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2 py-0.5 text-[#F3F2EE]">
                {session.category}
              </span>
            </div>
            <p className="text-[19px] font-medium leading-6 text-[#F3F2EE]">
              {session.title}
            </p>
            <dl className="grid gap-3 pt-1 text-[13px] sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                  SPEAKER(S)
                </dt>
                <dd className="mt-0.5 text-[#F3F2EE]">
                  {speakers.map((s) => s.fullName).join(", ")}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                  DATE &amp; TIME
                </dt>
                <dd className="mt-0.5 tabular-nums text-[#F3F2EE]">
                  {session.dayLabel} · {session.startTime}–{session.endTime}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                  VENUE
                </dt>
                <dd className="mt-0.5 text-[#F3F2EE]">{session.venue}</dd>
              </div>
            </dl>
          </div>
        ) : (
          <p className="mt-3 text-[14px] text-[#D94B4B]">No session selected.</p>
        )}
      </section>

      {/* Participant Summary */}
      <section className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.08)] pb-3">
          <h3 className="text-[16px] font-medium text-[#F3F2EE]">
            02 · Participant details
          </h3>
          <button
            type="button"
            onClick={() => onEditStep(2)}
            className="text-[13px] font-medium text-[#4384F3] hover:text-[#F3F2EE]"
          >
            Edit details
          </button>
        </div>

        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {pRows.map((row) => (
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
      </section>

      {/* Explicit Frontend-Only Notice */}
      <div
        role="note"
        className="flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.74)]"
      >
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
        <p>{registration.consents.demoNotice}</p>
      </div>

      {/* Required Acknowledgements */}
      <fieldset className="space-y-3 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#090909] p-5">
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
        ].map((item) => {
          const err = errors[item.id];
          return (
            <div
              key={item.id}
              className="border-b border-[rgba(243,242,238,0.08)] pb-3 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <input
                  id={item.id}
                  name={item.id}
                  type="checkbox"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(err)}
                  aria-describedby={err ? `${item.id}-error` : undefined}
                  checked={item.checked}
                  onChange={(e) => onConsentChange(item.id, e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 rounded-none accent-[#4384F3]"
                />
                <label
                  htmlFor={item.id}
                  className="text-[14px] leading-5 text-[#F3F2EE]"
                >
                  {item.label}{" "}
                  <span aria-hidden="true" className="text-[#D94B4B]">
                    *
                  </span>
                </label>
              </div>
              {err && (
                <p
                  id={`${item.id}-error`}
                  className="mt-1.5 pl-7 text-[13px] text-[#D94B4B]"
                >
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </fieldset>
    </div>
  );
}
