"use client";

import { useEffect, useRef, useState } from "react";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import {
  ensureGsapPlugins,
  GSAP_SHARP_EASE,
  prefersReducedMotion,
} from "@/components/animations";
import { InfoIcon } from "@/components/ui/Icons";

/**
 * Interactive standalone Judging Criteria section.
 * Features a 100% proportional blueprint bar synced bidirectionally with
 * a structured editorial scorecard matrix and ScrollTrigger animated indicators.
 */
export function HackathonJudging() {
  const { judgingSection, judgingCriteria } = hackathonConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(
    judgingCriteria[0]?.id ?? "technical",
  );

  const totalWeight = judgingCriteria.reduce((sum, item) => sum + item.weight, 0);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const fills = sectionEl.querySelectorAll<HTMLElement>(
        "[data-criteria-fill]",
      );
      if (fills.length > 0) {
        gsap.fromTo(
          fills,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: GSAP_SHARP_EASE,
            stagger: 0.06,
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 76%",
              once: true,
            },
          },
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="judging"
      ref={sectionRef}
      aria-labelledby="hackathon-judging-heading"
      className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {judgingSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{judgingSection.eyebrow}</span>
            </div>
            <h2
              id="hackathon-judging-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {judgingSection.heading}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[16px]">
              {judgingSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[rgba(243,242,238,0.16)] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.6)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
            <p>{judgingSection.notice}</p>
          </div>
        </div>

        {/* Stacked 100% Proportional Blueprint Distribution Bar */}
        <div className="mt-12 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.58)]">
            <span>SCORING DISTRIBUTION · PROVISIONAL</span>
            <span className="tabular-nums text-[#F3F2EE]">
              TOTAL {totalWeight}%
            </span>
          </div>

          <div
            role="group"
            aria-label="Judging weight distribution totaling 100 percent"
            className="flex h-12 w-full gap-1 overflow-hidden rounded-lg border border-[rgba(243,242,238,0.12)] bg-[#090909] p-1"
          >
            {judgingCriteria.map((criterion) => {
              const isSelected = activeId === criterion.id;
              const accent = accentStyles[criterion.accent];
              const isDarkAccent = criterion.accent === "green";
              return (
                <button
                  key={criterion.id}
                  type="button"
                  onClick={() => setActiveId(criterion.id)}
                  onMouseEnter={() => setActiveId(criterion.id)}
                  aria-label={`${criterion.title}: ${criterion.weight}%`}
                  aria-pressed={isSelected}
                  style={{ width: `${criterion.weight}%` }}
                  className={`group relative h-full min-w-[28px] overflow-hidden rounded transition-opacity duration-[180ms] ${
                    isSelected
                      ? "opacity-100 ring-1 ring-[#F3F2EE]/80 ring-inset"
                      : "opacity-80 hover:opacity-95"
                  }`}
                >
                  <span
                    data-criteria-fill
                    className="block h-full w-full"
                    style={{
                      backgroundColor: accent.hex,
                      opacity: isSelected ? 1 : 0.72,
                    }}
                  />
                  <span
                    className={`pointer-events-none absolute inset-0 flex items-center justify-center tabular-nums font-mono text-[11px] font-semibold ${
                      isDarkAccent ? "text-[#F3F2EE]" : "text-[#090909]"
                    }`}
                  >
                    {criterion.weight}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured Scorecard Matrix */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {judgingCriteria.map((criterion) => {
            const isSelected = activeId === criterion.id;
            const accent = accentStyles[criterion.accent];
            return (
              <button
                key={criterion.id}
                type="button"
                onClick={() => setActiveId(criterion.id)}
                onMouseEnter={() => setActiveId(criterion.id)}
                aria-pressed={isSelected}
                className={`flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-[200ms] sm:p-6 ${
                  isSelected
                    ? "border-[rgba(243,242,238,0.34)] bg-[#111111]"
                    : "border-[rgba(243,242,238,0.12)] bg-[#090909] hover:border-[rgba(243,242,238,0.24)]"
                }`}
              >
                <div className="w-full space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.54)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accent.hex }}
                      />
                      <span>{criterion.index}</span>
                    </span>
                    <span
                      className="tabular-nums font-medium tracking-[-0.04em] text-[#F3F2EE]"
                      style={{ fontSize: "2rem", lineHeight: 1 }}
                    >
                      {criterion.weight}
                      <span className="ml-0.5 text-[16px] text-[rgba(243,242,238,0.54)]">
                        %
                      </span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[19px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                      {criterion.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                      {criterion.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 w-full space-y-3">
                  {/* Proportional horizontal indicator */}
                  <div className="h-[2px] w-full overflow-hidden bg-[rgba(243,242,238,0.08)]">
                    <div
                      data-criteria-fill
                      className="h-full"
                      style={{
                        width: `${Math.min(criterion.weight * 3.2, 100)}%`,
                        backgroundColor: accent.hex,
                      }}
                    />
                  </div>
                  <ul className="space-y-1">
                    {criterion.signals.map((signal) => (
                      <li
                        key={signal}
                        className="text-[12px] leading-4 text-[rgba(243,242,238,0.54)]"
                      >
                        — {signal}
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
