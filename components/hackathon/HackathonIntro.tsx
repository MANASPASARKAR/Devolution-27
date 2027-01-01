"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import {
  ClipReveal,
  ensureGsapPlugins,
  Parallax,
  prefersReducedMotion,
  Reveal,
} from "@/components/animations";
import { CheckIcon } from "@/components/ui/Icons";

export function HackathonIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);

  const { about, media } = hackathonConfig;
  const words = about.scrollStatement.split(" ");

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const statementEl = statementRef.current;
    if (!sectionEl || !statementEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const wordEls = statementEl.querySelectorAll<HTMLElement>(
        "[data-intro-word]",
      );
      if (wordEls.length === 0) return;

      gsap.fromTo(
        wordEls,
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: statementEl,
            start: "top 84%",
            end: "bottom 56%",
            scrub: 0.45,
          },
        },
      );
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef}
      aria-labelledby="hackathon-intro-heading"
      className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Chapter heading row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
          <div className="flex items-center gap-3">
            <span className="tabular-nums font-mono text-[#F3F2EE]">
              {about.chapterIndex}
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
            />
            <span>{about.eyebrow}</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.5)]">
            {hackathonConfig.event.themeName.toUpperCase()}
          </span>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left copy column */}
          <div className="space-y-8 lg:col-span-6">
            <h2
              id="hackathon-intro-heading"
              className="sr-only"
            >
              {about.heading}
            </h2>

            <p
              ref={statementRef}
              aria-label={about.scrollStatement}
              className="font-medium tracking-[-0.03em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)",
                lineHeight: 1.18,
                textWrap: "pretty",
              }}
            >
              {words.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span data-intro-word className="inline-block">
                    {word}
                  </span>
                  {index < words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            <Reveal className="max-w-[60ch] space-y-4 text-[16px] leading-7 text-[rgba(243,242,238,0.66)]">
              <p className="font-medium text-[#F3F2EE]">{about.lead}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            {/* Expected deliverables checklist */}
            <Reveal className="border-t border-[rgba(243,242,238,0.12)] pt-6">
              <h3 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.54)]">
                EXPECTED DELIVERABLES AT FREEZE
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {about.expectedDeliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] leading-5 text-[rgba(243,242,238,0.78)]"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4384F3]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right asymmetric dual photograph composition */}
          <div className="space-y-5 lg:col-span-6">
            <ClipReveal>
              <figure className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-2.5">
                <div className="hk-cavity-dots relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
                  {!primaryFailed ? (
                    <Image
                      src={media.introPrimaryPhoto.src}
                      alt={media.introPrimaryPhoto.alt}
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      onError={() => setPrimaryFailed(true)}
                      className={`object-cover brightness-[0.84] ${
                        media.introPrimaryPhoto.objectPosition ?? "object-center"
                      }`}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-mono text-[11px] text-[rgba(243,242,238,0.45)]">
                      PHOTO · TBA
                    </div>
                  )}
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-2 pt-3 pb-1 text-[12px] leading-4 text-[rgba(243,242,238,0.62)]">
                  <span>{media.introPrimaryPhoto.caption}</span>
                  <span className="shrink-0 font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                    FIG 01 · TEMP
                  </span>
                </figcaption>
              </figure>
            </ClipReveal>

            <Parallax offset={14} className="sm:ml-14 lg:ml-16">
              <ClipReveal delay={0.08}>
                <figure className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-2.5">
                  <div className="hk-cavity-dots relative aspect-[16/9.5] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
                    {!secondaryFailed ? (
                      <Image
                        src={media.introSecondaryPhoto.src}
                        alt={media.introSecondaryPhoto.alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        onError={() => setSecondaryFailed(true)}
                        className={`object-cover brightness-[0.82] ${
                          media.introSecondaryPhoto.objectPosition ??
                          "object-center"
                        }`}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center font-mono text-[11px] text-[rgba(243,242,238,0.45)]">
                        COHORT · TBA
                      </div>
                    )}
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 px-2 pt-3 pb-1 text-[12px] leading-4 text-[rgba(243,242,238,0.62)]">
                    <span>{media.introSecondaryPhoto.caption}</span>
                    <span className="shrink-0 font-mono text-[10px] text-[rgba(243,242,238,0.46)]">
                      FIG 02 · TEMP
                    </span>
                  </figcaption>
                </figure>
              </ClipReveal>
            </Parallax>
          </div>
        </div>

        {/* Three hairline-divided engineering pillars */}
        <Reveal
          staggerSelector="[data-pillar]"
          stagger={0.06}
          className="mt-16 grid gap-8 border-t border-[rgba(243,242,238,0.12)] pt-10 md:grid-cols-3 md:gap-10"
        >
          {about.pillars.map((pillar) => {
            const accent = accentStyles[pillar.accent];
            return (
              <div key={pillar.number} data-pillar className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                  />
                  <span className="tabular-nums font-mono text-[12px] leading-4 tracking-[0.04em] text-[rgba(243,242,238,0.58)]">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="text-[19px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                  {pillar.title}
                </h3>
                <p className="text-[14px] leading-6 text-[rgba(243,242,238,0.62)]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
