"use client";

import { useState } from "react";
import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { GDG_ACCENTS } from "@/config/site";
import { InfoIcon, MapPinIcon } from "@/components/ui/Icons";

/**
 * Distinct horizontal banded Day 2 pavilion run-sheet.
 * Click any slot to expand its venue & description cleanly.
 */
export function JobFairSchedule() {
  const { scheduleSection, schedule, identity } = JOB_FAIR_CONFIG;
  const [activeSlotId, setActiveSlotId] = useState<string>(
    schedule[3]?.id ?? schedule[0].id,
  );

  const activeSlot = schedule.find((s) => s.id === activeSlotId) ?? schedule[0];

  return (
    <section
      id="schedule"
      aria-labelledby="jf-schedule-heading"
      className="jf-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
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
              id="jf-schedule-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {scheduleSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
              {scheduleSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[#236232] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.64)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
            <p>{scheduleSection.notice}</p>
          </div>
        </div>

        {/* Interactive Day-Board Band Selector */}
        <div className="mt-10 rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.56)]">
            <span>{identity.dateLabel.toUpperCase()}</span>
            <span>09:15 → 16:45 IST · {schedule.length} BLOCKS</span>
          </div>

          <div
            role="tablist"
            aria-label="Job Fair Day 2 time blocks"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8"
          >
            {schedule.map((slot) => {
              const isSelected = slot.id === activeSlot.id;
              const accentHex = GDG_ACCENTS[slot.accent].hex;
              return (
                <button
                  key={slot.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlotId(slot.id)}
                  className={`flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors duration-[180ms] ${
                    isSelected
                      ? "border-[rgba(243,242,238,0.42)] bg-[#090909] text-[#F3F2EE]"
                      : slot.isBreak
                        ? "border-[rgba(243,242,238,0.08)] bg-[#141414] text-[rgba(243,242,238,0.54)] hover:border-[rgba(243,242,238,0.22)]"
                        : "border-[rgba(243,242,238,0.1)] bg-[#090909]/60 text-[rgba(243,242,238,0.68)] hover:border-[rgba(243,242,238,0.26)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-full rounded-full"
                    style={{
                      backgroundColor: isSelected
                        ? accentHex
                        : "rgba(243,242,238,0.14)",
                    }}
                  />
                  <span className="tabular-nums font-mono text-[11px] text-[#F3F2EE]">
                    {slot.startTime}
                  </span>
                  <span className="truncate w-full text-[11px] leading-4">
                    {slot.phase}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused Time-Block Inspector */}
          <div
            key={activeSlot.id}
            role="tabpanel"
            className="jf-panel-enter mt-5 grid gap-6 rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#090909] p-5 sm:p-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="space-y-1 lg:col-span-3">
              <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.48)]">
                {activeSlot.code} · {activeSlot.phase.toUpperCase()}
              </p>
              <p className="tabular-nums text-[28px] font-medium tracking-[-0.035em] text-[#F3F2EE]">
                {activeSlot.startTime}
              </p>
              <p className="tabular-nums text-[13px] text-[rgba(243,242,238,0.56)]">
                to {activeSlot.endTime} ({activeSlot.duration})
              </p>
            </div>

            <div className="space-y-2 lg:col-span-5">
              <h3 className="text-[21px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
                {activeSlot.title}
              </h3>
              <p className="max-w-[58ch] text-[14px] leading-6 text-[rgba(243,242,238,0.68)]">
                {activeSlot.description}
              </p>
            </div>

            <div className="border-t border-[rgba(243,242,238,0.08)] pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <p className="inline-flex items-start gap-2 text-[13px] leading-5 text-[#F3F2EE]">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#236232]" />
                <span>{activeSlot.location}</span>
              </p>
              <p className="mt-2 font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                PROVISIONAL SLOT
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
