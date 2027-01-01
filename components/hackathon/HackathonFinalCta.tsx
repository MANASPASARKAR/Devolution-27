"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { hackathonConfig } from "@/config/hackathon";
import {
  ensureGsapPlugins,
  GSAP_SHARP_EASE,
  Magnetic,
  prefersReducedMotion,
  Reveal,
} from "@/components/animations";
import { ArrowRightIcon } from "@/components/ui/Icons";

/**
 * Closing CTA visually bookending the Hackathon Hero's blueprint drafting frame.
 * Features subtle scroll-converging corner registration marks and magnetic primary action.
 */
export function HackathonFinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const [bgFailed, setBgFailed] = useState(false);

  const { cta, event, media } = hackathonConfig;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const lines = sectionEl.querySelectorAll<HTMLElement>("[data-hk-cta-line]");
      if (lines.length > 0) {
        gsap.fromTo(
          lines,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.82,
            ease: GSAP_SHARP_EASE,
            stagger: 0.08,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 78%",
              once: true,
            },
          },
        );
      }

      const corners = sectionEl.querySelectorAll<SVGPathElement>(
        "[data-hk-corner]",
      );
      corners.forEach((path) => {
        const len = path.getTotalLength();
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.0,
            ease: GSAP_SHARP_EASE,
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 80%",
              once: true,
            },
          },
        );
      });
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hackathon-cta-heading"
      className="relative w-full overflow-x-clip bg-[#090909] py-20 md:py-28 lg:py-32"
    >
      {/* Subtle monochrome backdrop from existing assets */}
      {!bgFailed && media.ctaBackdrop.src && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.26]"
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

      {/* Blueprint corner calibration marks */}
      <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-6 md:px-8">
        <div className="relative rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909]/85 px-6 py-14 text-center sm:px-10 md:py-20">
          {/* Four undistorted corner calibration SVGs */}
          {[
            { pos: "top-3 left-3", d: "M1 17 V1 H17", color: "#4384F3" },
            { pos: "top-3 right-3", d: "M1 1 H17 V17", color: "#EA4335" },
            { pos: "bottom-3 left-3", d: "M1 1 V17 H17", color: "#236232" },
            { pos: "bottom-3 right-3", d: "M1 17 H17 V1", color: "#FABB05" },
          ].map((corner) => (
            <svg
              key={corner.pos}
              viewBox="0 0 18 18"
              width="18"
              height="18"
              aria-hidden="true"
              className={`pointer-events-none absolute ${corner.pos}`}
            >
              <path
                data-hk-corner
                d={corner.d}
                fill="none"
                stroke={corner.color}
                strokeWidth="1.25"
                strokeLinecap="square"
              />
            </svg>
          ))}

          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.62)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#4384F3]"
              />
              <span>
                {event.brand.toUpperCase()} · {cta.eyebrow.toUpperCase()}
              </span>
            </p>
          </Reveal>

          <h2
            id="hackathon-cta-heading"
            className="mt-5 font-medium tracking-[-0.04em] text-[#F3F2EE]"
            style={{
              fontSize: "clamp(2.35rem, 6vw, 4.75rem)",
              lineHeight: 1.0,
            }}
          >
            <span className="block overflow-hidden pb-[0.04em] text-[rgba(243,242,238,0.58)]">
              <span
                data-hk-cta-line
                className="inline-block will-change-transform"
              >
                {cta.headingLine1}
              </span>
            </span>
            <span className="mt-0.5 block overflow-hidden pb-[0.06em]">
              <span
                data-hk-cta-line
                className="inline-block will-change-transform"
              >
                {cta.headingLine2}
              </span>
            </span>
          </h2>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-[54ch] text-[15px] leading-6 text-[rgba(243,242,238,0.68)] md:text-[17px] md:leading-7">
              {cta.description}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mx-auto mt-7 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-y border-[rgba(243,242,238,0.12)] px-4 py-2.5 text-[13px] text-[#F3F2EE]">
              <span className="tabular-nums">{event.date}</span>
              <span aria-hidden="true" className="text-[rgba(243,242,238,0.28)]">
                ·
              </span>
              <span className="tabular-nums">{event.duration}</span>
              <span aria-hidden="true" className="text-[rgba(243,242,238,0.28)]">
                ·
              </span>
              <span className="text-[rgba(243,242,238,0.72)]">{event.venue}</span>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic strength={5} className="w-full sm:w-auto">
                <Link
                  href={cta.primaryHref}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-7 text-[15px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] sm:w-auto"
                >
                  <span>{cta.primaryLabel}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Magnetic>
              <Link
                href={cta.secondaryHref}
                className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-7 text-[15px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.34)] hover:bg-[#111111] sm:w-auto"
              >
                {cta.secondaryLabel}
              </Link>
            </div>
          </Reveal>

          <p className="mx-auto mt-7 max-w-[58ch] text-[12px] leading-5 text-[rgba(243,242,238,0.48)]">
            {cta.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}
