"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { Reveal } from "@/components/animations";
import { ArrowRightIcon, InfoIcon } from "@/components/ui/Icons";
import { TrackArtwork } from "./TrackArtwork";

interface HackathonTracksProps {
  onSelectProblem?: (problemId: string, trackId: string) => void;
}

/**
 * Interactive asymmetric Tracks workbench.
 * Avoids generic repeated cards: a left hairline-ruled index switches a rich
 * right-hand technical stage with custom SVG schematics & optional photography.
 */
export function HackathonTracks({ onSelectProblem }: HackathonTracksProps) {
  const { tracksSection, tracks, problems } = hackathonConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeTrack = tracks[activeIndex] ?? tracks[0];
  const activeAccent = accentStyles[activeTrack.accent];
  const relatedProblems = problems.filter((p) =>
    activeTrack.relatedProblemIds.includes(p.id),
  );
  const showTrackPhoto =
    Boolean(activeTrack.imageUrl) && !failedImages[activeTrack.id];

  const selectAndFocus = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      selectAndFocus((index + 1) % tracks.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectAndFocus((index - 1 + tracks.length) % tracks.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectAndFocus(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectAndFocus(tracks.length - 1);
    }
  };

  return (
    <section
      id="tracks"
      aria-labelledby="hackathon-tracks-heading"
      className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Chapter header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {tracksSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{tracksSection.eyebrow}</span>
            </div>
            <h2
              id="hackathon-tracks-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {tracksSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[16px]">
              {tracksSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[rgba(243,242,238,0.16)] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.6)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
            <p>{tracksSection.notice}</p>
          </div>
        </div>

        {/* Asymmetric Workbench */}
        <Reveal className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Interactive Index Rail */}
          <div
            role="tablist"
            aria-label="Hackathon tracks"
            className="min-w-0 divide-y divide-[rgba(243,242,238,0.10)] border-y border-[rgba(243,242,238,0.16)] lg:col-span-5"
          >
            {tracks.map((track, index) => {
              const isSelected = index === activeIndex;
              const accent = accentStyles[track.accent];
              return (
                <button
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  key={track.id}
                  id={`track-tab-${track.id}`}
                  role="tab"
                  type="button"
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`track-panel-${track.id}`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`group relative flex w-full items-start justify-between gap-4 py-5 pr-3 pl-4 text-left transition-colors duration-[200ms] ${
                    isSelected
                      ? "bg-[#090909] text-[#F3F2EE]"
                      : "text-[rgba(243,242,238,0.66)] hover:bg-[rgba(243,242,238,0.03)] hover:text-[#F3F2EE]"
                  }`}
                >
                  {/* Active left vertical rule */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] transition-opacity duration-[200ms]"
                    style={{
                      backgroundColor: accent.hex,
                      opacity: isSelected ? 1 : 0,
                    }}
                  />

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: isSelected
                            ? accent.hex
                            : "rgba(243,242,238,0.28)",
                        }}
                      />
                      <span className="tabular-nums font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.54)]">
                        {track.index} · {track.code}
                      </span>
                    </div>
                    <h3 className="text-[18px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE] md:text-[19px]">
                      {track.title}
                    </h3>
                    <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.58)]">
                      {track.tagline}
                    </p>
                  </div>

                  <ArrowRightIcon
                    className={`mt-2 h-4 w-4 shrink-0 transition-transform duration-[200ms] ${
                      isSelected
                        ? "translate-x-0 text-[#F3F2EE]"
                        : "-translate-x-1 text-[rgba(243,242,238,0.34)] group-hover:translate-x-0 group-hover:text-[rgba(243,242,238,0.72)]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Track Stage */}
          <div
            id={`track-panel-${activeTrack.id}`}
            role="tabpanel"
            aria-labelledby={`track-tab-${activeTrack.id}`}
            key={activeTrack.id}
            className="hk-panel-enter min-w-0 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#090909] p-3 lg:col-span-7"
          >
            {/* Visual Stage Cavity: Bespoke SVG Schematic + Optional Photo Inset */}
            <div className="hk-cavity-dots relative overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.62)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: activeAccent.hex }}
                  />
                  <span>{activeTrack.code} · SCHEMATIC</span>
                </span>
                <span className="rounded-full border border-[rgba(243,242,238,0.12)] bg-[#111111] px-2.5 py-0.5 text-[11px] text-[rgba(243,242,238,0.72)]">
                  {activeTrack.status}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="h-[164px] min-w-0 w-full sm:h-[180px]">
                  <TrackArtwork
                    artworkKey={activeTrack.artworkKey}
                    accentHex={activeAccent.hex}
                  />
                </div>

                {showTrackPhoto && activeTrack.imageUrl && (
                  <div className="relative hidden aspect-[4/3] w-[176px] overflow-hidden rounded-lg border border-[rgba(243,242,238,0.14)] bg-[#111111] sm:block">
                    <Image
                      src={activeTrack.imageUrl}
                      alt={activeTrack.imageAlt ?? `${activeTrack.title} preview`}
                      fill
                      sizes="176px"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [activeTrack.id]: true,
                        }))
                      }
                      className="object-cover brightness-[0.82]"
                    />
                    {activeTrack.isTemporaryImage && (
                      <span className="absolute right-1.5 bottom-1.5 rounded bg-[#090909]/85 px-1.5 py-0.5 font-mono text-[9px] text-[rgba(243,242,238,0.72)]">
                        TEMP
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Editorial Copy & Technical Metadata */}
            <div className="space-y-6 px-3 pt-6 pb-3 sm:px-4">
              <div>
                <h3 className="text-[24px] font-medium leading-8 tracking-[-0.02em] text-[#F3F2EE]">
                  {activeTrack.title}
                </h3>
                <p className="mt-2.5 max-w-[60ch] text-[15px] leading-6 text-[rgba(243,242,238,0.68)]">
                  {activeTrack.description}
                </p>
              </div>

              {/* Relevant Technologies */}
              <div className="border-t border-[rgba(243,242,238,0.08)] pt-5">
                <h4 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                  REPRESENTATIVE STACK
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeTrack.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[rgba(243,242,238,0.12)] bg-[#111111] px-3 py-1 text-[12px] leading-4 text-[#F3F2EE]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Example Challenges */}
              <div className="border-t border-[rgba(243,242,238,0.08)] pt-5">
                <h4 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                  EXAMPLE CHALLENGES
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeTrack.exampleChallenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-2.5 text-[14px] leading-5 text-[rgba(243,242,238,0.72)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: activeAccent.hex }}
                      />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Problem Statements Cross-Links */}
              <div className="border-t border-[rgba(243,242,238,0.08)] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                    RELATED SAMPLE BRIEFS
                  </h4>
                  <Link
                    href={`/hackathon/register?track=${activeTrack.id}`}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:text-[#4384F3]"
                  >
                    <span>Register for {activeTrack.shortTitle}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {relatedProblems.map((problem) => (
                    <a
                      key={problem.id}
                      href="#problems"
                      onClick={(event) => {
                        if (onSelectProblem) {
                          event.preventDefault();
                          onSelectProblem(problem.id, activeTrack.id);
                        }
                      }}
                      className="group flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[rgba(243,242,238,0.12)] bg-[#111111] px-3.5 py-2.5 transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)]"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[rgba(243,242,238,0.54)]">
                          {problem.code}
                        </p>
                        <p className="truncate text-[13px] font-medium text-[#F3F2EE]">
                          {problem.title}
                        </p>
                      </div>
                      <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[rgba(243,242,238,0.5)] transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:text-[#F3F2EE]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
