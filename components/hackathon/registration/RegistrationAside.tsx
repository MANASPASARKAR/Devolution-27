"use client";

import Image from "next/image";
import { useState } from "react";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { InfoIcon } from "@/components/ui/Icons";
import {
  isPersonComplete,
  type RegistrationFormState,
  type RegistrationStepNumber,
} from "./types";

interface RegistrationAsideProps {
  state: RegistrationFormState;
  currentStep: RegistrationStepNumber;
  isConfirmed: boolean;
}

/**
 * Editorial desktop context rail displaying a live squad-slot schematic,
 * subtle temp event photography, snapshot metadata, and contextual step tips.
 * Compact/deferred below form on mobile to keep the form front and center.
 */
export function RegistrationAside({
  state,
  currentStep,
  isConfirmed,
}: RegistrationAsideProps) {
  const { event, tracks, registration } = hackathonConfig;
  const [imgFailed, setImgFailed] = useState(false);

  const stepMeta =
    registration.steps.find((s) => s.number === currentStep) ??
    registration.steps[0];
  const selectedTrack = tracks.find((t) => t.id === state.trackId);
  const trackAccent = selectedTrack
    ? accentStyles[selectedTrack.accent].hex
    : "#4384F3";

  const slotStatuses = Array.from({ length: state.teamSize }).map((_, idx) => {
    if (idx === 0) {
      return {
        label: "01 · Leader",
        complete: isPersonComplete(state.leader),
        name: state.leader.fullName.trim(),
      };
    }
    const m = state.members[idx - 1];
    return {
      label: `0${idx + 1} · Member ${idx + 1}`,
      complete: Boolean(m && isPersonComplete(m)),
      name: m?.fullName.trim() ?? "",
    };
  });

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      {/* Blueprint Visual Frame with Live Squad Roster Nodes */}
      <div className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-2.5">
        <div className="hk-cavity-dots relative overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] p-4">
          {!imgFailed && registration.media.sidePhoto.src && (
            <Image
              src={registration.media.sidePhoto.src}
              alt={registration.media.sidePhoto.alt}
              fill
              sizes="(min-width: 1024px) 340px, 100vw"
              onError={() => setImgFailed(true)}
              className={`object-cover opacity-[0.18] grayscale ${
                registration.media.sidePhoto.objectPosition ?? "object-center"
              }`}
            />
          )}

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.7)]">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="inline-flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FABB05]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
                </span>
                <span>HK-27</span>
              </span>
              <span>{isConfirmed ? "DEMO READY" : `STEP 0${currentStep}/04`}</span>
            </div>

            <div>
              <p className="text-[16px] font-medium leading-5 text-[#F3F2EE]">
                {state.teamName.trim() || "Untitled team"}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-[rgba(243,242,238,0.68)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: trackAccent }}
                />
                <span>
                  {selectedTrack?.shortTitle ?? "Track not selected yet"}
                </span>
              </p>
            </div>

            {/* Live Squad Slot Schematic */}
            <ul className="space-y-1.5 border-t border-[rgba(243,242,238,0.12)] pt-3">
              {slotStatuses.map((slot) => (
                <li
                  key={slot.label}
                  className="flex items-center justify-between gap-2 rounded-md border border-[rgba(243,242,238,0.1)] bg-[#090909]/85 px-2.5 py-1.5 text-[12px]"
                >
                  <span className="inline-flex items-center gap-2 text-[rgba(243,242,238,0.68)]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: slot.complete
                          ? "#236232"
                          : "rgba(243,242,238,0.22)",
                      }}
                    />
                    <span className="tabular-nums font-mono text-[10px]">
                      {slot.label}
                    </span>
                  </span>
                  <span className="max-w-[120px] truncate text-[#F3F2EE]">
                    {slot.name || "Pending"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Event Snapshot Rows */}
        <dl className="divide-y divide-[rgba(243,242,238,0.08)] px-2 pt-2 text-[13px]">
          {[
            { label: "Dates", value: event.date },
            { label: "Duration", value: event.duration },
            { label: "Venue", value: event.venue },
            {
              label: "Allowed size",
              value: `${registration.minTeamSize}–${registration.maxTeamSize} (provisional)`,
            },
            { label: "Entry fee", value: registration.registrationFee },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-3 py-2.5"
            >
              <dt className="text-[rgba(243,242,238,0.56)]">{row.label}</dt>
              <dd className="tabular-nums text-right font-medium text-[#F3F2EE]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Contextual Step Guidance */}
      {!isConfirmed && (
        <div className="hidden rounded-2xl border border-[rgba(243,242,238,0.12)] bg-[#111111] p-5 lg:block">
          <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
            {stepMeta.code} · GUIDANCE
          </p>
          <ul className="mt-3 space-y-2.5">
            {stepMeta.guidance.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2 text-[13px] leading-5 text-[rgba(243,242,238,0.68)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4384F3]"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-[rgba(243,242,238,0.08)] pt-4">
            <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
              ELIGIBILITY SNAPSHOT
            </p>
            <ul className="mt-2 space-y-1.5 text-[12px] leading-4 text-[rgba(243,242,238,0.58)]">
              {registration.eligibilitySummary.map((line) => (
                <li key={line}>— {line}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Honest Frontend-Only Banner */}
      <div
        role="note"
        className="flex items-start gap-2.5 border-l border-[#FABB05] bg-[#111111] px-4 py-3 text-[12px] leading-5 text-[rgba(243,242,238,0.66)]"
      >
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
        <p>
          In-memory preview only. No data is persisted to localStorage,
          sessionStorage, or any external server.
        </p>
      </div>
    </aside>
  );
}
