"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  SCHEDULE_CONFIG,
  type ScheduleCategory,
  type ScheduleEntry,
} from "@/config/schedule";
import { GDG_ACCENTS } from "@/config/site";
import {
  ensureGsapPlugins,
  GSAP_EASE,
  prefersReducedMotion,
  Reveal,
  TextReveal,
} from "@/components/animations";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  InfoIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

export default function ScheduleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<SVGLineElement>(null);

  const [activeDayId, setActiveDayId] = useState<"day-1" | "day-2">("day-1");
  const [activeCategory, setActiveCategory] = useState<ScheduleCategory | "all">(
    "all",
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    SCHEDULE_CONFIG.days[0]?.entries[1]?.id ?? null,
  );
  const [routeNotice, setRouteNotice] = useState<ScheduleEntry | null>(null);

  const activeDay = useMemo(
    () =>
      SCHEDULE_CONFIG.days.find((d) => d.id === activeDayId) ??
      SCHEDULE_CONFIG.days[0],
    [activeDayId],
  );

  const visibleEntries = useMemo(() => {
    if (activeCategory === "all") return activeDay.entries;
    return activeDay.entries.filter((e) => e.category === activeCategory);
  }, [activeDay, activeCategory]);

  // Keep expanded entry valid when switching day/filter
  const handleSelectDay = (dayId: "day-1" | "day-2") => {
    setActiveDayId(dayId);
    setActiveCategory("all");
    setRouteNotice(null);
    const nextDay = SCHEDULE_CONFIG.days.find((d) => d.id === dayId);
    setExpandedId(nextDay?.entries[0]?.id ?? null);
  };

  // Refresh downstream ScrollTrigger positions whenever schedule height changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ensureGsapPlugins().ScrollTrigger.refresh();
    }, 300);
    return () => window.clearTimeout(timer);
  }, [activeDayId, activeCategory, expandedId]);

  // Scroll-scrubbed Git main rail progress draw on the vertical SVG track
  useEffect(() => {
    const wrapEl = timelineWrapRef.current;
    const lineEl = progressRailRef.current;
    if (!wrapEl || !lineEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineEl,
        { strokeDashoffset: 100 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapEl,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.45,
          },
        },
      );
    }, wrapEl);

    return () => ctx.revert();
  }, [activeDayId, activeCategory]);

  // Subtle staggered commit row reveal when switching day or category
  useEffect(() => {
    const wrapEl = timelineWrapRef.current;
    if (!wrapEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();
    const rows = wrapEl.querySelectorAll<HTMLElement>("[data-commit-row]");
    if (rows.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { opacity: 0.01, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: GSAP_EASE,
          stagger: 0.032,
          clearProps: "opacity,transform",
        },
      );
    }, wrapEl);

    return () => ctx.revert();
  }, [activeDayId, activeCategory]);

  return (
    <section
      id="schedule"
      ref={sectionRef}
      aria-labelledby="schedule-heading"
      className="dg-section-anchor w-full border-t border-[rgba(243,242,238,0.10)] bg-[#090909] py-16 antialiased md:py-24 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Chapter Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
            <div className="flex items-center gap-3">
              <span className="tabular-nums text-[#F3F2EE]">
                {SCHEDULE_CONFIG.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{SCHEDULE_CONFIG.chapterLabel}</span>
            </div>
            <span className="tabular-nums text-[12px] text-[rgba(243,242,238,0.52)]">
              {SCHEDULE_CONFIG.sideNote}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <TextReveal
                as="h2"
                text={SCHEDULE_CONFIG.heading}
                className="text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#F3F2EE]"
                duration={0.8}
              />
              <span id="schedule-heading" className="sr-only">
                {SCHEDULE_CONFIG.heading}
              </span>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
              <p className="max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)] md:text-[16px]">
                {SCHEDULE_CONFIG.description}
              </p>
            </Reveal>
          </div>
        </header>

        {/* Terminal-Inspired Control Deck (Day Switcher + Branch Indicator + Category Filters) */}
        <div className="mt-8 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-4 sm:p-5">
          {/* Top Command Line + Day Tabs */}
          <div className="flex flex-col gap-4 border-b border-[rgba(243,242,238,0.08)] pb-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Git Prompt Line */}
            <div className="flex min-w-0 items-center gap-2.5 overflow-hidden font-mono text-[11px] text-[rgba(243,242,238,0.62)] sm:text-[12px]">
              <span
                aria-hidden="true"
                className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#236232]"
              />
              <span className="shrink-0 text-[rgba(243,242,238,0.42)]">$</span>
              <span className="truncate text-[#F3F2EE]">
                {SCHEDULE_CONFIG.terminalCommand}
              </span>
            </div>

            {/* Interactive Day 1 / Day 2 Tabs */}
            <div
              role="tablist"
              aria-label="Event schedule days"
              className="grid grid-cols-2 gap-2 sm:inline-flex"
            >
              {SCHEDULE_CONFIG.days.map((day, idx) => {
                const isActive = day.id === activeDayId;
                return (
                  <button
                    key={day.id}
                    type="button"
                    role="tab"
                    id={`schedule-tab-${day.id}`}
                    aria-selected={isActive}
                    aria-controls={`schedule-panel-${day.id}`}
                    onClick={() => handleSelectDay(day.id)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                        event.preventDefault();
                        const nextIdx =
                          (idx + 1) % SCHEDULE_CONFIG.days.length;
                        const nextDay = SCHEDULE_CONFIG.days[nextIdx];
                        handleSelectDay(nextDay.id);
                        document
                          .getElementById(`schedule-tab-${nextDay.id}`)
                          ?.focus();
                      }
                    }}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-[13px] font-medium transition-colors duration-[180ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] ${
                      isActive
                        ? "border-[#F3F2EE] bg-[#F3F2EE] text-[#090909]"
                        : "border-[rgba(243,242,238,0.16)] bg-[#090909] text-[rgba(243,242,238,0.72)] hover:border-[rgba(243,242,238,0.28)] hover:text-[#F3F2EE]"
                    }`}
                  >
                    <span className="tabular-nums font-mono text-[11px] opacity-75">
                      {day.shortLabel}
                    </span>
                    <span className="hidden sm:inline">
                      · {day.dateLabel.replace(/^[^,]+,\s*/, "").replace(/,\s*2027/, "")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Branch Context + Category Filter Chips */}
          <div className="mt-4 flex flex-col gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
                <span className="font-medium text-[#F3F2EE]">
                  {activeDay.label}
                </span>
                <span className="rounded-md border border-[rgba(243,242,238,0.12)] bg-[#181818] px-2 py-0.5 font-mono text-[11px] text-[rgba(243,242,238,0.68)]">
                  {activeDay.branchName}
                </span>
              </div>
              <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.62)]">
                {activeDay.dateLabel} · {activeDay.summary}
              </p>
            </div>

            {/* Category filter chips (single balanced row on desktop, clean wrap on mobile) */}
            <div
              role="group"
              aria-label="Filter schedule by category"
              className="flex flex-wrap gap-1.5 border-t border-[rgba(243,242,238,0.08)] pt-3.5"
            >
              {SCHEDULE_CONFIG.categories.map((cat) => {
                const isSelected = activeCategory === cat.id;
                const dotColor = cat.accent ? GDG_ACCENTS[cat.accent].dot : "";
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setExpandedId(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] transition-colors duration-[180ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] ${
                      isSelected
                        ? "border-[rgba(243,242,238,0.36)] bg-[#181818] text-[#F3F2EE]"
                        : "border-[rgba(243,242,238,0.08)] bg-[#090909] text-[rgba(243,242,238,0.62)] hover:border-[rgba(243,242,238,0.22)] hover:text-[#F3F2EE]"
                    }`}
                  >
                    {dotColor && (
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
                      />
                    )}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Git Branch Commit Timeline */}
        <div
          role="tabpanel"
          id={`schedule-panel-${activeDay.id}`}
          aria-labelledby={`schedule-tab-${activeDay.id}`}
          ref={timelineWrapRef}
          className="relative mt-6 overflow-x-clip rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] px-4 py-5 sm:px-6 sm:py-7"
        >
          {/* Vertical SVG Branch Rail (mathematically centered to dot column at all breakpoints) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-[16px] w-7 sm:left-[24px] md:left-[168px]"
          >
            <svg
              viewBox="0 0 28 100"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              {/* Static dim main track */}
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="100"
                stroke="rgba(243,242,238,0.14)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              {/* Animated scroll-scrubbed progression line */}
              <line
                ref={progressRailRef}
                x1="8"
                y1="0"
                x2="8"
                y2="100"
                pathLength={100}
                stroke="#F3F2EE"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                strokeDasharray="100"
                strokeDashoffset="100"
                vectorEffect="non-scaling-stroke"
                className="schedule-progress-rail"
              />
              {/* Subtle parallel dashed feature-branch rail */}
              <line
                x1="20"
                y1="14"
                x2="20"
                y2="88"
                stroke="rgba(243,242,238,0.11)"
                strokeWidth="1"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {visibleEntries.length === 0 ? (
            <div className="py-10 text-center text-[14px] text-[rgba(243,242,238,0.62)]">
              No scheduled entries match this category on {activeDay.shortLabel}.{" "}
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className="underline underline-offset-4 hover:text-[#F3F2EE]"
              >
                Show all entries
              </button>
              .
            </div>
          ) : (
            <ol className="relative space-y-1">
              {visibleEntries.map((entry) => {
                const isExpanded = expandedId === entry.id;
                const accent = GDG_ACCENTS[entry.accent];
                const isFeatureBranch = entry.branch !== "main";

                return (
                  <li
                    key={entry.id}
                    data-commit-row
                    className="group relative border-b border-[rgba(243,242,238,0.08)] last:border-b-0"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`commit-detail-${entry.id}`}
                      onClick={() =>
                        setExpandedId((prev) =>
                          prev === entry.id ? null : entry.id,
                        )
                      }
                      className="grid w-full grid-cols-[28px_minmax(0,1fr)] items-start gap-x-3 py-4 text-left transition-colors duration-[180ms] hover:bg-[#141414] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4384F3] sm:gap-x-4 md:grid-cols-[120px_28px_minmax(0,1fr)_auto] md:items-center md:px-2"
                    >
                      {/* Desktop Left Time Column */}
                      <div className="hidden text-right md:block">
                        <p className="tabular-nums text-[14px] font-medium text-[#F3F2EE]">
                          {entry.startTime} – {entry.endTime}
                        </p>
                        <p className="mt-0.5 tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.48)]">
                          {entry.duration}
                        </p>
                      </div>

                      {/* Git Commit Node on Rail */}
                      <div className="relative flex h-6 w-7 items-center justify-center">
                        {/* Tiny fork/merge connector tick for parallel branches */}
                        {isFeatureBranch && (
                          <span
                            aria-hidden="true"
                            className="absolute top-1/2 left-[8px] h-[1px] w-[12px] -translate-y-1/2 bg-[rgba(243,242,238,0.22)]"
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className={`relative z-10 h-2.5 w-2.5 rounded-full border-2 border-[#111111] transition-transform duration-[200ms] group-hover:scale-125 ${
                            isFeatureBranch ? "translate-x-[6px]" : "-translate-x-[6px]"
                          }`}
                          style={{ backgroundColor: accent.hex }}
                        />
                      </div>

                      {/* Main Commit Summary */}
                      <div className="min-w-0 space-y-1.5">
                        {/* Mobile time + hash meta */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] md:hidden">
                          <span className="tabular-nums font-medium text-[#F3F2EE]">
                            {entry.startTime} – {entry.endTime}
                          </span>
                          <span className="tabular-nums font-mono text-[rgba(243,242,238,0.48)]">
                            {entry.duration}
                          </span>
                          <span className="font-mono text-[rgba(243,242,238,0.42)]">
                            {entry.commitHash}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <h3 className="text-[16px] leading-5 font-medium tracking-[-0.015em] text-[#F3F2EE] sm:text-[17px]">
                            {entry.title}
                          </h3>
                          {entry.gitAction && (
                            <span className="font-mono text-[10px] tracking-[0.04em] text-[rgba(243,242,238,0.48)]">
                              [{entry.gitAction}]
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[rgba(243,242,238,0.58)]">
                          <span className="hidden font-mono text-[11px] text-[rgba(243,242,238,0.42)] md:inline">
                            {entry.commitHash}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                            />
                            <span>{entry.categoryLabel}</span>
                          </span>
                          <span className="truncate">{entry.venue}</span>
                        </div>
                      </div>

                      {/* Right Category Branch Tag & Chevron (desktop) */}
                      <div className="col-start-2 mt-2 flex items-center justify-between gap-3 md:col-start-auto md:mt-0 md:justify-end">
                        <span className="rounded-full border border-[rgba(243,242,238,0.10)] bg-[#181818] px-2.5 py-0.5 font-mono text-[10px] text-[rgba(243,242,238,0.62)]">
                          branch:{entry.branch}
                        </span>
                        <ChevronDownIcon
                          className={`h-4 w-4 shrink-0 text-[rgba(243,242,238,0.56)] transition-transform duration-[220ms] ${
                            isExpanded ? "rotate-180 text-[#F3F2EE]" : ""
                          }`}
                        />
                      </div>
                    </button>

                    {/* Expandable Commit Detail Drawer */}
                    <div
                      id={`commit-detail-${entry.id}`}
                      aria-hidden={!isExpanded}
                      className={`grid transition-[grid-template-rows,opacity] duration-[260ms] ${
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-[40px] pb-5 pr-2 pt-1 sm:ml-[44px] md:ml-[180px] md:pr-6">
                          <div className="space-y-4 rounded-xl border border-[rgba(243,242,238,0.10)] bg-[#141414] p-4 sm:p-5">
                            <p className="max-w-[65ch] text-[14px] leading-6 text-[rgba(243,242,238,0.74)]">
                              {entry.description}
                            </p>

                            <dl className="grid gap-3 border-t border-[rgba(243,242,238,0.08)] pt-3.5 text-[12px] sm:grid-cols-3">
                              <div className="flex items-start gap-2">
                                <ClockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[rgba(243,242,238,0.48)]" />
                                <div>
                                  <dt className="text-[rgba(243,242,238,0.48)]">
                                    Time & duration
                                  </dt>
                                  <dd className="mt-0.5 tabular-nums text-[#F3F2EE]">
                                    {entry.startTime} – {entry.endTime} ({entry.duration})
                                  </dd>
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[rgba(243,242,238,0.48)]" />
                                <div>
                                  <dt className="text-[rgba(243,242,238,0.48)]">
                                    Venue
                                  </dt>
                                  <dd className="mt-0.5 text-[#F3F2EE]">
                                    {entry.venue}
                                  </dd>
                                </div>
                              </div>
                              <div>
                                <dt className="text-[rgba(243,242,238,0.48)]">
                                  Host / Speaker
                                </dt>
                                <dd className="mt-0.5 text-[#F3F2EE]">
                                  {entry.speakerOrHost}
                                </dd>
                              </div>
                            </dl>

                            {entry.href && entry.hrefLabel && (
                              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(243,242,238,0.08)] pt-3">
                                {entry.hrefStatus === "ready" ? (
                                  <Link
                                    href={entry.href}
                                    tabIndex={isExpanded ? 0 : -1}
                                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F3F2EE] transition-colors hover:text-[#4384F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                                  >
                                    <span>{entry.hrefLabel}</span>
                                    <ArrowRightIcon className="h-3.5 w-3.5" />
                                  </Link>
                                ) : (
                                  <button
                                    type="button"
                                    tabIndex={isExpanded ? 0 : -1}
                                    onClick={() => setRouteNotice(entry)}
                                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[rgba(243,242,238,0.72)] transition-colors hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                                  >
                                    <span>{entry.hrefLabel}</span>
                                    <span className="font-mono text-[10px] text-[rgba(243,242,238,0.45)]">
                                      (upcoming)
                                    </span>
                                  </button>
                                )}
                                <span className="font-mono text-[10px] text-[rgba(243,242,238,0.42)]">
                                  PROVISIONAL
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {/* Non-404 notice for upcoming event links inside schedule */}
        {routeNotice && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-[rgba(243,242,238,0.20)] bg-[#111111] px-4 py-3 text-[13px] leading-5 text-[#F3F2EE]"
          >
            <div className="flex items-start gap-2.5">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
              <p className="text-[rgba(243,242,238,0.74)]">
                <strong className="font-medium text-[#F3F2EE]">
                  {routeNotice.hrefLabel}
                </strong>{" "}
                — {routeNotice.comingSoonNote ?? "This route will be available in an upcoming phase."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRouteNotice(null)}
              aria-label="Dismiss schedule link notice"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[rgba(243,242,238,0.58)] hover:text-[#F3F2EE]"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Quiet Provisional Footnote */}
        <p className="mt-5 max-w-[78ch] text-[12px] leading-5 text-[rgba(243,242,238,0.5)]">
          {SCHEDULE_CONFIG.provisionalNotice}
        </p>
      </div>
    </section>
  );
}
