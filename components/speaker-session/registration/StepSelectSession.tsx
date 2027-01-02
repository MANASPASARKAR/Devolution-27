"use client";

import { useMemo, useState } from "react";
import {
  getSessionBySlug,
  getSpeakersForSession,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { GDG_ACCENTS } from "@/config/site";
import {
  CheckIcon,
  ClockIcon,
  InfoIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import type { PreselectionStatus, SessionFieldErrors } from "./types";

interface StepSelectSessionProps {
  selectedSlug: string;
  onSelect: (slug: string) => void;
  errors: SessionFieldErrors;
  preselectionStatus: PreselectionStatus;
  rawQuerySlug: string;
}

export function StepSelectSession({
  selectedSlug,
  onSelect,
  errors,
  preselectionStatus,
  rawQuerySlug,
}: StepSelectSessionProps) {
  const { sessions, speakers } = SPEAKER_SESSION_CONFIG;
  const [dayFilter, setDayFilter] = useState<"all" | "day-1" | "day-2">("all");
  const [speakerFilter, setSpeakerFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return sessions.filter((ses) => {
      if (dayFilter !== "all" && ses.dayId !== dayFilter) return false;
      if (speakerFilter !== "all" && !ses.speakerIds.includes(speakerFilter)) {
        return false;
      }
      return true;
    });
  }, [sessions, dayFilter, speakerFilter]);

  const unavailableSession =
    preselectionStatus === "unavailable"
      ? getSessionBySlug(rawQuerySlug)
      : undefined;

  return (
    <div className="space-y-6">
      {/* Contextual Query Param Feedback */}
      {preselectionStatus === "preselected" && selectedSlug && (
        <div
          role="status"
          className="flex items-start gap-2.5 border-l-2 border-[#4384F3] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.78)]"
        >
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
          <p>
            Session preselected from your link. You can keep this selection or
            switch to another session below.
          </p>
        </div>
      )}

      {preselectionStatus === "invalid" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.78)]"
        >
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
          <p>
            The session link{" "}
            <code className="font-mono text-[12px] text-[#F3F2EE]">
              {rawQuerySlug}
            </code>{" "}
            was not recognized. Please pick an available session below.
          </p>
        </div>
      )}

      {preselectionStatus === "unavailable" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.78)]"
        >
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
          <p>
            {unavailableSession
              ? `"${unavailableSession.title}" is currently closed for registration preview.`
              : "The requested session is currently unavailable."}{" "}
            Please choose another open session below.
          </p>
        </div>
      )}

      {/* Day & Speaker Filters */}
      <div className="flex flex-col gap-3 border-b border-[rgba(243,242,238,0.1)] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter sessions by day"
          className="flex flex-wrap gap-1.5"
        >
          {[
            { id: "all" as const, label: "All days" },
            { id: "day-1" as const, label: "Day 1" },
            { id: "day-2" as const, label: "Day 2" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={dayFilter === opt.id}
              onClick={() => setDayFilter(opt.id)}
              className={`rounded-full border px-3 py-1 text-[12px] transition-colors ${
                dayFilter === opt.id
                  ? "border-[#F3F2EE] bg-[#F3F2EE] font-medium text-[#090909]"
                  : "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.7)] hover:text-[#F3F2EE]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="sm:w-[220px]">
          <label htmlFor="reg-speaker-filter" className="sr-only">
            Filter sessions by speaker
          </label>
          <select
            id="reg-speaker-filter"
            value={speakerFilter}
            onChange={(e) => setSpeakerFilter(e.target.value)}
            className="dg-select dg-input min-h-[38px] w-full rounded-none border border-[rgba(243,242,238,0.16)] bg-[#090909] px-3 py-1.5 text-[13px] text-[#F3F2EE]"
          >
            <option value="all">All speakers</option>
            {speakers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Single-Session Selection List */}
      <fieldset
        aria-invalid={Boolean(errors.selectedSessionSlug)}
        aria-describedby={
          errors.selectedSessionSlug ? "selectedSessionSlug-error" : undefined
        }
      >
        <legend className="sr-only">Available sessions</legend>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#090909] p-8 text-center text-[14px] text-[rgba(243,242,238,0.62)]">
            No sessions match this filter.{" "}
            <button
              type="button"
              onClick={() => {
                setDayFilter("all");
                setSpeakerFilter("all");
              }}
              className="text-[#4384F3] underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((ses, idx) => {
              const isSelected = selectedSlug === ses.slug;
              const disabled = !ses.registrationAvailable;
              const sesSpeakers = getSpeakersForSession(ses);
              const accentHex = GDG_ACCENTS[ses.accent].hex;
              const radioId =
                idx === 0 ? "selectedSessionSlug" : `ses-opt-${ses.slug}`;

              return (
                <label
                  key={ses.id}
                  htmlFor={radioId}
                  className={`relative flex items-start justify-between gap-4 rounded-xl border p-4 transition-colors duration-[180ms] ${
                    disabled
                      ? "cursor-not-allowed border-[rgba(243,242,238,0.08)] bg-[#090909]/60 opacity-55"
                      : isSelected
                        ? "cursor-pointer border-[rgba(243,242,238,0.42)] bg-[#090909]"
                        : "cursor-pointer border-[rgba(243,242,238,0.12)] bg-[#090909] hover:border-[rgba(243,242,238,0.28)]"
                  }`}
                >
                  <input
                    id={radioId}
                    type="radio"
                    name="selectedSessionSlug"
                    value={ses.slug}
                    disabled={disabled}
                    checked={isSelected}
                    onChange={() => onSelect(ses.slug)}
                    className="sr-only"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 bottom-3 left-0 w-[2px] rounded-full transition-opacity"
                    style={{
                      backgroundColor: accentHex,
                      opacity: isSelected ? 1 : 0,
                    }}
                  />

                  <div className="min-w-0 flex-1 space-y-2 pl-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[rgba(243,242,238,0.6)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: accentHex }}
                        />
                        {ses.code} · {ses.format}
                      </span>
                      <span className="rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2 py-0.5 text-[rgba(243,242,238,0.72)]">
                        {ses.category}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                          disabled
                            ? "border border-[rgba(243,242,238,0.1)] text-[rgba(243,242,238,0.5)]"
                            : "border border-[rgba(35,98,50,0.5)] bg-[#111111] text-[#F3F2EE]"
                        }`}
                      >
                        {ses.registrationStatusLabel}
                      </span>
                    </div>

                    <h3 className="text-[16px] font-medium leading-5 text-[#F3F2EE] sm:text-[17px]">
                      {ses.title}
                    </h3>

                    <p className="text-[13px] text-[rgba(243,242,238,0.64)]">
                      {sesSpeakers.map((s) => s.fullName).join(", ")}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[rgba(243,242,238,0.54)]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <ClockIcon className="h-3.5 w-3.5" />
                        {ses.dayLabel} · {ses.startTime}–{ses.endTime} ({ses.duration})
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPinIcon className="h-3.5 w-3.5" />
                        {ses.venue}
                      </span>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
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
        )}

        {errors.selectedSessionSlug && (
          <p
            id="selectedSessionSlug-error"
            className="mt-2.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors.selectedSessionSlug}
          </p>
        )}
      </fieldset>
    </div>
  );
}
