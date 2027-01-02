"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { GDG_ACCENTS, SITE_CONFIG } from "@/config/site";
import {
  ensureGsapPlugins,
  GSAP_EASE,
  GSAP_SHARP_EASE,
  Magnetic,
  prefersReducedMotion,
} from "@/components/animations";
import { ArrowDownIcon } from "@/components/ui/Icons";

/**
 * Distinct conference-style Speakers & Sessions hero.
 * Uses oversized horizontal display typography, acoustic wave SVG choreography,
 * and a wide panel stage photograph — purposefully distinct from the Hackathon hero.
 */
export function SpeakerSessionHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const waveGroupRef = useRef<SVGGElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { identity, hero, media } = SPEAKER_SESSION_CONFIG;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      const lines = sectionEl.querySelectorAll<HTMLElement>("[data-ss-hero-line]");
      if (lines.length > 0) {
        gsap.fromTo(
          lines,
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

      const fades = sectionEl.querySelectorAll<HTMLElement>("[data-ss-hero-fade]");
      if (fades.length > 0) {
        gsap.fromTo(
          fades,
          { opacity: 0.01, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.14,
            ease: GSAP_EASE,
            stagger: 0.05,
            clearProps: "opacity,transform",
          },
        );
      }

      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { clipPath: "inset(6% 0% 0% 0%)", opacity: 0.92 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.88,
            delay: 0.12,
            ease: GSAP_SHARP_EASE,
            clearProps: "clipPath,opacity",
          },
        );

        gsap.to(stageRef.current, {
          y: 20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (waveGroupRef.current) {
        gsap.to(waveGroupRef.current, {
          x: -36,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="speaker-session-hero-heading"
      className="relative w-full overflow-x-clip border-b border-[rgba(243,242,238,0.14)] bg-[#090909] pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* Subtle acoustic wave SVG background signature */}
      <svg
        viewBox="0 0 1440 340"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-[320px] w-full opacity-[0.42]"
        preserveAspectRatio="xMidYMid slice"
      >
        <g ref={waveGroupRef}>
          {[
            { d: "M-80 140 C 160 40, 380 240, 660 140 S 1160 40, 1520 140", color: "rgba(67,132,243,0.28)" },
            { d: "M-80 170 C 190 90, 410 250, 700 170 S 1190 90, 1520 170", color: "rgba(243,242,238,0.11)" },
            { d: "M-80 200 C 210 140, 440 265, 740 200 S 1210 120, 1520 200", color: "rgba(243,242,238,0.07)" },
          ].map((wave, i) => (
            <path
              key={i}
              d={wave.d}
              stroke={wave.color}
              strokeWidth="1.25"
              className="ss-wave-path"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Identity strip */}
        <div
          data-ss-hero-fade
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(243,242,238,0.1)] pb-4 text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]"
        >
          <p className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FABB05]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
            </span>
            <span className="font-medium text-[#F3F2EE]">
              {identity.brandLine}
            </span>
          </p>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.58)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#4384F3]"
            />
            <span>{identity.editionNote.toUpperCase()}</span>
          </p>
        </div>

        {/* Conference Editorial Header Row */}
        <div className="mt-8 grid gap-8 lg:mt-11 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p
              data-ss-hero-fade
              className="font-mono text-[12px] tracking-[0.06em] text-[#4384F3]"
            >
              DAY 01 &amp; DAY 02 · TALKS, LABS &amp; PANELS
            </p>
            <h1
              id="speaker-session-hero-heading"
              className="mt-3 font-medium tracking-[-0.04em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(2.9rem, 6.6vw, 5.25rem)",
                lineHeight: 0.98,
              }}
            >
              {hero.lines.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-[0.04em]">
                  <span
                    data-ss-hero-line
                    className={`inline-block will-change-transform ${
                      idx === 1 ? "text-[rgba(243,242,238,0.54)]" : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="space-y-5 lg:col-span-5 lg:pb-1">
            <p
              data-ss-hero-fade
              className="text-[18px] font-medium leading-7 tracking-[-0.015em] text-[#F3F2EE] md:text-[19px]"
            >
              {hero.lead}
            </p>
            <p
              data-ss-hero-fade
              className="max-w-[52ch] text-[15px] leading-6 text-[rgba(243,242,238,0.65)]"
            >
              {hero.description}
            </p>

            <div
              data-ss-hero-fade
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Magnetic strength={5}>
                <a
                  href={hero.primaryCtaHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-5 text-[14px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)]"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowDownIcon className="h-4 w-4" />
                </a>
              </Magnetic>
              <a
                href={hero.secondaryCtaHref}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.34)] hover:bg-[#111111]"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>
            <p data-ss-hero-fade className="pt-0.5">
              <Link
                href={SITE_CONFIG.routes.speakerSessionRegister}
                className="inline-flex items-center gap-1.5 border-b border-[rgba(243,242,238,0.22)] pb-0.5 text-[13px] font-medium text-[rgba(243,242,238,0.82)] transition-colors duration-[180ms] hover:border-[#4384F3] hover:text-[#4384F3]"
              >
                <span>{hero.registerCtaLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>

        {/* Wide Stage Photograph Frame (distinct horizontal proportion vs Hackathon vertical frame) */}
        <div
          ref={stageRef}
          className="mt-10 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-2.5 sm:p-3 lg:mt-12"
        >
          <div className="ss-cavity-dots relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] sm:aspect-[16/8.2]">
            {!imgFailed ? (
              <Image
                src={media.heroStagePhoto.src}
                alt={media.heroStagePhoto.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1200px) 1140px, 100vw"
                onError={() => setImgFailed(true)}
                className={`object-cover brightness-[0.72] grayscale-[22%] ${
                  media.heroStagePhoto.objectPosition ?? "object-[50%_92%]"
                }`}
              />
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-[11px] text-[rgba(243,242,238,0.45)]">
                STAGE ARCHIVE · TBA
              </div>
            )}

            {/* Flat bottom caption band */}
            <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(243,242,238,0.12)] bg-[#090909]/85 px-4 py-2.5 text-[12px] text-[rgba(243,242,238,0.78)]">
              <span>{media.heroStagePhoto.caption}</span>
              <span className="tabular-nums font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.56)]">
                AUDITORIUM · {identity.dateLabel.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* 4-column Metadata Strip */}
        <dl
          data-ss-hero-fade
          className="mt-8 grid grid-cols-2 border-y border-[rgba(243,242,238,0.14)] lg:grid-cols-4"
        >
          {hero.stats.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1.5 py-5 pr-4 lg:px-5 ${
                idx === 0 ? "lg:pl-0" : "lg:border-l lg:border-[rgba(243,242,238,0.08)]"
              } ${
                idx < 2 ? "border-b border-[rgba(243,242,238,0.08)] lg:border-b-0" : ""
              }`}
            >
              <dt className="flex items-center gap-2 text-[12px] text-[rgba(243,242,238,0.56)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: GDG_ACCENTS[item.accent].hex }}
                />
                <span>{item.label}</span>
              </dt>
              <dd className="tabular-nums text-[15px] font-medium text-[#F3F2EE]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
