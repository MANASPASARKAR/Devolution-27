"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { GDG_ACCENTS } from "@/config/site";
import {
  ClipReveal,
  ensureGsapPlugins,
  prefersReducedMotion,
  Reveal,
} from "@/components/animations";

export function SpeakerSessionIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const [img1Failed, setImg1Failed] = useState(false);
  const [img2Failed, setImg2Failed] = useState(false);

  const { intro, media } = SPEAKER_SESSION_CONFIG;
  const words = intro.scrollStatement.split(" ");

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const statementEl = statementRef.current;
    if (!sectionEl || !statementEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      const wordEls = statementEl.querySelectorAll<HTMLElement>("[data-ss-word]");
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
      id="intro"
      ref={sectionRef}
      aria-labelledby="ss-intro-heading"
      className="ss-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
          <span className="tabular-nums font-mono text-[#F3F2EE]">
            {intro.chapterIndex}
          </span>
          <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
          <span>{intro.eyebrow}</span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-7 lg:col-span-6">
            <h2 id="ss-intro-heading" className="sr-only">
              {intro.heading}
            </h2>
            <p
              ref={statementRef}
              aria-label={intro.scrollStatement}
              className="font-medium tracking-[-0.03em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(1.7rem, 3.1vw, 2.45rem)",
                lineHeight: 1.2,
                textWrap: "pretty",
              }}
            >
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <span data-ss-word className="inline-block">
                    {word}
                  </span>
                  {idx < words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            <Reveal className="max-w-[60ch] space-y-4 text-[15px] leading-7 text-[rgba(243,242,238,0.66)] md:text-[16px]">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            <ClipReveal>
              <figure className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-2.5">
                <div className="ss-cavity-dots relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
                  {!img1Failed ? (
                    <Image
                      src={media.introAuditoriumPhoto.src}
                      alt={media.introAuditoriumPhoto.alt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      onError={() => setImg1Failed(true)}
                      className={`object-cover brightness-[0.82] ${media.introAuditoriumPhoto.objectPosition ?? "object-center"}`}
                    />
                  ) : null}
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1 text-[12px] text-[rgba(243,242,238,0.58)]">
                  <span>{media.introAuditoriumPhoto.caption}</span>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[rgba(243,242,238,0.44)]">
                    FIG 01
                  </span>
                </figcaption>
              </figure>
            </ClipReveal>

            <ClipReveal delay={0.08}>
              <figure className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-2.5">
                <div className="ss-cavity-dots relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
                  {!img2Failed ? (
                    <Image
                      src={media.introSpeakerBannerPhoto.src}
                      alt={media.introSpeakerBannerPhoto.alt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      onError={() => setImg2Failed(true)}
                      className={`object-cover brightness-[0.82] ${media.introSpeakerBannerPhoto.objectPosition ?? "object-center"}`}
                    />
                  ) : null}
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1 text-[12px] text-[rgba(243,242,238,0.58)]">
                  <span>{media.introSpeakerBannerPhoto.caption}</span>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[rgba(243,242,238,0.44)]">
                    FIG 02
                  </span>
                </figcaption>
              </figure>
            </ClipReveal>
          </div>
        </div>

        {/* Four Editorial Focus Columns */}
        <Reveal
          staggerSelector="[data-theme-col]"
          stagger={0.06}
          className="mt-16 grid gap-8 border-t border-[rgba(243,242,238,0.12)] pt-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {intro.themes.map((theme) => (
            <div key={theme.index} data-theme-col className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: GDG_ACCENTS[theme.accent].hex }}
                />
                <span className="tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.52)]">
                  {theme.index}
                </span>
              </div>
              <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#F3F2EE]">
                {theme.title}
              </h3>
              <p className="text-[14px] leading-6 text-[rgba(243,242,238,0.62)]">
                {theme.description}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
