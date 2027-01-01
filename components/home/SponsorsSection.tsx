"use client";

import { useState } from "react";
import Image from "next/image";
import { SPONSORS_CONFIG, type SponsorEntry } from "@/config/sponsors";
import { SITE_CONFIG } from "@/config/site";
import { Reveal, TextReveal } from "@/components/animations";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

function SponsorWordmark({ sponsor }: { sponsor: SponsorEntry }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogo = Boolean(sponsor.logoUrl) && !logoFailed;

  if (showLogo && sponsor.logoUrl) {
    return (
      <div className="relative h-10 w-36 sm:h-12 sm:w-44">
        <Image
          src={sponsor.logoUrl}
          alt={sponsor.logoAlt ?? `${sponsor.name} logo`}
          fill
          sizes="176px"
          onError={() => setLogoFailed(true)}
          className="object-contain opacity-90 transition-opacity duration-[200ms] group-hover:opacity-100"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <div className="inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.02em] text-[rgba(243,242,238,0.82)] sm:text-[17px]">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[rgba(243,242,238,0.42)]"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
        <span>{sponsor.name}</span>
      </div>
      <span className="font-mono text-[10px] tracking-[0.05em] text-[rgba(243,242,238,0.44)]">
        {sponsor.descriptor.toUpperCase()}
      </span>
    </div>
  );
}

function SponsorTile({
  sponsor,
  isTitle = false,
}: {
  sponsor: SponsorEntry;
  isTitle?: boolean;
}) {
  const heightClass = isTitle ? "min-h-[124px] sm:min-h-[140px]" : "min-h-[96px] sm:min-h-[108px]";
  const classes = `sponsor-tile group relative flex ${heightClass} flex-col items-center justify-center rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111] px-5 py-5 transition-colors duration-[200ms] hover:border-[rgba(243,242,238,0.28)] hover:bg-[#141414]`;

  if (sponsor.websiteUrl && !sponsor.isPlaceholder) {
    return (
      <a
        href={sponsor.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${sponsor.name} (opens in new tab)`}
        className={`${classes} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]`}
      >
        <SponsorWordmark sponsor={sponsor} />
        <ArrowUpRightIcon className="absolute top-3.5 right-3.5 h-3.5 w-3.5 text-[rgba(243,242,238,0.42)] transition-transform duration-[200ms] group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-[#F3F2EE]" />
      </a>
    );
  }

  return (
    <div className={classes}>
      <SponsorWordmark sponsor={sponsor} />
    </div>
  );
}

export default function SponsorsSection() {
  if (!SPONSORS_CONFIG.showSection) return null;

  const visibleItems = SPONSORS_CONFIG.items.filter((item) =>
    SPONSORS_CONFIG.showSampleSlots ? true : !item.isPlaceholder,
  );

  if (visibleItems.length === 0) return null;

  const hasSamples = visibleItems.some((item) => item.isPlaceholder);

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="dg-section-anchor w-full border-t border-[rgba(243,242,238,0.10)] bg-[#090909] py-16 antialiased md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Chapter Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
            <div className="flex items-center gap-3">
              <span className="tabular-nums text-[#F3F2EE]">
                {SPONSORS_CONFIG.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{SPONSORS_CONFIG.chapterLabel}</span>
            </div>
            <span className="text-[12px] text-[rgba(243,242,238,0.52)]">
              {SPONSORS_CONFIG.sideNote}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <TextReveal
                as="h2"
                text={SPONSORS_CONFIG.heading}
                className="text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#F3F2EE]"
                duration={0.8}
              />
              <span id="sponsors-heading" className="sr-only">
                {SPONSORS_CONFIG.heading}
              </span>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
              <p className="max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)] md:text-[16px]">
                {SPONSORS_CONFIG.description}
              </p>
            </Reveal>
          </div>
        </header>

        {/* Tiered Editorial Partner Grid */}
        <div className="mt-8 space-y-6 md:mt-10 md:space-y-7">
          {SPONSORS_CONFIG.tiers.map((tier, tierIdx) => {
            const tierItems = visibleItems.filter((i) => i.tier === tier.id);
            if (tierItems.length === 0) return null;

            return (
              <Reveal
                key={tier.id}
                delay={tierIdx * 0.03}
                start="top 98%"
                className="grid gap-4 border-t border-[rgba(243,242,238,0.08)] pt-5 lg:grid-cols-12 lg:gap-8"
              >
                <div className="space-y-1 lg:col-span-3">
                  <h3 className="text-[14px] font-medium text-[#F3F2EE]">
                    {tier.label}
                  </h3>
                  <p className="text-[12px] leading-5 text-[rgba(243,242,238,0.52)]">
                    {tier.description}
                  </p>
                </div>

                <div
                  className={`grid gap-3 lg:col-span-9 ${tier.columnsClass}`}
                >
                  {tierItems.map((sponsor) => (
                    <SponsorTile
                      key={sponsor.id}
                      sponsor={sponsor}
                      isTitle={tier.id === "title"}
                    />
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Partner Inquiry Callout + Honest Sample Notice */}
        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="space-y-1.5">
            <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#F3F2EE]">
              {SPONSORS_CONFIG.inquiryHeading}
            </h3>
            <p className="max-w-[54ch] text-[14px] leading-6 text-[rgba(243,242,238,0.66)]">
              {SPONSORS_CONFIG.inquiryDescription}
            </p>
          </div>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
              "Devolution '27 — Partnership Inquiry",
            )}`}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.22)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.36)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
          >
            <span>{SPONSORS_CONFIG.inquiryCtaLabel}</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        {hasSamples && (
          <p className="mt-4 text-[12px] leading-5 text-[rgba(243,242,238,0.48)]">
            {SPONSORS_CONFIG.sampleNotice}
          </p>
        )}
      </div>
    </section>
  );
}
