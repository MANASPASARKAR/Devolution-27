"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { SITE_CONFIG } from "@/config/site";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/ui/Icons";

export function JobFairFinalCta() {
  const { cta, identity, media } = JOB_FAIR_CONFIG;
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section
      aria-labelledby="jf-cta-heading"
      className="relative w-full overflow-x-clip bg-[#090909] py-20 md:py-28 lg:py-32"
    >
      {!bgFailed && media.ctaBackdrop.src && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.22]"
        >
          <Image
            src={media.ctaBackdrop.src}
            alt={media.ctaBackdrop.alt}
            fill
            sizes="100vw"
            onError={() => setBgFailed(true)}
            className={`object-cover ${media.ctaBackdrop.objectPosition ?? "object-bottom"}`}
          />
        </div>
      )}

      {/* Subtle network lattice lines behind closing CTA */}
      <svg
        viewBox="0 0 900 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[220px] w-full max-w-[960px] opacity-30"
      >
        <path d="M60 210 L240 120 L450 180 L660 110 L840 210" stroke="#236232" strokeWidth="1.2" />
        <path d="M120 220 L340 140 L560 160 L780 220" stroke="rgba(243,242,238,0.16)" strokeWidth="1" />
        {[
          [240, 120],
          [450, 180],
          [660, 110],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#111111" stroke="#236232" strokeWidth="1.2" />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-[960px] px-5 text-center sm:px-6 md:px-8">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.62)]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
          <span>{cta.eyebrow.toUpperCase()}</span>
        </p>

        <h2
          id="jf-cta-heading"
          className="mt-5 font-medium tracking-[-0.04em] text-[#F3F2EE]"
          style={{
            fontSize: "clamp(2.35rem, 6vw, 4.75rem)",
            lineHeight: 1.0,
          }}
        >
          <span className="block text-[rgba(243,242,238,0.56)]">
            {cta.line1}
          </span>
          <span className="mt-1 block">{cta.line2}</span>
        </h2>

        <p className="mx-auto mt-6 max-w-[54ch] text-[15px] leading-6 text-[rgba(243,242,238,0.68)] md:text-[17px]">
          {cta.description}
        </p>

        <div className="mx-auto mt-7 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-y border-[rgba(243,242,238,0.12)] px-4 py-2.5 text-[13px] text-[#F3F2EE]">
          <span className="tabular-nums">{identity.dateLabel}</span>
          <span aria-hidden="true" className="text-[rgba(243,242,238,0.28)]">·</span>
          <span className="text-[rgba(243,242,238,0.72)]">{identity.venueShort}</span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="#companies"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors hover:bg-[rgba(243,242,238,0.88)] sm:w-auto"
          >
            <span>{cta.primaryLabel}</span>
            <ArrowDownIcon className="h-4 w-4" />
          </a>
          <a
            href="#schedule"
            className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-6 text-[14px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)] sm:w-auto"
          >
            {cta.secondaryLabel}
          </a>
          <Link
            href={SITE_CONFIG.routes.home}
            className="inline-flex h-12 items-center justify-center gap-1.5 px-3 text-[13px] text-[rgba(243,242,238,0.72)] hover:text-[#F3F2EE]"
          >
            <span>{cta.homeLabel}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          <a
            href={cta.contactHref}
            className="inline-flex h-12 items-center justify-center px-3 text-[13px] text-[#4384F3] hover:text-[#F3F2EE]"
          >
            {cta.contactLabel}
          </a>
        </div>

        <p className="mx-auto mt-7 max-w-[58ch] text-[12px] leading-5 text-[rgba(243,242,238,0.48)]">
          {cta.footnote}
        </p>
      </div>
    </section>
  );
}
