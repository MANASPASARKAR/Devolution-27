"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  getSessionsForSpeaker,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { GDG_ACCENTS } from "@/config/site";
import { ArrowRightIcon, InfoIcon, LinkedInIcon } from "@/components/ui/Icons";
import { SpeakerPortrait } from "./SpeakerPortrait";

/**
 * Asymmetric portrait-driven Speaker Directory.
 * Combines a featured keynote duo on top with a staggered 3-column editorial
 * grid below, complete with search and expertise filtering.
 */
export function SpeakerDirectory() {
  const { speakersSection, speakers } = SPEAKER_SESSION_CONFIG;
  const [query, setQuery] = useState("");
  const [activeExpertise, setActiveExpertise] = useState<string>("All");

  const expertiseOptions = useMemo(() => {
    const set = new Set<string>();
    speakers.forEach((s) => s.expertise.forEach((e) => set.add(e)));
    return ["All", ...Array.from(set)];
  }, [speakers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return speakers.filter((speaker) => {
      const matchesExpertise =
        activeExpertise === "All" ||
        speaker.expertise.includes(activeExpertise);
      if (!matchesExpertise) return false;
      if (!q) return true;
      return (
        speaker.fullName.toLowerCase().includes(q) ||
        speaker.designation.toLowerCase().includes(q) ||
        speaker.company.toLowerCase().includes(q) ||
        speaker.expertise.some((e) => e.toLowerCase().includes(q))
      );
    });
  }, [speakers, query, activeExpertise]);

  const isDefaultView = activeExpertise === "All" && !query.trim();
  const featured = isDefaultView ? filtered.filter((s) => s.featured) : [];
  const rest = isDefaultView ? filtered.filter((s) => !s.featured) : filtered;

  return (
    <section
      id="speakers"
      aria-labelledby="ss-speakers-heading"
      className="ss-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {speakersSection.chapterIndex}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
              <span>{speakersSection.eyebrow}</span>
            </div>
            <h2
              id="ss-speakers-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {speakersSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[16px]">
              {speakersSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[#FABB05] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.64)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
            <p>{speakersSection.notice}</p>
          </div>
        </div>

        {/* Search + Expertise Filters */}
        <div className="mt-10 flex flex-col gap-4 border-y border-[rgba(243,242,238,0.14)] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter speakers by expertise">
            {expertiseOptions.map((option) => {
              const active = activeExpertise === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveExpertise(option)}
                  className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors duration-[180ms] ${
                    active
                      ? "border-[#F3F2EE] bg-[#F3F2EE] font-medium text-[#090909]"
                      : "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.7)] hover:border-[rgba(243,242,238,0.3)] hover:text-[#F3F2EE]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="speaker-search" className="sr-only">
              Search speakers
            </label>
            <input
              id="speaker-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, role, topic..."
              className="min-h-[40px] w-full rounded-none border border-[rgba(243,242,238,0.16)] bg-[#090909] px-3 py-2 text-[14px] text-[#F3F2EE] placeholder:text-[rgba(243,242,238,0.38)] hover:border-[rgba(243,242,238,0.28)] lg:w-[240px]"
            />
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-[15px] text-[rgba(243,242,238,0.62)]">
            No sample speakers match &ldquo;{query}&rdquo;.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveExpertise("All");
              }}
              className="text-[#4384F3] underline underline-offset-4 hover:text-[#F3F2EE]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {/* Featured Keynote Editorial Pair (Asymmetric Split Layout) */}
            {featured.length > 0 && (
              <div className="grid gap-6 lg:grid-cols-2">
                {featured.map((speaker) => {
                  const sessions = getSessionsForSpeaker(speaker);
                  const accentHex = GDG_ACCENTS[speaker.accent].hex;
                  return (
                    <article
                      key={speaker.id}
                      className="ss-speaker-card ss-panel-enter grid gap-5 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#090909] p-4 sm:grid-cols-[200px_1fr] sm:items-stretch sm:p-5"
                    >
                      <Link
                        href={`/speaker-session/${speaker.slug}`}
                        className="block"
                        aria-label={`View profile for ${speaker.fullName}`}
                      >
                        <SpeakerPortrait
                          name={speaker.fullName}
                          initials={speaker.initials}
                          imageUrl={speaker.portraitUrl}
                          imageAlt={speaker.portraitAlt}
                          objectPosition={speaker.portraitObjectPosition}
                          accent={speaker.accent}
                          aspectClass="aspect-[4/5]"
                          sizeLabel="KEYNOTE TBA"
                        />
                      </Link>

                      <div className="flex flex-col justify-between gap-4 py-1">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.58)]">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: accentHex }}
                              />
                              FEATURED · SAMPLE
                            </span>
                            <span className="tabular-nums font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                              {sessions.length}{" "}
                              {sessions.length === 1 ? "SESSION" : "SESSIONS"}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-[22px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
                              <Link
                                href={`/speaker-session/${speaker.slug}`}
                                className="hover:text-[#4384F3] transition-colors"
                              >
                                {speaker.fullName}
                              </Link>
                            </h3>
                            <p className="mt-1 text-[13px] text-[rgba(243,242,238,0.68)]">
                              {speaker.designation}
                            </p>
                            <p className="text-[12px] text-[rgba(243,242,238,0.5)]">
                              {speaker.company}
                            </p>
                          </div>

                          <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.64)]">
                            {speaker.shortBio}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(243,242,238,0.08)] pt-3">
                          <Link
                            href={`/speaker-session/${speaker.slug}`}
                            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F3F2EE] transition-colors hover:text-[#4384F3]"
                          >
                            <span>View details</span>
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={speaker.socials.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${speaker.fullName} LinkedIn (placeholder link)`}
                            className="inline-flex items-center gap-1 text-[12px] text-[rgba(243,242,238,0.54)] transition-colors hover:text-[#F3F2EE]"
                          >
                            <LinkedInIcon className="h-3.5 w-3.5" />
                            <span>LinkedIn</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Staggered 3-Column Editorial Portrait Grid */}
            {rest.length > 0 && (
              <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((speaker, idx) => {
                  const sessions = getSessionsForSpeaker(speaker);
                  const accentHex = GDG_ACCENTS[speaker.accent].hex;
                  return (
                    <article
                      key={speaker.id}
                      className={`ss-speaker-card ss-panel-enter flex flex-col justify-between gap-4 border-t border-[rgba(243,242,238,0.12)] pt-5 ${
                        isDefaultView && idx % 3 === 1 ? "lg:mt-7" : ""
                      }`}
                    >
                      <div className="space-y-4">
                        <Link
                          href={`/speaker-session/${speaker.slug}`}
                          className="block"
                          aria-label={`View profile for ${speaker.fullName}`}
                        >
                          <SpeakerPortrait
                            name={speaker.fullName}
                            initials={speaker.initials}
                            imageUrl={speaker.portraitUrl}
                            imageAlt={speaker.portraitAlt}
                            objectPosition={speaker.portraitObjectPosition}
                            accent={speaker.accent}
                            aspectClass="aspect-[4/5]"
                          />
                        </Link>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.5)]">
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: accentHex }}
                              />
                              PROVISIONAL
                            </span>
                            <span className="tabular-nums">
                              {sessions.length}{" "}
                              {sessions.length === 1 ? "SESSION" : "SESSIONS"}
                            </span>
                          </div>

                          <h3 className="text-[20px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                            <Link
                              href={`/speaker-session/${speaker.slug}`}
                              className="transition-colors hover:text-[#4384F3]"
                            >
                              {speaker.fullName}
                            </Link>
                          </h3>
                          <p className="text-[13px] text-[rgba(243,242,238,0.68)]">
                            {speaker.designation}
                          </p>
                          <p className="text-[12px] text-[rgba(243,242,238,0.48)]">
                            {speaker.company}
                          </p>
                          <p className="pt-1 text-[13px] leading-5 text-[rgba(243,242,238,0.6)]">
                            {speaker.shortBio}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-[rgba(243,242,238,0.08)] pt-3">
                        <Link
                          href={`/speaker-session/${speaker.slug}`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F3F2EE] transition-colors hover:text-[#4384F3]"
                        >
                          <span>View details</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </Link>
                        <a
                          href={speaker.socials.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${speaker.fullName} LinkedIn (placeholder link)`}
                          className="text-[rgba(243,242,238,0.5)] transition-colors hover:text-[#F3F2EE]"
                        >
                          <LinkedInIcon className="h-4 w-4" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
