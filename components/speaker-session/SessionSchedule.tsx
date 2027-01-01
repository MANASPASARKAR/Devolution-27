"use client";

import { useState } from "react";
import Link from "next/link";
import {
  getSpeakersForSession,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { SCHEDULE_CONFIG } from "@/config/schedule";
import { GDG_ACCENTS } from "@/config/site";
import { ArrowRightIcon, InfoIcon } from "@/components/ui/Icons";

/**
 * Distinct editorial broadcast program grid for Speakers & Sessions.
 * Intentionally differs from the homepage Git branch rail and Hackathon sprint ruler.
 */
export function SessionSchedule() {
  const { scheduleSection, sessions } = SPEAKER_SESSION_CONFIG;
  const [dayId, setDayId] = useState<"day-1" | "day-2">("day-1");

  const dayMeta = SCHEDULE_CONFIG.days.find((d) => d.id === dayId);
  const daySessions = sessions
    .filter((s) => s.dayId === dayId)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <section
      id="program"
      aria-labelledby="ss-program-heading"
      className="ss-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {scheduleSection.chapterIndex}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
              <span>{scheduleSection.eyebrow}</span>
            </div>
            <h2
              id="ss-program-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {scheduleSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
              {scheduleSection.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Session schedule days"
            className="inline-flex rounded-xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-1"
          >
            {(["day-1", "day-2"] as const).map((id) => {
              const active = dayId === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setDayId(id)}
                  className={`rounded-lg px-4 py-2 text-[13px] font-medium transition-colors duration-[180ms] ${
                    active
                      ? "bg-[#F3F2EE] text-[#090909]"
                      : "text-[rgba(243,242,238,0.66)] hover:text-[#F3F2EE]"
                  }`}
                >
                  {id === "day-1" ? "Day 01 · Mar 13" : "Day 02 · Mar 14"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Meta Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(243,242,238,0.14)] pb-3 text-[12px] text-[rgba(243,242,238,0.58)]">
          <span className="font-medium text-[#F3F2EE]">
            {dayMeta?.dateLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <InfoIcon className="h-3.5 w-3.5 text-[#4384F3]" />
            <span>{scheduleSection.notice}</span>
          </span>
        </div>

        {/* Clean 2-Column Editorial Program Grid */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {daySessions.map((ses) => {
            const speakers = getSpeakersForSession(ses);
            const accentHex = GDG_ACCENTS[ses.accent].hex;
            return (
              <Link
                key={ses.id}
                href={`/speaker-session/${ses.slug}`}
                className="ss-panel-enter group flex flex-col justify-between gap-5 rounded-2xl border border-[rgba(243,242,238,0.12)] bg-[#090909] p-5 transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.3)] sm:p-6"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="tabular-nums text-[22px] font-medium tracking-[-0.03em] text-[#F3F2EE]">
                      {ses.startTime}
                      <span className="ml-1.5 text-[13px] font-normal text-[rgba(243,242,238,0.48)]">
                        – {ses.endTime}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2.5 py-0.5 text-[11px] text-[rgba(243,242,238,0.72)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accentHex }}
                      />
                      {ses.format}
                    </span>
                  </div>

                  <h3 className="text-[19px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE] transition-colors group-hover:text-[#4384F3]">
                    {ses.title}
                  </h3>

                  <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.6)]">
                    {speakers.map((s) => s.fullName).join(", ")} · {ses.venue}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[rgba(243,242,238,0.08)] pt-3 text-[12px]">
                  <span className="tabular-nums font-mono text-[rgba(243,242,238,0.48)]">
                    {ses.duration} · {ses.category.toUpperCase()}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#F3F2EE]">
                    <span>Details</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-[180ms] group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
