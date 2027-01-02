"use client";

import Link from "next/link";
import { HOME_CONFIG } from "@/config/home";
import { GDG_ACCENTS } from "@/config/site";
import {
  CountUp,
  Reveal,
  TextReveal,
} from "@/components/animations";

export default function EventStatsSection() {
  const { statsSection, stats } = HOME_CONFIG;
  const leadStats = stats.filter((s) => s.featured);
  const secondaryStats = stats.filter((s) => !s.featured);

  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="dg-section-anchor w-full border-t border-[rgba(243,242,238,0.12)] bg-[#111111] py-16 antialiased md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Chapter Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
            <div className="flex items-center gap-3">
              <span className="tabular-nums text-[#F3F2EE]">
                {statsSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{statsSection.chapterLabel}</span>
            </div>
            <span className="text-[12px] text-[rgba(243,242,238,0.52)]">
              {statsSection.note}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <TextReveal
                as="h2"
                text={statsSection.heading}
                className="text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#F3F2EE]"
                duration={0.8}
              />
              <span id="stats-heading" className="sr-only">
                {statsSection.heading}
              </span>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
              <p className="max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)] md:text-[16px]">
                {statsSection.description}
              </p>
            </Reveal>
          </div>
        </header>

        {/* Oversized Editorial Numeric Ledger (2 Featured + 4 Secondary) */}
        <div className="mt-8 border-t border-b border-[rgba(243,242,238,0.14)] md:mt-10">
          {/* Top Featured Row */}
          {leadStats.length > 0 && (
            <div className="grid grid-cols-1 border-b border-[rgba(243,242,238,0.10)] md:grid-cols-2">
              {leadStats.map((stat, idx) => {
                const accent = GDG_ACCENTS[stat.accent];
                return (
                  <Reveal
                    key={stat.index}
                    delay={idx * 0.06}
                    start="top 96%"
                    className={`flex flex-col justify-between gap-4 py-7 md:py-9 ${
                      idx === 0
                        ? "border-b border-[rgba(243,242,238,0.08)] md:border-r md:border-b-0 md:pr-10"
                        : "md:pl-10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.05em] text-[rgba(243,242,238,0.5)]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                        />
                        <span className="tabular-nums">[{stat.index}]</span>
                      </span>
                      <span>
                        {stat.confirmed ? "CONFIRMED" : "PROVISIONAL EST."}
                      </span>
                    </div>

                    <div>
                      <p className="tabular-nums text-[clamp(3.5rem,7.2vw,5.75rem)] leading-[0.95] font-medium tracking-[-0.04em] text-[#F3F2EE]">
                        <CountUp
                          value={stat.value}
                          animate={stat.confirmed}
                          duration={0.9}
                        />
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-[18px] font-medium tracking-[-0.015em] text-[#F3F2EE]">
                          {stat.label}
                        </span>
                        {stat.note && (
                          <span className="text-[13px] text-[rgba(243,242,238,0.56)]">
                            {stat.note}
                          </span>
                        )}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* Bottom 4-Column Secondary Ledger */}
          {secondaryStats.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {secondaryStats.map((stat, idx) => {
                const accent = GDG_ACCENTS[stat.accent];
                const borderClasses = [
                  "border-r border-b lg:border-b-0 border-[rgba(243,242,238,0.08)]",
                  "border-b lg:border-b-0 lg:border-r border-[rgba(243,242,238,0.08)]",
                  "border-r border-[rgba(243,242,238,0.08)]",
                  "",
                ][idx] ?? "";

                const paddingClasses = [
                  "pr-4 sm:pr-6 lg:pl-0 lg:pr-6",
                  "pl-4 sm:pl-6 lg:px-6",
                  "pr-4 sm:pr-6 lg:px-6",
                  "pl-4 sm:pl-6 lg:pl-6 lg:pr-0",
                ][idx] ?? "";

                return (
                  <Reveal
                    key={stat.index}
                    delay={idx * 0.045}
                    start="top 98%"
                    className={`flex flex-col justify-between gap-4 py-6 lg:py-7 ${paddingClasses} ${borderClasses}`}
                  >
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.48)]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      <span className="tabular-nums">[{stat.index}]</span>
                    </span>

                    <div>
                      <p className="tabular-nums text-[clamp(2.1rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[#F3F2EE]">
                        <CountUp
                          value={stat.value}
                          animate={stat.confirmed}
                          duration={0.95}
                        />
                      </p>
                      <p className="mt-2 text-[14px] font-medium leading-5 text-[#F3F2EE]">
                        {stat.label}
                      </p>
                      {stat.note && (
                        <p className="mt-0.5 text-[12px] text-[rgba(243,242,238,0.52)]">
                          {stat.note}
                        </p>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Note + Handoff Link */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[68ch] text-[12px] leading-5 text-[rgba(243,242,238,0.52)]">
            {statsSection.estimateDisclaimer}
          </p>
          <Link
            href={statsSection.handoffLinkHref}
            className="shrink-0 text-[14px] font-medium text-[rgba(243,242,238,0.72)] transition-colors duration-[180ms] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
          >
            {statsSection.handoffLinkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
