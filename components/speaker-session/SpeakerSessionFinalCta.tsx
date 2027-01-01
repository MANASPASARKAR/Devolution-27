"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { SITE_CONFIG } from "@/config/site";

export function SpeakerSessionFinalCta() {
  const { cta, identity, media } = SPEAKER_SESSION_CONFIG;
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section
      aria-labelledby="ss-cta-heading"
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

      {/* Subtle acoustic concentric arc motif */}
      <svg
        viewBox="0 0 800 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[260px] w-full max-w-[900px] opacity-35"
      >
        <path d="M80 320 A 320 320 0 0 1 720 320" stroke="rgba(67,132,243,0.35)" strokeWidth="1" />
        <path d="M160 320 A 240 240 0 0 1 640 320" stroke="rgba(243,242,238,0.16)" strokeWidth="1" />
        <path d="M240 320 A 160 160 0 0 1 560 320" stroke="rgba(243,242,238,0.1)" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[960px] px-5 text-center sm:px-6 md:px-8">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.62)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
            <span>
              {identity.eyebrow.toUpperCase()} · {cta.eyebrow.toUpperCase()}
            </span>
          </p>

          <h2
            id="ss-cta-heading"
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
            <span className="text-[rgba(243,242,238,0.72)]">{identity.venueLabel}</span>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={SITE_CONFIG.routes.speakerSessionRegister}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] sm:w-auto"
            >
              {cta.registerLabel}
            </Link>
            <a
              href="#sessions"
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-6 text-[14px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)] hover:bg-[#111111] sm:w-auto"
            >
              {cta.exploreLabel}
            </a>
          </div>

          <p className="mx-auto mt-7 max-w-[58ch] text-[12px] leading-5 text-[rgba(243,242,238,0.48)]">
            {cta.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}
