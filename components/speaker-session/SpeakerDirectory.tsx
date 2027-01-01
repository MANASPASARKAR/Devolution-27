"use client";

import { useState } from "react";
import {
  SPEAKER_SESSION_CONFIG,
  type SessionFormatFilter,
} from "@/config/speaker-session";
import { SpeakerSessionCard } from "./SpeakerSessionCard";

/**
 * Filterable Speakers & Sessions directory:
 * - Mobile (< 768px): horizontal snap-scroll carousel (.ss-carousel)
 * - Tablet (md): 2-column grid
 * - Desktop (lg / xl): 3-column / 4-column tall portrait grid
 */
export function SpeakerDirectory() {
  const { directorySection, sessions, registrationEnabled } =
    SPEAKER_SESSION_CONFIG;
  const [activeFilter, setActiveFilter] = useState<SessionFormatFilter>("all");

  const filteredSessions =
    activeFilter === "all"
      ? sessions
      : sessions.filter((session) => session.format === activeFilter);

  const slotCountLabel =
    filteredSessions.length === 1
      ? "1 slot"
      : `${filteredSessions.length} slots`;

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Monochrome format filter strip + live slot count */}
      <div className="flex flex-col gap-4 border-y border-[rgba(243,242,238,0.08)] py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter sessions by format"
          className="flex flex-wrap gap-2"
        >
          {directorySection.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex h-9 items-center justify-center rounded-lg border px-3.5 text-[14px] font-medium transition-colors duration-[180ms] ${
                  isActive
                    ? "border-[#F3F2EE] bg-[#F3F2EE] text-[#090909]"
                    : "border-[rgba(243,242,238,0.16)] bg-[#090909] text-[rgba(243,242,238,0.62)] hover:border-[rgba(243,242,238,0.28)] hover:bg-[#111111] hover:text-[#F3F2EE]"
                }`}
                style={{ transitionTimingFunction: "var(--ease-master)" }}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="tabular-nums text-[13px] leading-5 text-[rgba(243,242,238,0.62)]"
        >
          Showing {slotCountLabel}
        </p>
      </div>

      {/* Empty filter state */}
      {filteredSessions.length === 0 ? (
        <div className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] px-6 py-14 text-center">
          <p className="text-[15px] text-[rgba(243,242,238,0.62)]">
            {directorySection.emptyState}
          </p>
        </div>
      ) : (
        <>
          {/* Mobile horizontal snap-scroll carousel -> multi-column grid at md+ */}
          <ul
            aria-label="Speakers and session slots"
            className="ss-carousel -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredSessions.map((session) => (
              <li
                key={session.id}
                className="w-[82vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <SpeakerSessionCard
                  session={session}
                  registrationEnabled={registrationEnabled}
                />
              </li>
            ))}
          </ul>

          {/* Subtle mobile-only swipe cue when multiple cards are present */}
          {filteredSessions.length > 1 && (
            <p
              aria-hidden="true"
              className="text-right text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.48)] md:hidden"
            >
              Swipe to browse slots →
            </p>
          )}
        </>
      )}
    </div>
  );
}
