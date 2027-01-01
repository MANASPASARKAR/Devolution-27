"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOME_CONFIG } from "@/config/home";
import {
  ensureGsapPlugins,
  GSAP_EASE,
  Magnetic,
  prefersReducedMotion,
  Reveal,
} from "@/components/animations";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftBracketRef = useRef<SVGSVGElement>(null);
  const rightBracketRef = useRef<SVGSVGElement>(null);
  const [bgFailed, setBgFailed] = useState(false);

  const { finalCta } = HOME_CONFIG;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // Converging architectural GDG <> bracket choreography on scroll
      if (leftBracketRef.current) {
        gsap.fromTo(
          leftBracketRef.current,
          { x: -34, opacity: 0.25 },
          {
            x: 0,
            opacity: 0.85,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top bottom",
              end: "center center",
              scrub: 0.6,
            },
          },
        );
      }

      if (rightBracketRef.current) {
        gsap.fromTo(
          rightBracketRef.current,
          { x: 34, opacity: 0.25 },
          {
            x: 0,
            opacity: 0.85,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top bottom",
              end: "center center",
              scrub: 0.6,
            },
          },
        );
      }

      // Inner colored accent path draw
      const drawPaths = sectionEl.querySelectorAll<SVGPathElement>(
        "[data-cta-draw]",
      );
      drawPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.15,
            ease: GSAP_EASE,
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 78%",
              once: true,
            },
          },
        );
      });

      // Masked display title reveal
      const headlineLines = sectionEl.querySelectorAll<HTMLElement>(
        "[data-cta-line]",
      );
      if (headlineLines.length > 0) {
        gsap.fromTo(
          headlineLines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.85,
            ease: GSAP_EASE,
            stagger: 0.09,
            clearProps: "transform",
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

  const showBackdrop = Boolean(finalCta.backgroundImageUrl) && !bgFailed;

  return (
    <section
      id="register"
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="dg-section-anchor relative w-full overflow-x-clip border-t border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 antialiased md:py-20 lg:py-24"
    >
      {/* Optional configurable monochrome backdrop */}
      {showBackdrop && finalCta.backgroundImageUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.34]"
        >
          <Image
            src={finalCta.backgroundImageUrl}
            alt={finalCta.backgroundImageAlt ?? ""}
            fill
            sizes="100vw"
            onError={() => setBgFailed(true)}
            className="object-cover object-bottom"
          />
        </div>
      )}

      {/* Subtle architectural GDG <> SVG brackets flanking the closing lockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1380px] items-center justify-between px-6 md:flex"
      >
        <svg
          ref={leftBracketRef}
          viewBox="0 0 180 340"
          fill="none"
          className="h-[240px] w-auto lg:h-[300px]"
        >
          <path
            d="M148 28 L34 170 L148 312"
            stroke="rgba(243,242,238,0.18)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-cta-draw
            d="M160 66 L76 170 L160 274"
            stroke="#4384F3"
            strokeOpacity="0.68"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-cta-draw
            d="M160 112 L114 170 L160 228"
            stroke="#236232"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          ref={rightBracketRef}
          viewBox="0 0 180 340"
          fill="none"
          className="h-[240px] w-auto lg:h-[300px]"
        >
          <path
            d="M32 28 L146 170 L32 312"
            stroke="rgba(243,242,238,0.18)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-cta-draw
            d="M20 66 L104 170 L20 274"
            stroke="#EA4335"
            strokeOpacity="0.68"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-cta-draw
            d="M20 112 L66 170 L20 228"
            stroke="#FABB05"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Centered Editorial Closing Lockup */}
      <div className="relative z-10 mx-auto max-w-[820px] px-5 text-center sm:px-6 md:px-8">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 text-[12px] font-medium tracking-[0.04em] text-[rgba(243,242,238,0.68)] sm:text-[13px]">
            <span aria-hidden="true" className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FABB05]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
            </span>
            <span>{finalCta.eyebrow}</span>
          </p>
        </Reveal>

        <h2
          id="final-cta-heading"
          className="mt-6 font-medium tracking-[-0.04em] text-[#F3F2EE]"
          style={{
            fontSize: "clamp(2.45rem, 6.8vw, 5.25rem)",
            lineHeight: 0.98,
          }}
        >
          <span className="dg-text-mask block text-[rgba(243,242,238,0.62)]">
            <span data-cta-line className="inline-block will-change-transform">
              {finalCta.titleLine1}
            </span>
          </span>
          <span className="dg-text-mask mt-1 block">
            <span data-cta-line className="inline-block will-change-transform">
              {finalCta.titleLine2}
            </span>
          </span>
        </h2>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-[52ch] text-[16px] leading-7 text-[rgba(243,242,238,0.72)] md:text-[18px]">
            {finalCta.description}
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mx-auto mt-7 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 border-y border-[rgba(243,242,238,0.14)] px-4 py-2.5 text-[13px] text-[#F3F2EE]">
            <span className="tabular-nums">{finalCta.dateLabel}</span>
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-[1px] bg-[rgba(243,242,238,0.2)] sm:block"
            />
            <span className="text-[rgba(243,242,238,0.76)]">
              {finalCta.venueLabel}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic strength={5} className="w-full sm:w-auto">
              <Link
                href={finalCta.primaryCta.href}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-7 text-[15px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:w-auto"
              >
                <span>{finalCta.primaryCta.label}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Link
              href={finalCta.secondaryCta.href}
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-[rgba(243,242,238,0.2)] bg-[#090909] px-7 text-[15px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.34)] hover:bg-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:w-auto"
            >
              {finalCta.secondaryCta.label}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-7 flex flex-col items-center gap-3">
            <a
              href={finalCta.tertiaryLink.href}
              className="text-[13px] font-medium text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
            >
              {finalCta.tertiaryLink.label}
            </a>
            <p className="max-w-[56ch] text-[12px] leading-5 text-[rgba(243,242,238,0.46)]">
              {finalCta.footnote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
