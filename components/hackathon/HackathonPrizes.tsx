"use client";

import { useEffect, useRef } from "react";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import {
  ensureGsapPlugins,
  GSAP_SHARP_EASE,
  prefersReducedMotion,
  Reveal,
} from "@/components/animations";
import { InfoIcon } from "@/components/ui/Icons";

/**
 * Editorial oversized-numeral Prizes & Rewards layout.
 * Uses pure typographic scale & animated structural rules instead of trophy cards.
 * Clearly marks all dummy amounts as provisional and unconfirmed.
 */
export function HackathonPrizes() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prizesSection, rewards } = hackathonConfig;

  const podium = rewards.filter((r) => r.tier === "podium");
  const special = rewards.filter((r) => r.tier === "special");
  const benefits = rewards.filter((r) => r.tier === "benefit");

  const firstPrize = podium[0];
  const runnersUp = podium.slice(1);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const bars = sectionEl.querySelectorAll<HTMLElement>("[data-prize-bar]");
      if (bars.length > 0) {
        gsap.fromTo(
          bars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: GSAP_SHARP_EASE,
            stagger: 0.1,
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 78%",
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
      id="prizes"
      ref={sectionRef}
      aria-labelledby="hackathon-prizes-heading"
      className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Header + Total Pool Display */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {prizesSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{prizesSection.eyebrow}</span>
            </div>
            <h2
              id="hackathon-prizes-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {prizesSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[16px]">
              {prizesSection.description}
            </p>
          </div>

          <div className="border-t border-[rgba(243,242,238,0.14)] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-mono text-[11px] tracking-[0.06em] text-[#FABB05]">
              {prizesSection.poolLabel.toUpperCase()}
            </p>
            <p
              className="mt-2 tabular-nums font-medium tracking-[-0.04em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(2.5rem, 5.2vw, 3.9rem)",
                lineHeight: 1.0,
              }}
            >
              {prizesSection.poolDisplay}
            </p>
          </div>
        </div>

        {/* Provisional Disclaimer Banner */}
        <div
          role="note"
          className="mt-8 flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.72)]"
        >
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
          <p>{prizesSection.notice}</p>
        </div>

        {/* Dominant First Prize Showcase */}
        {firstPrize && (
          <Reveal className="mt-10 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#090909] p-6 md:p-9">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="space-y-2 lg:col-span-5">
                <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.58)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#FABB05]"
                  />
                  <span>
                    RANK {firstPrize.rankLabel} · {firstPrize.category.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-[24px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
                  {firstPrize.title}
                </h3>
                <p className="max-w-[46ch] text-[14px] leading-6 text-[rgba(243,242,238,0.64)]">
                  {firstPrize.description}
                </p>
              </div>

              <div className="lg:col-span-7 lg:text-right">
                <p
                  className="tabular-nums font-medium tracking-[-0.045em] text-[#F3F2EE]"
                  style={{
                    fontSize: "clamp(3rem, 7vw, 5.25rem)",
                    lineHeight: 0.96,
                  }}
                >
                  {firstPrize.amount}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2 lg:justify-end">
                  {firstPrize.perks.map((perk) => (
                    <li
                      key={perk}
                      className="rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2.5 py-1 text-[12px] text-[rgba(243,242,238,0.72)]"
                    >
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 h-[2px] w-full overflow-hidden bg-[rgba(243,242,238,0.08)]">
              <div
                data-prize-bar
                className="h-full w-full bg-[#FABB05]"
              />
            </div>
          </Reveal>
        )}

        {/* Second & Third Place Split Ledger */}
        <Reveal
          staggerSelector="[data-runner]"
          stagger={0.07}
          className="mt-6 grid gap-6 md:grid-cols-2"
        >
          {runnersUp.map((reward) => {
            const accent = accentStyles[reward.accent];
            const barWidth = reward.rankLabel === "02" ? "68%" : "46%";
            return (
              <article
                key={reward.id}
                data-runner
                className="flex flex-col justify-between rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-6 md:p-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.58)]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      <span>
                        RANK {reward.rankLabel} · {reward.category.toUpperCase()}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-[rgba(243,242,238,0.46)]">
                      PROVISIONAL
                    </span>
                  </div>

                  <p
                    className="tabular-nums font-medium tracking-[-0.04em] text-[#F3F2EE]"
                    style={{
                      fontSize: "clamp(2.4rem, 4.8vw, 3.6rem)",
                      lineHeight: 1.0,
                    }}
                  >
                    {reward.amount}
                  </p>

                  <div>
                    <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[#F3F2EE]">
                      {reward.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                      {reward.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="h-[2px] w-full overflow-hidden bg-[rgba(243,242,238,0.08)]">
                    <div
                      data-prize-bar
                      className="h-full"
                      style={{ width: barWidth, backgroundColor: accent.hex }}
                    />
                  </div>
                  <p className="text-[12px] text-[rgba(243,242,238,0.56)]">
                    {reward.perks.join(" · ")}
                  </p>
                </div>
              </article>
            );
          })}
        </Reveal>

        {/* Special Category Awards Row */}
        <div className="mt-12 border-t border-[rgba(243,242,238,0.14)] pt-10">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#F3F2EE]">
              Special category awards
            </h3>
            <span className="font-mono text-[11px] text-[rgba(243,242,238,0.5)]">
              DUMMY AMOUNTS · *UNCONFIRMED
            </span>
          </div>

          <div className="grid divide-y divide-[rgba(243,242,238,0.08)] border-y border-[rgba(243,242,238,0.12)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {special.map((award, index) => {
              const accent = accentStyles[award.accent];
              return (
                <div
                  key={award.id}
                  className={`flex flex-col justify-between gap-4 py-6 sm:px-5 ${
                    index > 0
                      ? "lg:border-l lg:border-[rgba(243,242,238,0.08)]"
                      : "lg:pl-0"
                  } ${
                    index === 1
                      ? "sm:border-l sm:border-[rgba(243,242,238,0.08)]"
                      : index === 2
                        ? "sm:border-t sm:border-[rgba(243,242,238,0.08)] lg:border-t-0 lg:pl-5"
                        : index === 3
                          ? "sm:border-t sm:border-l sm:border-[rgba(243,242,238,0.08)] lg:border-t-0"
                          : "sm:pl-0"
                  }`}
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[rgba(243,242,238,0.54)]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      {award.rankLabel}
                    </span>
                    <h4 className="text-[16px] font-medium leading-5 text-[#F3F2EE]">
                      {award.title}
                    </h4>
                    <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.58)]">
                      {award.description}
                    </p>
                  </div>
                  <p className="tabular-nums text-[22px] font-medium tracking-[-0.03em] text-[#F3F2EE]">
                    {award.amount}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificates & Participation Benefits */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {benefits.map((item) => {
            const accent = accentStyles[item.accent];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 border-t border-[rgba(243,242,238,0.12)] pt-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[12px] text-[rgba(243,242,238,0.58)]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      {item.category}
                    </span>
                    <span className="tabular-nums font-mono text-[11px] text-[#F3F2EE]">
                      {item.amount}
                    </span>
                  </div>
                  <h4 className="text-[17px] font-medium text-[#F3F2EE]">
                    {item.title}
                  </h4>
                  <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.62)]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
