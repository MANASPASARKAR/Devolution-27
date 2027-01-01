"use client";

import { useEffect, useRef, useState } from "react";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import {
  ensureGsapPlugins,
  prefersReducedMotion,
} from "@/components/animations";
import { InfoIcon } from "@/components/ui/Icons";

type GroupFilter = "all" | "pre-event" | "sprint" | "evaluation";

const FILTER_OPTIONS: Array<{ id: GroupFilter; label: string }> = [
  { id: "all", label: "All milestones" },
  { id: "pre-event", label: "Pre-event" },
  { id: "sprint", label: "Sprint & checks" },
  { id: "evaluation", label: "Submission & judging" },
];

/**
 * Dedicated Hackathon elapsed-time sprint ruler timeline.
 * Intentionally distinct from the homepage Git branch timeline: uses a calibrated
 * vertical ruler with monospace T+ markers and a scroll-scrubbed progress rail.
 */
export function HackathonTimeline() {
  const { timelineSection, timeline } = hackathonConfig;
  const [group, setGroup] = useState<GroupFilter>("all");
  const listRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const visible =
    group === "all"
      ? timeline
      : timeline.filter((item) => item.group === group);

  useEffect(() => {
    const listEl = listRef.current;
    const lineEl = progressLineRef.current;
    if (!listEl || !lineEl || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: listEl,
            start: "top 72%",
            end: "bottom 68%",
            scrub: 0.45,
          },
        },
      );
    }, listEl);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [group]);

  return (
    <section
      id="timeline"
      aria-labelledby="hackathon-timeline-heading"
      className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {timelineSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{timelineSection.eyebrow}</span>
            </div>
            <h2
              id="hackathon-timeline-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {timelineSection.heading}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[16px]">
              {timelineSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[rgba(243,242,238,0.16)] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.6)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
            <p>{timelineSection.notice}</p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.14)] pb-5">
          <div
            role="group"
            aria-label="Filter timeline phases"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = group === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setGroup(option.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-[180ms] ${
                    isSelected
                      ? "border-[#F3F2EE] bg-[#F3F2EE] font-medium text-[#090909]"
                      : "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.72)] hover:border-[rgba(243,242,238,0.28)] hover:text-[#F3F2EE]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <span className="tabular-nums font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
            IST (UTC+05:30) · {String(visible.length).padStart(2, "0")} CHECKPOINTS
          </span>
        </div>

        {/* Calibrated Elapsed-Time Sprint Ruler */}
        <div ref={listRef} className="relative mt-8">
          {/* Desktop / Mobile Vertical Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[15px] w-[1px] bg-[rgba(243,242,238,0.12)] md:left-[136px]"
          >
            <div
              ref={progressLineRef}
              className="hk-timeline-progress h-full w-full bg-[#F3F2EE]"
            />
          </div>

          <ol className="divide-y divide-[rgba(243,242,238,0.08)]">
            {visible.map((milestone) => {
              const accent = accentStyles[milestone.accent];
              return (
                <li
                  key={milestone.id}
                  className="group relative grid gap-3 py-6 pl-10 md:grid-cols-[120px_32px_1fr_210px] md:items-start md:gap-4 md:py-7 md:pl-0"
                >
                  {/* Elapsed-time T+ stamp */}
                  <div className="md:pt-1 md:pr-2 md:text-right">
                    <span className="inline-block tabular-nums font-mono text-[12px] font-medium tracking-[0.05em] text-[#F3F2EE]">
                      {milestone.tMark}
                    </span>
                    <p className="mt-0.5 tabular-nums font-mono text-[10px] text-[rgba(243,242,238,0.45)]">
                      STEP {milestone.step}
                    </p>
                  </div>

                  {/* Calibration Node on Rail */}
                  <div
                    aria-hidden="true"
                    className="absolute top-[29px] left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[rgba(243,242,238,0.3)] bg-[#111111] transition-colors duration-[180ms] group-hover:border-[#F3F2EE] md:relative md:top-1 md:left-0 md:mx-auto"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accent.hex }}
                    />
                  </div>

                  {/* Content */}
                  <div className="space-y-1.5 pr-4">
                    <h3 className="text-[19px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                      {milestone.phase}
                    </h3>
                    <p className="max-w-[58ch] text-[14px] leading-6 text-[rgba(243,242,238,0.64)]">
                      {milestone.description}
                    </p>
                  </div>

                  {/* Date / Venue Ledger */}
                  <div className="space-y-1 border-t border-[rgba(243,242,238,0.06)] pt-3 text-[12px] leading-5 md:border-t-0 md:pt-1 md:text-right">
                    <p className="tabular-nums font-medium text-[#F3F2EE]">
                      {milestone.date}
                    </p>
                    <p className="tabular-nums text-[rgba(243,242,238,0.6)]">
                      {milestone.timeWindow}
                    </p>
                    <p className="text-[rgba(243,242,238,0.48)]">
                      {milestone.venue}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
