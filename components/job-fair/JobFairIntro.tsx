"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { GDG_ACCENTS } from "@/config/site";
import {
  ClipReveal,
  ensureGsapPlugins,
  prefersReducedMotion,
  Reveal,
} from "@/components/animations";
import { InfoIcon } from "@/components/ui/Icons";

export function JobFairIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { intro, media } = JOB_FAIR_CONFIG;
  const words = intro.scrollStatement.split(" ");

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const statementEl = statementRef.current;
    if (!sectionEl || !statementEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      const wordEls = statementEl.querySelectorAll<HTMLElement>("[data-jf-word]");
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
      aria-labelledby="jf-intro-heading"
      className="jf-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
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
          <div className="space-y-6 lg:col-span-6">
            <h2 id="jf-intro-heading" className="sr-only">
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
                  <span data-jf-word className="inline-block">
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

            <div
              role="note"
              className="flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#111111] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.72)]"
            >
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
              <p>{intro.disclaimer}</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ClipReveal>
              <figure className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-2.5">
                <div className="jf-cavity-dots relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
                  {!imgFailed ? (
                    <Image
                      src={media.introNetworkingPhoto.src}
                      alt={media.introNetworkingPhoto.alt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      onError={() => setImgFailed(true)}
                      className={`object-cover brightness-[0.82] ${media.introNetworkingPhoto.objectPosition ?? "object-center"}`}
                    />
                  ) : null}
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1 text-[12px] text-[rgba(243,242,238,0.58)]">
                  <span>{media.introNetworkingPhoto.caption}</span>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[rgba(243,242,238,0.44)]">
                    FIG 01 · TEMP
                  </span>
                </figcaption>
              </figure>
            </ClipReveal>
          </div>
        </div>

        {/* Six Hairline-Ruled Opportunity Themes */}
        <Reveal
          staggerSelector="[data-opp-item]"
          stagger={0.05}
          className="mt-16 grid gap-x-8 gap-y-10 border-t border-[rgba(243,242,238,0.12)] pt-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {intro.opportunities.map((item) => (
            <div key={item.index} data-opp-item className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: GDG_ACCENTS[item.accent].hex }}
                />
                <span className="tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.5)]">
                  {item.index}
                </span>
              </div>
              <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#F3F2EE]">
                {item.title}
              </h3>
              <p className="text-[14px] leading-6 text-[rgba(243,242,238,0.62)]">
                {item.description}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
