"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { GDG_ACCENTS } from "@/config/site";
import {
  ensureGsapPlugins,
  GSAP_EASE,
  GSAP_SHARP_EASE,
  Magnetic,
  prefersReducedMotion,
} from "@/components/animations";
import { ArrowDownIcon } from "@/components/ui/Icons";

/**
 * Distinctive Job Fair Hero featuring a signature Talent <-> Industry SVG
 * network lattice paired with real booth-floor photography.
 */
export function JobFairHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const latticeRef = useRef<SVGGElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { identity, hero, media } = JOB_FAIR_CONFIG;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      const lines = sectionEl.querySelectorAll<HTMLElement>("[data-jf-hero-line]");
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

      const fades = sectionEl.querySelectorAll<HTMLElement>("[data-jf-hero-fade]");
      if (fades.length > 0) {
        gsap.fromTo(
          fades,
          { opacity: 0.01, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            delay: 0.14,
            ease: GSAP_EASE,
            stagger: 0.05,
            clearProps: "opacity,transform",
          },
        );
      }

      if (latticeRef.current) {
        gsap.to(latticeRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      }

      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { clipPath: "inset(6% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.85,
            delay: 0.1,
            ease: GSAP_SHARP_EASE,
            clearProps: "clipPath",
          },
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="jf-hero-heading"
      className="relative w-full overflow-x-clip border-b border-[rgba(243,242,238,0.14)] bg-[#090909] pt-6 pb-8 md:pt-8 md:pb-10 lg:pt-8 lg:pb-10"
    >
      <div
        aria-hidden="true"
        className="jf-pavilion-grid pointer-events-none absolute inset-0 opacity-65"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Identity Bar */}
        <div
          data-jf-hero-fade
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(243,242,238,0.1)] pb-4 text-[12px] text-[rgba(243,242,238,0.62)]"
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
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
            <span>{identity.editionTag.toUpperCase()}</span>
          </p>
        </div>

        {/* Inverted Visual-Top Split Grid (distinct from Hackathon & Speakers heroes) */}
        <div className="mt-6 grid items-center gap-8 lg:mt-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Talent <-> Industry Lattice + Photo Pair */}
          <div ref={visualRef} className="order-2 space-y-3 lg:order-1 lg:col-span-6">
            {/* Signature Talent <-> Industry Network Diagram */}
            <div className="jf-cavity-dots overflow-hidden rounded-2xl border border-[rgba(243,242,238,0.16)] p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.54)]">
                <span>TALENT</span>
                <span>PAVILION BRIDGE · DAY 02</span>
                <span>INDUSTRY</span>
              </div>

              <svg
                viewBox="0 0 520 124"
                fill="none"
                aria-hidden="true"
                className="h-[94px] w-full"
              >
                <g ref={latticeRef}>
                  {/* Connecting paths */}
                  {[
                    "M52 24 C170 24, 310 62, 468 24",
                    "M52 62 C180 62, 320 24, 468 62",
                    "M52 100 C175 100, 325 62, 468 100",
                    "M52 24 C180 62, 315 100, 468 100",
                    "M52 100 C180 62, 315 24, 468 24",
                  ].map((d, i) => (
                    <path
                      key={d}
                      d={d}
                      stroke={i === 1 ? "#236232" : i === 0 ? "#4384F3" : "rgba(243,242,238,0.18)"}
                      strokeWidth={i < 2 ? 1.5 : 1}
                      className="jf-network-edge"
                      style={{ animationDelay: `${i * 90}ms` }}
                    />
                  ))}

                  {/* Center hub */}
                  <rect x="228" y="42" width="64" height="40" rx="8" fill="#111111" stroke="rgba(243,242,238,0.34)" strokeWidth="1.2" />
                  <text x="242" y="66" fill="#F3F2EE" fontSize="10" fontFamily="monospace">
                    JF-27
                  </text>

                  {/* Left Talent Nodes */}
                  {[24, 62, 100].map((y, idx) => (
                    <g key={`t-${y}`}>
                      <circle cx="52" cy={y} r="7" fill="#111111" stroke="#F3F2EE" strokeOpacity="0.65" strokeWidth="1.25" />
                      <circle cx="52" cy={y} r="2.5" fill={idx === 1 ? "#4384F3" : "#F3F2EE"} />
                    </g>
                  ))}

                  {/* Right Industry Nodes */}
                  {[24, 62, 100].map((y, idx) => (
                    <g key={`i-${y}`}>
                      <rect x="461" y={y - 7} width="14" height="14" rx="3" fill="#111111" stroke={idx === 1 ? "#236232" : "#F3F2EE"} strokeOpacity={idx === 1 ? 1 : 0.65} strokeWidth="1.25" />
                      <circle cx="468" cy={y} r="2.5" fill={idx === 1 ? "#236232" : "#FABB05"} />
                    </g>
                  ))}
                </g>
              </svg>
            </div>

            {/* Authentic Pavilion Photo */}
            <figure className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-2">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
                {!imgFailed ? (
                  <Image
                    src={media.heroPavilionPhoto.src}
                    alt={media.heroPavilionPhoto.alt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    onError={() => setImgFailed(true)}
                    className={`object-cover brightness-[0.82] ${media.heroPavilionPhoto.objectPosition ?? "object-center"}`}
                  />
                ) : null}
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-2 pt-2 pb-1 text-[11px] text-[rgba(243,242,238,0.58)]">
                <span>{media.heroPavilionPhoto.caption}</span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[rgba(243,242,238,0.44)]">
                  TEMP ARCHIVE
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right Typography & CTAs */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <p
              data-jf-hero-fade
              className="font-mono text-[12px] tracking-[0.06em] text-[#4384F3]"
            >
              DAY 02 · INFORMATIONAL CAREER PAVILION
            </p>

            <h1
              id="jf-hero-heading"
              className="mt-4 font-medium tracking-[-0.04em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(2.9rem, 6.2vw, 5.15rem)",
                lineHeight: 0.98,
              }}
            >
              {hero.lines.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-[0.04em]">
                  <span
                    data-jf-hero-line
                    className={`inline-block will-change-transform ${
                      idx === 1 ? "text-[rgba(243,242,238,0.54)]" : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              data-jf-hero-fade
              className="mt-5 text-[18px] font-medium leading-7 tracking-[-0.015em] text-[#F3F2EE] md:text-[20px]"
            >
              {hero.lead}
            </p>

            <p
              data-jf-hero-fade
              className="mt-3 max-w-[54ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)]"
            >
              {hero.description}
            </p>

            <div
              data-jf-hero-fade
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Magnetic strength={5} className="w-full sm:w-auto">
                <a
                  href={hero.primaryCtaHref}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-7 text-[15px] font-medium text-[#090909] transition-colors hover:bg-[rgba(243,242,238,0.88)] sm:w-auto"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowDownIcon className="h-4 w-4" />
                </a>
              </Magnetic>
              <a
                href={hero.secondaryCtaHref}
                className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-7 text-[15px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)] hover:bg-[#111111] sm:w-auto"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>

            <p
              data-jf-hero-fade
              className="mt-6 border-l-2 border-[#236232] pl-3 text-[12px] leading-5 text-[rgba(243,242,238,0.58)]"
            >
              Informational experience only — no applications, resume uploads,
              or registration forms are hosted on this site.
            </p>
          </div>
        </div>

        {/* 4-column Metadata Strip */}
        <dl
          data-jf-hero-fade
          className="mt-8 grid grid-cols-2 border-y border-[rgba(243,242,238,0.14)] lg:mt-9 lg:grid-cols-4"
        >
          {hero.meta.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 py-4 pr-4 lg:px-5 ${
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
