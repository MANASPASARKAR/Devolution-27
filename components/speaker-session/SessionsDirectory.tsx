"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  getSpeakersForSession,
  SPEAKER_SESSION_CONFIG,
  type SessionCategory,
  type SessionFormat,
} from "@/config/speaker-session";
import { GDG_ACCENTS } from "@/config/site";
import {
  ArrowRightIcon,
  ClockIcon,
  InfoIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

export function SessionsDirectory() {
  const { sessionsSection, sessions, categories, formats } =
    SPEAKER_SESSION_CONFIG;
  const [dayFilter, setDayFilter] = useState<"all" | "day-1" | "day-2">("all");
  const [categoryFilter, setCategoryFilter] = useState<SessionCategory | "all">(
    "all",
  );
  const [formatFilter, setFormatFilter] = useState<SessionFormat | "all">("all");

  const filtered = useMemo(() => {
    return sessions.filter((ses) => {
      if (dayFilter !== "all" && ses.dayId !== dayFilter) return false;
      if (categoryFilter !== "all" && ses.category !== categoryFilter) {
        return false;
      }
      if (formatFilter !== "all" && ses.format !== formatFilter) return false;
      return true;
    });
  }, [sessions, dayFilter, categoryFilter, formatFilter]);

  const hasFilters =
    dayFilter !== "all" || categoryFilter !== "all" || formatFilter !== "all";

  return (
    <section
      id="sessions"
      aria-labelledby="ss-sessions-heading"
      className="ss-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {sessionsSection.chapterIndex}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
              <span>{sessionsSection.eyebrow}</span>
            </div>
            <h2
              id="ss-sessions-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {sessionsSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[16px]">
              {sessionsSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[rgba(243,242,238,0.18)] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.6)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
            <p>{sessionsSection.notice}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 space-y-4 rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(243,242,238,0.08)] pb-4">
            {/* Day Toggle */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter sessions by day">
              {[
                { id: "all" as const, label: "All days" },
                { id: "day-1" as const, label: "Day 1 · Mar 13" },
                { id: "day-2" as const, label: "Day 2 · Mar 14" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={dayFilter === opt.id}
                  onClick={() => setDayFilter(opt.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-[180ms] ${
                    dayFilter === opt.id
                      ? "border-[#F3F2EE] bg-[#F3F2EE] font-medium text-[#090909]"
                      : "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.72)] hover:border-[rgba(243,242,238,0.3)] hover:text-[#F3F2EE]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.54)]">
                {String(filtered.length).padStart(2, "0")} /{" "}
                {String(sessions.length).padStart(2, "0")} SESSIONS
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setDayFilter("all");
                    setCategoryFilter("all");
                    setFormatFilter("all");
                  }}
                  className="text-[12px] font-medium text-[#4384F3] hover:text-[#F3F2EE]"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Category + Format Row */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_240px]">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sessions by category">
              <button
                type="button"
                aria-pressed={categoryFilter === "all"}
                onClick={() => setCategoryFilter("all")}
                className={`rounded-full border px-2.5 py-1 text-[12px] transition-colors ${
                  categoryFilter === "all"
                    ? "border-[rgba(243,242,238,0.42)] bg-[#181818] text-[#F3F2EE]"
                    : "border-[rgba(243,242,238,0.1)] bg-[#090909] text-[rgba(243,242,238,0.62)] hover:text-[#F3F2EE]"
                }`}
              >
                All topics
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={categoryFilter === cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-full border px-2.5 py-1 text-[12px] transition-colors ${
                    categoryFilter === cat
                      ? "border-[rgba(243,242,238,0.42)] bg-[#181818] text-[#F3F2EE]"
                      : "border-[rgba(243,242,238,0.1)] bg-[#090909] text-[rgba(243,242,238,0.62)] hover:text-[#F3F2EE]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="session-format-filter" className="sr-only">
                Filter sessions by format
              </label>
              <select
                id="session-format-filter"
                value={formatFilter}
                onChange={(e) =>
                  setFormatFilter(e.target.value as SessionFormat | "all")
                }
                className="dg-select dg-input min-h-[40px] w-full rounded-none border border-[rgba(243,242,238,0.16)] bg-[#090909] px-3 py-2 text-[13px] text-[#F3F2EE]"
              >
                <option value="all">All formats</option>
                {formats.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Editorial Session Rows */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[rgba(243,242,238,0.12)] bg-[#111111] py-14 text-center text-[14px] text-[rgba(243,242,238,0.64)]">
            No provisional sessions match your active filters.
          </div>
        ) : (
          <div className="mt-8 divide-y divide-[rgba(243,242,238,0.1)] border-y border-[rgba(243,242,238,0.14)]">
            {filtered.map((session) => {
              const speakers = getSpeakersForSession(session);
              const accentHex = GDG_ACCENTS[session.accent].hex;
              return (
                <article
                  key={session.id}
                  className="ss-panel-enter grid gap-5 py-7 lg:grid-cols-12 lg:items-start lg:gap-8"
                >
                  {/* Left Timing & Format Rail */}
                  <div className="space-y-1.5 lg:col-span-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.05em] text-[rgba(243,242,238,0.56)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accentHex }}
                      />
                      <span>
                        {session.code} · {session.dayLabel.toUpperCase()}
                      </span>
                    </div>
                    <p className="tabular-nums text-[17px] font-medium text-[#F3F2EE]">
                      {session.startTime} – {session.endTime}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-[12px] text-[rgba(243,242,238,0.56)]">
                      <ClockIcon className="h-3.5 w-3.5" />
                      <span className="tabular-nums">{session.duration}</span>
                      <span>· {session.format}</span>
                    </p>
                  </div>

                  {/* Center Session Narrative */}
                  <div className="space-y-3 lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[rgba(243,242,238,0.12)] bg-[#111111] px-2.5 py-0.5 text-[11px] text-[rgba(243,242,238,0.78)]">
                        {session.category}
                      </span>
                      <span className="font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                        PROVISIONAL
                      </span>
                    </div>

                    <h3 className="text-[21px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE] sm:text-[23px]">
                      <Link
                        href={`/speaker-session/${session.slug}`}
                        className="transition-colors hover:text-[#4384F3]"
                      >
                        {session.title}
                      </Link>
                    </h3>

                    <p className="max-w-[62ch] text-[14px] leading-6 text-[rgba(243,242,238,0.66)]">
                      {session.shortDescription}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[13px] text-[rgba(243,242,238,0.62)]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPinIcon className="h-3.5 w-3.5 text-[rgba(243,242,238,0.48)]" />
                        <span>{session.venue}</span>
                      </span>
                      {speakers.length > 0 && (
                        <span>
                          With{" "}
                          {speakers.map((spk, i) => (
                            <span key={spk.id}>
                              <Link
                                href={`/speaker-session/${spk.slug}`}
                                className="text-[#F3F2EE] underline decoration-[rgba(243,242,238,0.28)] underline-offset-4 hover:decoration-[#4384F3]"
                              >
                                {spk.fullName}
                              </Link>
                              {i < speakers.length - 1 ? ", " : ""}
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex flex-row flex-wrap items-center gap-3 lg:col-span-3 lg:flex-col lg:items-end lg:pt-1">
                    <Link
                      href={`/speaker-session/${session.slug}`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#111111] px-4 text-[13px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)]"
                    >
                      <span>View details</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>

                    <Link
                      href={session.futureRegisterHref}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[rgba(243,242,238,0.78)] transition-colors duration-[180ms] hover:text-[#4384F3]"
                    >
                      Register for session
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
