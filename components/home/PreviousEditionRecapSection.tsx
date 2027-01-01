"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GALLERY_CONFIG } from "@/config/gallery";
import {
  ClipReveal,
  ensureGsapPlugins,
  prefersReducedMotion,
  Reveal,
  TextReveal,
} from "@/components/animations";
import { PlayIcon } from "@/components/ui/Icons";
import RecapVideoModal from "./RecapVideoModal";

export default function PreviousEditionRecapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const posterWrapRef = useRef<HTMLDivElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const { previousEdition, recapSection, recap } = GALLERY_CONFIG;

  // Subtle cinematic scroll-driven poster scale + parallax drift
  useEffect(() => {
    const wrapEl = posterWrapRef.current;
    if (!wrapEl || prefersReducedMotion()) return;

    const imgEl = wrapEl.querySelector<HTMLElement>("[data-recap-poster]");
    if (!imgEl) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgEl,
        { scale: 1.08, y: -16 },
        {
          scale: 1.01,
          y: 16,
          ease: "none",
          scrollTrigger: {
            trigger: wrapEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
          },
        },
      );
    }, wrapEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="recap"
      ref={sectionRef}
      aria-labelledby="recap-heading"
      className="dg-section-anchor w-full border-t border-[rgba(243,242,238,0.08)] bg-[#090909] py-16 antialiased md:py-24 lg:py-24"
      style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Chapter Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
            <div className="flex items-center gap-3">
              <span className="tabular-nums text-[#F3F2EE]">
                {recapSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{recapSection.chapterLabel}</span>
            </div>
            <span className="tabular-nums text-[12px] text-[rgba(243,242,238,0.52)]">
              {recapSection.sideNote}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <TextReveal
                as="h2"
                text={recapSection.heading}
                className="text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#F3F2EE]"
                duration={0.8}
              />
              <span id="recap-heading" className="sr-only">
                {recapSection.heading}
              </span>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
              <p className="max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)] md:text-[16px]">
                {recapSection.description}
              </p>
            </Reveal>
          </div>
        </header>

        {/* Full-Width Cinematic Video Showcase Frame */}
        <div className="mt-8 md:mt-10">
          <ClipReveal duration={0.95}>
            <div className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-3 sm:p-4">
              <div
                ref={posterWrapRef}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] bg-[#181818] sm:aspect-[16/9] lg:aspect-[21/9]"
              >
                {/* Poster Image with subtle parallax */}
                {!posterFailed && recap.posterUrl ? (
                  <div
                    data-recap-poster
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={recap.posterUrl}
                      alt={recap.posterAlt}
                      fill
                      sizes="(max-width: 1200px) 100vw, 1168px"
                      onError={() => setPosterFailed(true)}
                      className="object-cover brightness-[0.68] transition-[filter] duration-[320ms] group-hover:brightness-[0.8]"
                    />
                  </div>
                ) : (
                  <div className="dg-cavity-dots absolute inset-0 flex items-center justify-center">
                    <span className="tabular-nums text-[clamp(3.5rem,10vw,8rem)] font-medium tracking-[-0.04em] text-[rgba(243,242,238,0.12)]">
                      {previousEdition.shortYear}
                    </span>
                  </div>
                )}

                {/* Subtle dark vignette border (solid dark tint edges via minimal linear scrim for crisp legibility of controls only) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#090909]/28 transition-colors duration-[320ms] group-hover:bg-[#090909]/18"
                />

                {/* Top Corner Editorial Frame Markers */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-3 sm:p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(243,242,238,0.18)] bg-[#090909] px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-[#F3F2EE] sm:gap-2 sm:px-2.5 sm:py-1 sm:text-[11px]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#EA4335]"
                    />
                    <span>{previousEdition.name.toUpperCase()}</span>
                  </span>
                  <span className="rounded-md border border-[rgba(243,242,238,0.14)] bg-[#090909] px-2 py-0.5 font-mono text-[10px] tabular-nums tracking-[0.05em] text-[rgba(243,242,238,0.78)] sm:px-2.5 sm:py-1 sm:text-[11px]">
                    {recap.isVideoPlaceholder
                      ? "VIDEO TBA"
                      : recap.isTemporaryVideo
                        ? `TEMP PREVIEW · ${recap.durationLabel}`
                        : `FILM · ${recap.durationLabel}`}
                  </span>
                </div>

                {/* Centered Custom Animated Play Button */}
                <button
                  ref={playButtonRef}
                  type="button"
                  onClick={() => setModalOpen(true)}
                  aria-label={`${recapSection.playCtaLabel} — ${recap.title}`}
                  className="recap-play-btn absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 pt-4 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#4384F3] sm:gap-4 sm:pt-0"
                >
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(243,242,238,0.36)] bg-[#090909]/85 text-[#F3F2EE] transition-transform duration-[260ms] group-hover:scale-[1.03] sm:h-[88px] sm:w-[88px]">
                    {/* Animated tracing ring arc */}
                    <svg
                      viewBox="0 0 96 96"
                      aria-hidden="true"
                      className="recap-play-ring pointer-events-none absolute -inset-[5px] h-[calc(100%+10px)] w-[calc(100%+10px)]"
                    >
                      <circle
                        cx="48"
                        cy="48"
                        r="45"
                        fill="none"
                        stroke="#F3F2EE"
                        strokeOpacity="0.88"
                        strokeWidth="1.2"
                        strokeDasharray="283"
                        strokeDashoffset="283"
                      />
                    </svg>
                    <PlayIcon className="h-4 w-4 translate-x-[1px] sm:h-6 sm:w-6 sm:translate-x-[1.5px]" />
                  </span>

                  <span className="rounded-md border border-[rgba(243,242,238,0.16)] bg-[#090909] px-3 py-1 text-[12px] font-medium tracking-[0.01em] text-[#F3F2EE] sm:px-3.5 sm:py-1.5 sm:text-[13px]">
                    {recapSection.playCtaLabel}
                  </span>
                </button>

                {/* Bottom Quiet Attribution Strip */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden items-center justify-between gap-4 border-t border-[rgba(243,242,238,0.10)] bg-[#111111] px-5 py-2.5 font-mono text-[10px] tracking-[0.05em] text-[rgba(243,242,238,0.58)] sm:flex">
                  <span>{previousEdition.location.toUpperCase()}</span>
                  <span>
                    {recap.posterAttribution ??
                      (recap.isTemporaryPoster
                        ? `TEMP POSTER · ${recap.posterUrl}`
                        : recap.title)}
                  </span>
                </div>
              </div>

              {/* Metadata Hairline Grid beneath the Video Frame */}
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[rgba(243,242,238,0.08)] px-2 pt-4 pb-1 text-[13px] md:grid-cols-4">
                {recapSection.metadata.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[11px] text-[rgba(243,242,238,0.48)]">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 tabular-nums font-medium text-[#F3F2EE]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </ClipReveal>
        </div>
      </div>

      <RecapVideoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        config={recap}
        triggerRef={playButtonRef}
      />
    </section>
  );
}
