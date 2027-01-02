"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { HOME_CONFIG } from "@/config/home";
import { GDG_ACCENTS, SITE_CONFIG } from "@/config/site";
import {
  ensureGsapPlugins,
  prefersReducedMotion,
  Reveal,
} from "@/components/animations";
import { ArrowRightIcon } from "@/components/ui/Icons";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

const BRANCH_NODES = [
  { label: "Learn", color: GDG_ACCENTS.blue.hex, y: 12 },
  { label: "Build", color: GDG_ACCENTS.red.hex, y: 68 },
  { label: "Review", color: GDG_ACCENTS.yellow.hex, y: 124 },
  { label: "Ship", color: GDG_ACCENTS.green.hex, y: 180 },
] as const;

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const railPathRef = useRef<SVGPathElement>(null);

  const words = HOME_CONFIG.about.scrollHighlightStatement.split(" ");

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const statementEl = statementRef.current;
    const pathEl = railPathRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // 1. Scroll-scrubbed word highlighting inside the editorial manifesto
      if (statementEl) {
        const wordEls = statementEl.querySelectorAll<HTMLElement>("[data-about-word]");
        if (wordEls.length > 0) {
          gsap.fromTo(
            wordEls,
            { opacity: 0.24 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: statementEl,
                start: "top 82%",
                end: "bottom 52%",
                scrub: 0.45,
              },
            },
          );
        }
      }

      // 2. Vertical Devolution commit-rail SVG stroke draw
      if (pathEl) {
        const length = pathEl.getTotalLength();
        gsap.fromTo(
          pathEl,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 75%",
              end: "center 45%",
              scrub: 0.5,
            },
          },
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const { about } = HOME_CONFIG;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="dg-section-anchor w-full border-t border-[rgba(243,242,238,0.08)] bg-[#090909] py-20 antialiased md:py-28 lg:py-32"
      style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Rail: Chapter Marker + Animated SVG Branch Line */}
          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-28">
              <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
                <span className="tabular-nums text-[#F3F2EE]">
                  {about.chapterIndex}
                </span>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
                />
                <span>{about.chapterLabel}</span>
              </div>

              {/* Minimal Developer-Inspired Vertical Branch SVG */}
              <div className="hidden items-start gap-5 lg:flex" aria-hidden="true">
                <svg
                  width="24"
                  height="196"
                  viewBox="0 0 24 196"
                  fill="none"
                  className="shrink-0"
                >
                  <path
                    d="M12 12 V180"
                    stroke="rgba(243,242,238,0.12)"
                    strokeWidth="1.2"
                  />
                  <path
                    ref={railPathRef}
                    d="M12 12 V180"
                    stroke="#F3F2EE"
                    strokeWidth="1.4"
                  />
                  {BRANCH_NODES.map((node) => (
                    <g key={node.label}>
                      <circle cx="12" cy={node.y} r="6.5" fill="#090909" />
                      <circle
                        cx="12"
                        cy={node.y}
                        r="4"
                        fill={node.color}
                      />
                    </g>
                  ))}
                </svg>

                <ul className="flex h-[196px] flex-col justify-between py-[2px] text-[13px] font-medium tracking-[0.01em] text-[rgba(243,242,238,0.72)]">
                  {BRANCH_NODES.map((node) => (
                    <li key={node.label}>{node.label}</li>
                  ))}
                </ul>
              </div>

              {/* Compact Event Metadata */}
              <dl className="grid grid-cols-2 gap-4 border-t border-[rgba(243,242,238,0.12)] pt-6 text-[13px] lg:grid-cols-1 lg:gap-3">
                <div>
                  <dt className="text-[rgba(243,242,238,0.52)]">Dates</dt>
                  <dd className="mt-0.5 tabular-nums font-medium text-[#F3F2EE]">
                    {SITE_CONFIG.event.datesLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[rgba(243,242,238,0.52)]">Campus</dt>
                  <dd className="mt-0.5 font-medium text-[#F3F2EE]">
                    {SITE_CONFIG.event.venueShort}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* Right Editorial Storytelling Column */}
          <div className="space-y-14 lg:col-span-8">
            {/* Scroll-scrubbed manifesto highlight */}
            <h2
              ref={statementRef}
              aria-label={about.scrollHighlightStatement}
              className="font-medium tracking-[-0.03em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(1.75rem, 3.3vw, 2.75rem)",
                lineHeight: 1.2,
                textWrap: "pretty",
              }}
            >
              {words.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span data-about-word className="inline-block">
                    {word}
                  </span>
                  {index < words.length - 1 ? " " : ""}
                </span>
              ))}
            </h2>

            {/* Supporting editorial prose */}
            <Reveal className="grid max-w-[65ch] gap-5 text-[16px] leading-7 text-[rgba(243,242,238,0.68)] md:text-[17px]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            {/* Hairline-divided 3-phase flow (no boxed card clutter) */}
            <Reveal
              staggerSelector="[data-about-chapter]"
              stagger={0.07}
              className="grid gap-8 border-t border-[rgba(243,242,238,0.14)] pt-10 md:grid-cols-3 md:gap-7"
            >
              {about.chapters.map((chapter) => {
                const accent = GDG_ACCENTS[chapter.accent];
                return (
                  <div
                    key={chapter.id}
                    data-about-chapter
                    className="flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.56)]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                        />
                        <span>{chapter.label}</span>
                      </span>
                      <span className="tabular-nums">{chapter.index}</span>
                    </div>
                    <h3 className="text-[18px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                      {chapter.title}
                    </h3>
                    <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                      {chapter.description}
                    </p>
                  </div>
                );
              })}
            </Reveal>

            {/* Previous Edition Bridge Panel (#111111 shell + #181818 dot-matrix cavity) */}
            <Reveal>
              <div className="grid gap-6 rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-4 sm:grid-cols-[120px_1fr] sm:items-center sm:p-5 md:gap-7">
                <div className="dg-cavity-dots flex h-24 items-center justify-center rounded-xl border border-[rgba(243,242,238,0.08)] sm:h-28">
                  <span className="tabular-nums text-[22px] font-medium tracking-[-0.03em] text-[rgba(243,242,238,0.72)]">
                    &apos;26
                  </span>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[12px] font-medium tracking-[0.02em] text-[rgba(243,242,238,0.56)]">
                    {about.previousEditionNote.eyebrow}
                  </p>
                  <h3 className="text-[19px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                    {about.previousEditionNote.heading}
                  </h3>
                  <p className="max-w-[56ch] text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                    {about.previousEditionNote.description}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={about.previousEditionNote.ctaHref}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:text-[rgba(243,242,238,0.76)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                      style={{ transitionTimingFunction: MASTER_EASE }}
                    >
                      <span>{about.previousEditionNote.ctaLabel}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
