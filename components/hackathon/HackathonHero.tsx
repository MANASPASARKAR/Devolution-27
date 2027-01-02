"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { hackathonConfig } from "@/config/hackathon";
import {
  ensureGsapPlugins,
  GSAP_EASE,
  GSAP_SHARP_EASE,
  Magnetic,
  prefersReducedMotion,
} from "@/components/animations";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/ui/Icons";

/**
 * Signature Hackathon hero combining masked editorial display typography,
 * a real campus build photograph, and a precision animated SVG blueprint reticle.
 */
export function HackathonHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<SVGGElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { event, media, cta } = hackathonConfig;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // 1. Masked display lines rise sharply on mount
      const heroLines = sectionEl.querySelectorAll<HTMLElement>(
        "[data-hero-line]",
      );
      if (heroLines.length > 0) {
        gsap.fromTo(
          heroLines,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.78,
            ease: GSAP_SHARP_EASE,
            stagger: 0.08,
            clearProps: "transform",
          },
        );
      }

      // 2. Supporting lead & metadata subtle fade-up
      const heroItems = sectionEl.querySelectorAll<HTMLElement>(
        "[data-hero-fade]",
      );
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { opacity: 0.01, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            delay: 0.14,
            ease: GSAP_EASE,
            stagger: 0.05,
            clearProps: "transform,opacity",
          },
        );
      }

      // 3. Signature blueprint SVG path draw
      const drawPaths = sectionEl.querySelectorAll<SVGGeometryElement>(
        "[data-bp-draw]",
      );
      drawPaths.forEach((el, idx) => {
        const len =
          typeof el.getTotalLength === "function" ? el.getTotalLength() : 240;
        gsap.fromTo(
          el,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.05,
            delay: 0.18 + idx * 0.06,
            ease: GSAP_EASE,
          },
        );
      });

      // 4. Photo clip-path reveal
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.9 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.92,
            delay: 0.1,
            ease: GSAP_SHARP_EASE,
            clearProps: "clipPath,opacity",
          },
        );
      }

      // 5. Subtle scroll-driven blueprint rotation & parallax
      if (reticleRef.current) {
        gsap.to(reticleRef.current, {
          rotation: 36,
          transformOrigin: "50% 50%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      }

      if (frameRef.current) {
        gsap.to(frameRef.current, {
          y: 28,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const metaItems = [
    { label: "Event dates", value: event.date, accent: "#4384F3" },
    { label: "Duration", value: event.duration, accent: "#EA4335" },
    { label: "Venue", value: event.venue, accent: "#FABB05" },
    { label: "Team size", value: event.teamSizeSummary, accent: "#236232" },
    { label: "Entry", value: event.registrationFee, accent: "#4384F3" },
  ];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hackathon-hero-heading"
      className="relative w-full overflow-x-clip border-b border-[rgba(243,242,238,0.14)] bg-[#090909] pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* Subtle architectural crosshair background grid */}
      <div
        aria-hidden="true"
        className="hk-blueprint-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Top identity bar */}
        <div
          data-hero-fade
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(243,242,238,0.10)] pb-4 text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]"
        >
          <p className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FABB05]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
            </span>
            <span className="font-medium text-[#F3F2EE]">
              {event.brand} · {event.title}
            </span>
            <span className="hidden text-[rgba(243,242,238,0.38)] sm:inline">
              /
            </span>
            <span className="hidden sm:inline">{event.organizer}</span>
          </p>

          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.58)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#FABB05]"
            />
            <span>PROVISIONAL · {event.edition.toUpperCase()}</span>
          </p>
        </div>

        {/* Asymmetric Split Hero */}
        <div className="mt-8 grid items-center gap-10 lg:mt-11 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7">
            <p
              data-hero-fade
              className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-[rgba(243,242,238,0.62)]"
            >
              <span className="text-[#4384F3]">THEME</span>
              <span aria-hidden="true" className="text-[rgba(243,242,238,0.3)]">
                —
              </span>
              <span className="font-sans text-[13px] font-medium tracking-normal text-[#F3F2EE]">
                {event.themeName}
              </span>
            </p>

            <h1
              id="hackathon-hero-heading"
              className="mt-4 font-medium tracking-[-0.04em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(2.9rem, 6.4vw, 5.15rem)",
                lineHeight: 0.98,
              }}
            >
              {event.heroLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.04em]">
                  <span
                    data-hero-line
                    className={`inline-block will-change-transform ${
                      index === 1 ? "text-[rgba(243,242,238,0.56)]" : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              data-hero-fade
              className="mt-6 max-w-[54ch] text-[18px] font-medium leading-7 tracking-[-0.015em] text-[#F3F2EE] md:text-[20px] md:leading-8"
            >
              {event.subtitle}
            </p>

            <p
              data-hero-fade
              className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)] md:text-[16px] md:leading-7"
            >
              {event.description}
            </p>

            <div
              data-hero-fade
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Magnetic strength={5} className="w-full sm:w-auto">
                <Link
                  href={cta.primaryHref}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-7 text-[15px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] sm:w-auto"
                >
                  <span>Register now</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Magnetic>
              <a
                href="#tracks"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-7 text-[15px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.32)] hover:bg-[#111111] sm:w-auto"
              >
                <span>Explore tracks</span>
                <ArrowDownIcon className="h-4 w-4 text-[rgba(243,242,238,0.62)]" />
              </a>
            </div>
          </div>

          {/* Right Signature Blueprint Photography + Animated SVG Reticle */}
          <div className="lg:col-span-5">
            <div
              ref={frameRef}
              className="relative rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-2.5 sm:p-3"
            >
              {/* Inner #181818 cavity */}
              <div className="hk-cavity-dots relative aspect-[4/4.35] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] sm:aspect-[5/4.4] lg:aspect-[4/4.5]">
                {!imgFailed ? (
                  <Image
                    src={media.heroPhoto.src}
                    alt={media.heroPhoto.alt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    onError={() => setImgFailed(true)}
                    className={`object-cover brightness-[0.68] contrast-[1.04] grayscale-[18%] ${
                      media.heroPhoto.objectPosition ?? "object-center"
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#181818]">
                    <span className="font-mono text-[11px] tracking-[0.08em] text-[rgba(243,242,238,0.45)]">
                      HACKATHON · ARENA
                    </span>
                  </div>
                )}

                {/* Custom Signature SVG Drafting Geometry & Calibration Reticle */}
                <svg
                  viewBox="0 0 400 450"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {/* Corner registration brackets */}
                  <path
                    data-bp-draw
                    d="M22 50 V22 H50"
                    stroke="#F3F2EE"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                  <path
                    data-bp-draw
                    d="M350 22 H378 V50"
                    stroke="#F3F2EE"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                  <path
                    data-bp-draw
                    d="M22 400 V428 H50"
                    stroke="#F3F2EE"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <path
                    data-bp-draw
                    d="M350 428 H378 V400"
                    stroke="#F3F2EE"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />

                  {/* Diagonal blueprint reference axis */}
                  <line
                    data-bp-draw
                    x1="28"
                    y1="28"
                    x2="372"
                    y2="422"
                    stroke="#F3F2EE"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />

                  {/* Rotating calibration reticle */}
                  <g ref={reticleRef}>
                    <circle
                      data-bp-draw
                      cx="200"
                      cy="195"
                      r="96"
                      stroke="#F3F2EE"
                      strokeOpacity="0.34"
                      strokeWidth="1"
                      strokeDasharray="6 6"
                    />
                    <circle
                      data-bp-draw
                      cx="200"
                      cy="195"
                      r="56"
                      stroke="#4384F3"
                      strokeOpacity="0.72"
                      strokeWidth="1.25"
                    />
                    <line
                      x1="200"
                      y1="82"
                      x2="200"
                      y2="118"
                      stroke="#F3F2EE"
                      strokeOpacity="0.62"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="200"
                      y1="272"
                      x2="200"
                      y2="308"
                      stroke="#F3F2EE"
                      strokeOpacity="0.62"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="87"
                      y1="195"
                      x2="123"
                      y2="195"
                      stroke="#F3F2EE"
                      strokeOpacity="0.62"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="277"
                      y1="195"
                      x2="313"
                      y2="195"
                      stroke="#F3F2EE"
                      strokeOpacity="0.62"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Center datum point */}
                  <circle cx="200" cy="195" r="3" fill="#EA4335" />
                </svg>

                {/* Top coordinate readout */}
                <div className="absolute top-4 right-4 left-4 flex items-center justify-between font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.82)]">
                  <span>MIT-WPU · 18.5196°N</span>
                  <span className="rounded-full border border-[rgba(243,242,238,0.22)] bg-[#090909]/80 px-2 py-0.5 text-[10px]">
                    HK-27
                  </span>
                </div>
              </div>

              {/* Clean plate caption below the photo frame — zero overlap on mobile or reticle */}
              <div className="space-y-1 px-2 pt-3 pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.05em] text-[rgba(243,242,238,0.62)]">
                  <span>TEMP PREVIEW MEDIA</span>
                  <span className="tabular-nums">24:00:00</span>
                </div>
                <p className="text-[14px] font-medium leading-5 text-[#F3F2EE]">
                  {media.heroPhoto.caption}
                </p>
                <p className="text-[12px] leading-4 text-[rgba(243,242,238,0.62)]">
                  {event.themeTagline}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline-divided metadata ledger (balanced 2+2+full mobile, 3+2 tablet, 5 desktop) */}
        <dl
          data-hero-fade
          className="mt-12 grid grid-cols-2 border-y border-[rgba(243,242,238,0.14)] sm:grid-cols-6 lg:mt-16 lg:grid-cols-5"
        >
          {metaItems.map((meta, index) => (
            <div
              key={meta.label}
              className={`flex flex-col gap-1.5 py-5 pr-4 lg:col-span-1 lg:px-5 lg:py-6 ${
                index < 3 ? "sm:col-span-2" : "sm:col-span-3"
              } ${index === 4 ? "col-span-2 sm:col-span-3 lg:col-span-1" : ""} ${
                index === 0 ? "lg:pl-0" : ""
              } ${
                index > 0 ? "lg:border-l lg:border-[rgba(243,242,238,0.08)]" : ""
              } ${
                index < 3
                  ? "border-b border-[rgba(243,242,238,0.08)] lg:border-b-0"
                  : index === 3
                    ? "border-b border-[rgba(243,242,238,0.08)] sm:border-b-0"
                    : ""
              }`}
            >
              <dt className="flex items-center gap-2 text-[12px] leading-4 text-[rgba(243,242,238,0.58)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: meta.accent }}
                />
                <span>{meta.label}</span>
              </dt>
              <dd className="tabular-nums text-[15px] font-medium leading-5 text-[#F3F2EE]">
                {meta.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
