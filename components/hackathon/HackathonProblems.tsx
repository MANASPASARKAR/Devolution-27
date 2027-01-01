"use client";

import { useState } from "react";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { Reveal } from "@/components/animations";
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  InfoIcon,
} from "@/components/ui/Icons";

interface HackathonProblemsProps {
  selectedTrack?: string;
  onTrackChange?: (trackId: string) => void;
  expandedId?: string | null;
  onExpandedChange?: (id: string | null) => void;
}

/**
 * Filterable & expandable repository of provisional problem statements.
 * Controlled optionally by HackathonExperienceClient so track cross-links work.
 */
export function HackathonProblems({
  selectedTrack,
  onTrackChange,
  expandedId,
  onExpandedChange,
}: HackathonProblemsProps) {
  const { problemsSection, problems, tracks } = hackathonConfig;
  const [localTrack, setLocalTrack] = useState<string>("all");
  const [localExpanded, setLocalExpanded] = useState<string | null>(
    problems[0]?.id ?? null,
  );

  const activeTrack = selectedTrack ?? localTrack;
  const activeExpanded =
    expandedId !== undefined ? expandedId : localExpanded;

  const setTrack = (value: string) => {
    if (onTrackChange) onTrackChange(value);
    else setLocalTrack(value);
  };

  const setExpanded = (value: string | null) => {
    if (onExpandedChange) onExpandedChange(value);
    else setLocalExpanded(value);
  };

  const filtered =
    activeTrack === "all"
      ? problems
      : problems.filter((p) => p.trackId === activeTrack);

  const trackLookup = new Map(tracks.map((t) => [t.id, t]));

  return (
    <section
      id="problems"
      aria-labelledby="hackathon-problems-heading"
      className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {problemsSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{problemsSection.eyebrow}</span>
            </div>
            <h2
              id="hackathon-problems-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {problemsSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[16px]">
              {problemsSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[rgba(243,242,238,0.16)] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.6)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
            <p>{problemsSection.notice}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.14)] pb-5">
          <div
            role="group"
            aria-label="Filter problem statements by track"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setTrack("all")}
              aria-pressed={activeTrack === "all"}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-[180ms] ${
                activeTrack === "all"
                  ? "border-[#F3F2EE] bg-[#F3F2EE] font-medium text-[#090909]"
                  : "border-[rgba(243,242,238,0.14)] bg-[#111111] text-[rgba(243,242,238,0.72)] hover:border-[rgba(243,242,238,0.28)] hover:text-[#F3F2EE]"
              }`}
            >
              All tracks
            </button>
            {tracks.map((track) => {
              const isSelected = activeTrack === track.id;
              const accent = accentStyles[track.accent];
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setTrack(track.id);
                    const firstMatch = problems.find(
                      (p) => p.trackId === track.id,
                    );
                    if (firstMatch) setExpanded(firstMatch.id);
                  }}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors duration-[180ms] ${
                    isSelected
                      ? "border-[rgba(243,242,238,0.42)] bg-[#181818] font-medium text-[#F3F2EE]"
                      : "border-[rgba(243,242,238,0.12)] bg-[#111111] text-[rgba(243,242,238,0.68)] hover:border-[rgba(243,242,238,0.26)] hover:text-[#F3F2EE]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                  />
                  <span>{track.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <p className="tabular-nums font-mono text-[12px] text-[rgba(243,242,238,0.52)]">
            Showing {String(filtered.length).padStart(2, "0")} /{" "}
            {String(problems.length).padStart(2, "0")} provisional briefs
          </p>
        </div>

        {/* Expandable Ledger */}
        <Reveal className="divide-y divide-[rgba(243,242,238,0.08)] border-b border-[rgba(243,242,238,0.14)]">
          {filtered.map((problem) => {
            const isOpen = activeExpanded === problem.id;
            const track = trackLookup.get(problem.trackId);
            const accent = accentStyles[problem.accent];
            const triggerId = `problem-trigger-${problem.id}`;
            const panelId = `problem-panel-${problem.id}`;

            return (
              <article
                key={problem.id}
                id={`brief-${problem.id}`}
                className="scroll-mt-32"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpanded(isOpen ? null : problem.id)}
                    className={`grid w-full items-start gap-4 py-6 text-left transition-colors duration-[180ms] md:grid-cols-[120px_1fr_auto] md:items-center md:gap-6 ${
                      isOpen
                        ? "bg-[rgba(243,242,238,0.02)]"
                        : "hover:bg-[rgba(243,242,238,0.015)]"
                    }`}
                  >
                    <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1">
                      <span className="tabular-nums font-mono text-[12px] font-medium tracking-[0.04em] text-[#F3F2EE]">
                        {problem.code}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[rgba(243,242,238,0.58)]">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                        />
                        <span>{track?.shortTitle ?? problem.trackId}</span>
                      </span>
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-[19px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                          {problem.title}
                        </span>
                      </div>
                      <p className="max-w-[65ch] text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                        {problem.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2.5 py-1 font-mono text-[11px] text-[rgba(243,242,238,0.68)]">
                        {problem.status}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-[180ms] ${
                          isOpen
                            ? "border-[rgba(243,242,238,0.28)] bg-[#111111] text-[#F3F2EE]"
                            : "border-[rgba(243,242,238,0.14)] text-[rgba(243,242,238,0.58)]"
                        }`}
                      >
                        <ChevronDownIcon
                          className={`h-4 w-4 transition-transform duration-[220ms] ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </div>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isOpen}
                  className="hk-accordion-panel"
                >
                  <div className="hk-accordion-inner">
                    <div className="mb-6 rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111] p-5 md:ml-[144px] md:p-6">
                      <div className="grid gap-6 lg:grid-cols-12">
                        <div className="space-y-4 lg:col-span-7">
                          <div>
                            <h4 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                              PROBLEM DESCRIPTION
                            </h4>
                            <p className="mt-2 max-w-[62ch] text-[14px] leading-6 text-[rgba(243,242,238,0.78)]">
                              {problem.description}
                            </p>
                          </div>

                          <div className="border-t border-[rgba(243,242,238,0.08)] pt-4">
                            <h4 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                              EXPECTED OUTCOME
                            </h4>
                            <p className="mt-2 max-w-[62ch] text-[14px] leading-6 text-[#F3F2EE]">
                              {problem.expectedOutcome}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between gap-5 border-t border-[rgba(243,242,238,0.08)] pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                          <div>
                            <h4 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                              KEY CONSTRAINTS
                            </h4>
                            <ul className="mt-2.5 space-y-2">
                              {problem.constraints.map((constraint) => (
                                <li
                                  key={constraint}
                                  className="flex items-start gap-2.5 text-[13px] leading-5 text-[rgba(243,242,238,0.68)]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full"
                                    style={{ backgroundColor: accent.hex }}
                                  />
                                  <span>{constraint}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(243,242,238,0.08)] pt-4">
                            <span className="font-mono text-[11px] text-[rgba(243,242,238,0.52)]">
                              SCOPE · {problem.difficulty.toUpperCase()}
                            </span>
                            {problem.documentUrl ? (
                              <a
                                href={problem.documentUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(243,242,238,0.2)] bg-[#090909] px-3 py-1.5 text-[12px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)]"
                              >
                                <span>
                                  {problem.documentLabel ?? "Download brief"}
                                </span>
                                <ExternalLinkIcon className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(243,242,238,0.1)] bg-[#181818] px-3 py-1.5 text-[12px] text-[rgba(243,242,238,0.54)]">
                                {problem.documentLabel ?? "Document · TBA"}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
