"use client";

import { useMemo, useState } from "react";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { CheckIcon, InfoIcon } from "@/components/ui/Icons";
import { getFieldClass } from "./StepPersonFields";
import {
  hasPersonData,
  type FieldErrors,
  type RegistrationFormState,
} from "./types";

interface StepTeamDetailsProps {
  state: RegistrationFormState;
  errors: FieldErrors;
  preselectedFromQuery: boolean;
  onTeamNameChange: (value: string) => void;
  onTrackChange: (trackId: string) => void;
  onTeamSizeConfirm: (size: number) => void;
}

/**
 * Step 1: Team name, track selector populated from hackathonConfig.tracks,
 * and configurable team size selector with safe resize confirmation.
 */
export function StepTeamDetails({
  state,
  errors,
  preselectedFromQuery,
  onTeamNameChange,
  onTrackChange,
  onTeamSizeConfirm,
}: StepTeamDetailsProps) {
  const { tracks, registration } = hackathonConfig;
  const [pendingSize, setPendingSize] = useState<number | null>(null);

  const sizeOptions = useMemo(() => {
    const out: number[] = [];
    for (
      let s = registration.minTeamSize;
      s <= registration.maxTeamSize;
      s += 1
    ) {
      out.push(s);
    }
    return out;
  }, [registration.minTeamSize, registration.maxTeamSize]);

  const affectedMembers = useMemo(() => {
    if (pendingSize === null) return [];
    const oldExtra = Math.max(0, state.teamSize - 1);
    const newExtra = Math.max(0, pendingSize - 1);
    const list: number[] = [];
    for (let i = newExtra; i < oldExtra; i += 1) {
      if (hasPersonData(state.members[i])) list.push(i + 2);
    }
    return list;
  }, [pendingSize, state.members, state.teamSize]);

  const handleSizeClick = (nextSize: number) => {
    if (nextSize === state.teamSize) return;

    if (nextSize < state.teamSize) {
      const oldExtra = Math.max(0, state.teamSize - 1);
      const newExtra = Math.max(0, nextSize - 1);
      let hasPopulated = false;
      for (let i = newExtra; i < oldExtra; i += 1) {
        if (hasPersonData(state.members[i])) {
          hasPopulated = true;
          break;
        }
      }
      if (hasPopulated) {
        setPendingSize(nextSize);
        return;
      }
    }

    setPendingSize(null);
    onTeamSizeConfirm(nextSize);
  };

  return (
    <div className="space-y-8">
      {/* Team Name */}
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
          autoComplete="off"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.teamName)}
          aria-describedby={errors.teamName ? "teamName-error" : "teamName-hint"}
          value={state.teamName}
          onChange={(e) => onTeamNameChange(e.target.value)}
          placeholder="e.g. Null Pointers"
          className={getFieldClass(Boolean(errors.teamName))}
        />
        <p
          id="teamName-hint"
          className="mt-1.5 text-[12px] leading-4 text-[rgba(243,242,238,0.52)]"
        >
          Choose a clear, memorable name that will appear on the judging sheet.
        </p>
        {errors.teamName && (
          <p
            id="teamName-error"
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors.teamName}
          </p>
        )}
      </div>

      {/* Track Selection */}
      <fieldset
        aria-invalid={Boolean(errors.trackId)}
        aria-describedby={errors.trackId ? "trackId-error" : undefined}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="text-[14px] font-medium text-[#F3F2EE]">
            Hackathon track{" "}
            <span aria-hidden="true" className="text-[#D94B4B]">
              *
            </span>
          </legend>
          {preselectedFromQuery && state.trackId && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(67,132,243,0.35)] bg-[#111111] px-2.5 py-0.5 text-[11px] text-[#4384F3]">
              Preselected from tracks
            </span>
          )}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {tracks.map((track, idx) => {
            const isSelected = state.trackId === track.id;
            const accent = accentStyles[track.accent];
            const inputId = idx === 0 ? "trackId" : `track-${track.id}`;
            return (
              <label
                key={track.id}
                htmlFor={inputId}
                className={`group relative flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 transition-colors duration-[180ms] ${
                  isSelected
                    ? "border-[rgba(243,242,238,0.42)] bg-[#111111]"
                    : "border-[rgba(243,242,238,0.12)] bg-[#090909] hover:border-[rgba(243,242,238,0.26)]"
                }`}
              >
                <input
                  id={inputId}
                  type="radio"
                  name="trackId"
                  value={track.id}
                  checked={isSelected}
                  onChange={() => onTrackChange(track.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 bottom-3 left-0 w-[2px] rounded-full transition-opacity"
                  style={{
                    backgroundColor: accent.hex,
                    opacity: isSelected ? 1 : 0,
                  }}
                />
                <div className="space-y-1 pl-1">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accent.hex }}
                    />
                    {track.code} · {track.status.toUpperCase()}
                  </span>
                  <span className="block text-[15px] font-medium leading-5 text-[#F3F2EE]">
                    {track.shortTitle}
                  </span>
                  <span className="block text-[12px] leading-4 text-[rgba(243,242,238,0.58)]">
                    {track.tagline}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? "border-[#F3F2EE] bg-[#F3F2EE] text-[#090909]"
                      : "border-[rgba(243,242,238,0.22)]"
                  }`}
                >
                  {isSelected && <CheckIcon className="h-3 w-3" />}
                </span>
              </label>
            );
          })}
        </div>
        {errors.trackId && (
          <p
            id="trackId-error"
            className="mt-2 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors.trackId}
          </p>
        )}
      </fieldset>

      {/* Team Size */}
      <fieldset
        aria-invalid={Boolean(errors.teamSize)}
        aria-describedby={errors.teamSize ? "teamSize-error teamSize-hint" : "teamSize-hint"}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="text-[14px] font-medium text-[#F3F2EE]">
            Team size{" "}
            <span className="font-normal text-[rgba(243,242,238,0.56)]">
              ({registration.teamSizeIncludesLeader
                ? "includes team leader"
                : "excludes team leader"}
              )
            </span>{" "}
            <span aria-hidden="true" className="text-[#D94B4B]">
              *
            </span>
          </legend>
          {!registration.teamSizeConfirmed && (
            <span className="rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2.5 py-0.5 font-mono text-[10px] text-[#FABB05]">
              PROVISIONAL
            </span>
          )}
        </div>

        <div
          id="teamSize"
          className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {sizeOptions.map((size) => {
            const isSelected = state.teamSize === size;
            const extraCount = Math.max(0, size - 1);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSizeClick(size)}
                className={`flex flex-col items-start gap-1 rounded-xl border px-4 py-3.5 text-left transition-colors duration-[180ms] ${
                  isSelected
                    ? "border-[#F3F2EE] bg-[#111111] text-[#F3F2EE]"
                    : "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.72)] hover:border-[rgba(243,242,238,0.3)] hover:text-[#F3F2EE]"
                }`}
              >
                <span className="tabular-nums text-[22px] font-medium leading-7 tracking-[-0.03em]">
                  {size}{" "}
                  <span className="text-[14px] font-normal text-[rgba(243,242,238,0.62)]">
                    {size === 1 ? "member" : "members"}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[rgba(243,242,238,0.52)]">
                  {extraCount === 0
                    ? "Solo leader"
                    : `Leader + ${extraCount} ${extraCount === 1 ? "member" : "members"}`}
                </span>
              </button>
            );
          })}
        </div>

        <p
          id="teamSize-hint"
          className="mt-2 text-[12px] leading-4 text-[rgba(243,242,238,0.52)]"
        >
          {registration.teamSizeNote}
        </p>
        {errors.teamSize && (
          <p
            id="teamSize-error"
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors.teamSize}
          </p>
        )}

        {/* In-UI Confirmation Banner Before Discarding Populated Member Records */}
        {pendingSize !== null && (
          <div
            role="alertdialog"
            aria-labelledby="resize-confirm-title"
            aria-describedby="resize-confirm-desc"
            className="mt-4 rounded-xl border border-[#FABB05] bg-[#111111] p-4"
          >
            <div className="flex items-start gap-2.5">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
              <div className="space-y-3">
                <div>
                  <h3
                    id="resize-confirm-title"
                    className="text-[14px] font-medium text-[#F3F2EE]"
                  >
                    Reduce team size to {pendingSize} members?
                  </h3>
                  <p
                    id="resize-confirm-desc"
                    className="mt-1 text-[13px] leading-5 text-[rgba(243,242,238,0.68)]"
                  >
                    You already entered details for{" "}
                    <span className="font-medium text-[#F3F2EE]">
                      Member {affectedMembers.join(", Member ")}
                    </span>
                    . Confirming will exclude those slots from this registration
                    (entered data is cleared from the active roster).
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onTeamSizeConfirm(pendingSize);
                      setPendingSize(null);
                    }}
                    className="inline-flex h-9 items-center justify-center rounded-lg bg-[#F3F2EE] px-4 text-[13px] font-medium text-[#090909] transition-colors hover:bg-[rgba(243,242,238,0.88)]"
                  >
                    Yes, change to {pendingSize}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingSize(null)}
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.2)] bg-[#090909] px-4 text-[13px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)]"
                  >
                    Keep {state.teamSize} members
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </fieldset>
    </div>
  );
}
