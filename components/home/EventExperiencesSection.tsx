"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HOME_CONFIG,
  type EventExperienceItem,
} from "@/config/home";
import { GDG_ACCENTS } from "@/config/site";
import {
  ClipReveal,
  ensureGsapPlugins,
  GSAP_EASE,
  Magnetic,
  MASTER_EASE,
  prefersReducedMotion,
  Reveal,
  TextReveal,
} from "@/components/animations";
import {
  ArrowRightIcon,
  CloseIcon,
  InfoIcon,
} from "@/components/ui/Icons";
import {
  EventExperienceArtwork,
  SafeMediaFrame,
  SpeakerPortraitFallback,
} from "./EventExperienceArtwork";

function PanelIndexMeta({
  item,
  trailing,
}: {
  item: EventExperienceItem;
  trailing?: React.ReactNode;
}) {
  const accent = GDG_ACCENTS[item.accent];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
      <span className="inline-flex items-center gap-2.5">
        <span className="tabular-nums font-medium text-[#F3F2EE]">
          [{item.index}]
        </span>
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
        />
        <span>{item.eyebrow}</span>
      </span>
      {trailing}
    </div>
  );
}

function BackgroundBackdrop({ item }: { item: EventExperienceItem }) {
  if (!item.backgroundImageUrl) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-[0.14]"
    >
      <SafeMediaFrame
        src={item.backgroundImageUrl}
        alt={item.backgroundImageAlt ?? ""}
        sizes="(max-width: 1024px) 100vw, 1200px"
        imgClassName="brightness-[0.65]"
      >
        <div className="h-full w-full" />
      </SafeMediaFrame>
    </div>
  );
}

export default function EventExperiencesSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);
  const hackathonStageRef = useRef<HTMLDivElement>(null);
  const jobFairColRef = useRef<HTMLDivElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);

  const [coords, setCoords] = useState<{ x: string; y: string } | null>(null);
  const [pendingNotice, setPendingNotice] = useState<EventExperienceItem | null>(
    null,
  );

  const { experiencesSection } = HOME_CONFIG;
  const [hackathon, speakers, jobFair] = experiencesSection.items;

  // Scroll choreography: header divider line draw, SVG stroke draws, and subtle column parallax
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // 1. Crisp hairline rule scaling in across the header
      if (topRuleRef.current) {
        gsap.fromTo(
          topRuleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: GSAP_EASE,
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: topRuleRef.current,
              start: "top 90%",
              once: true,
            },
          },
        );
      }

      // 2. Scroll-driven SVG stroke draws across all 3 event artworks
      const drawPaths = sectionEl.querySelectorAll<SVGGeometryElement>(
        "[data-draw-path]",
      );
      drawPaths.forEach((path) => {
        const length = path.getTotalLength();
        if (!Number.isFinite(length) || length === 0) return;

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: GSAP_EASE,
          clearProps: "strokeDasharray,strokeDashoffset",
          scrollTrigger: {
            trigger: path.closest("svg") ?? path,
            start: "top 86%",
            once: true,
          },
        });
      });

      // 3. Subtle desktop parallax counterbalance on the Job Fair column
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (jobFairColRef.current) {
          gsap.fromTo(
            jobFairColRef.current,
            { y: 24 },
            {
              y: -14,
              ease: "none",
              scrollTrigger: {
                trigger: jobFairColRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        }
      });
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  // Desktop-only cursor-responsive parallax depth inside the Hackathon blueprint stage
  useEffect(() => {
    const stageEl = hackathonStageRef.current;
    if (!stageEl || prefersReducedMotion()) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!canHover) return;

    const { gsap } = ensureGsapPlugins();
    const outerLayer = stageEl.querySelector<SVGGElement>(
      '[data-parallax-layer="outer"]',
    );
    const midLayer = stageEl.querySelector<SVGGElement>(
      '[data-parallax-layer="mid"]',
    );
    const innerLayer = stageEl.querySelector<SVGGElement>(
      '[data-parallax-layer="inner"]',
    );

    const setters = [
      outerLayer
        ? {
            x: gsap.quickTo(outerLayer, "x", { duration: 0.45, ease: GSAP_EASE }),
            y: gsap.quickTo(outerLayer, "y", { duration: 0.45, ease: GSAP_EASE }),
            strength: 6,
          }
        : null,
      midLayer
        ? {
            x: gsap.quickTo(midLayer, "x", { duration: 0.36, ease: GSAP_EASE }),
            y: gsap.quickTo(midLayer, "y", { duration: 0.36, ease: GSAP_EASE }),
            strength: 11,
          }
        : null,
      innerLayer
        ? {
            x: gsap.quickTo(innerLayer, "x", { duration: 0.28, ease: GSAP_EASE }),
            y: gsap.quickTo(innerLayer, "y", { duration: 0.28, ease: GSAP_EASE }),
            strength: 16,
          }
        : null,
    ].filter((s): s is NonNullable<typeof s> => s !== null);

    let rafId: number | null = null;
    let nextCoord: { x: string; y: string } | null = null;

    const handleMove = (event: MouseEvent) => {
      const rect = stageEl.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      const offsetX = nx - 0.5;
      const offsetY = ny - 0.5;

      setters.forEach((setter) => {
        setter.x(offsetX * setter.strength * 2);
        setter.y(offsetY * setter.strength * 2);
      });

      nextCoord = {
        x: String(Math.round(Math.max(0, Math.min(1, nx)) * 640)).padStart(3, "0"),
        y: String(Math.round(Math.max(0, Math.min(1, ny)) * 380)).padStart(3, "0"),
      };
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          setCoords(nextCoord);
          rafId = null;
        });
      }
    };

    const handleLeave = () => {
      setters.forEach((setter) => {
        setter.x(0);
        setter.y(0);
      });
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      setCoords(null);
    };

    stageEl.addEventListener("mousemove", handleMove);
    stageEl.addEventListener("mouseleave", handleLeave);

    return () => {
      stageEl.removeEventListener("mousemove", handleMove);
      stageEl.removeEventListener("mouseleave", handleLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      setters.forEach((_, idx) => {
        const layer = [outerLayer, midLayer, innerLayer][idx];
        if (layer) gsap.set(layer, { clearProps: "transform" });
      });
    };
  }, []);

  // Scroll subtle notice into view if triggered on a short viewport
  useEffect(() => {
    if (!pendingNotice || !noticeRef.current) return;
    const rect = noticeRef.current.getBoundingClientRect();
    if (rect.bottom > window.innerHeight - 24 || rect.top < 72) {
      noticeRef.current.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "nearest",
      });
    }
  }, [pendingNotice]);

  if (!hackathon || !speakers || !jobFair) return null;

  return (
    <section
      id="experiences"
      ref={sectionRef}
      aria-labelledby="experiences-heading"
      className="dg-section-anchor w-full border-t border-[rgba(243,242,238,0.08)] bg-[#090909] py-16 antialiased md:py-24 lg:py-24"
      style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Choreographed Editorial Section Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
            <div className="flex items-center gap-3">
              <span className="tabular-nums text-[#F3F2EE]">
                {experiencesSection.chapterIndex}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
              />
              <span>{experiencesSection.chapterLabel}</span>
            </div>
            <span className="tabular-nums text-[12px] text-[rgba(243,242,238,0.52)]">
              {experiencesSection.sideNote}
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <TextReveal
                as="h2"
                text={experiencesSection.heading}
                className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#F3F2EE]"
                duration={0.78}
              />
              <span id="experiences-heading" className="sr-only">
                {experiencesSection.heading}
              </span>
            </div>
            <Reveal delay={0.1} className="lg:col-span-4 lg:pb-1">
              <p className="max-w-[40ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
                {experiencesSection.description}
              </p>
            </Reveal>
          </div>

          <div
            ref={topRuleRef}
            aria-hidden="true"
            className="exp-rule h-[1px] w-full bg-[rgba(243,242,238,0.14)]"
          />
        </header>

        {/* Asymmetric Editorial Event Composition */}
        <div className="mt-10 space-y-6 md:mt-12 md:space-y-8">
          {/* 01 — HACKATHON: Full-Width Flagship Horizontal Split */}
          <article
            aria-labelledby={`event-title-${hackathon.id}`}
            onClick={(event) => {
              const target = event.target as HTMLElement;
              if (target.closest("a, button")) return;
              if (window.getSelection()?.toString()) return;
              router.push(hackathon.href);
            }}
            className="exp-panel group relative cursor-pointer overflow-hidden rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-4 sm:p-5 lg:p-6"
          >
            <BackgroundBackdrop item={hackathon} />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
              {/* Left Editorial Narrative & Metadata */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:py-2 lg:pl-2">
                <div className="space-y-6">
                  <PanelIndexMeta
                    item={hackathon}
                    trailing={
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[rgba(243,242,238,0.72)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#EA4335]"
                        />
                        Live page
                      </span>
                    }
                  />

                  <div className="space-y-3.5">
                    <h3
                      id={`event-title-${hackathon.id}`}
                      className="font-medium tracking-[-0.03em] text-[#F3F2EE]"
                      style={{
                        fontSize: "clamp(2rem, 3.6vw, 3rem)",
                        lineHeight: 1.06,
                      }}
                    >
                      {hackathon.title}
                    </h3>
                    <p className="max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.68)] md:text-[16px]">
                      {hackathon.description}
                    </p>
                  </div>

                  {/* Clean hairline metadata rows (no boxed badge clutter) */}
                  <dl className="divide-y divide-[rgba(243,242,238,0.08)] border-t border-b border-[rgba(243,242,238,0.10)] text-[13px]">
                    {hackathon.metadata.map((meta) => (
                      <div
                        key={meta.label}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="text-[rgba(243,242,238,0.52)]">
                          {meta.label}
                        </dt>
                        <dd className="tabular-nums text-right font-medium text-[#F3F2EE]">
                          {meta.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Primary CTA with subtle desktop magnetic pull (panel click also routes to /hackathon) */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <Magnetic strength={4}>
                    <Link
                      href={hackathon.href}
                      className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#F3F2EE] px-6 text-[15px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                      style={{ transitionTimingFunction: MASTER_EASE }}
                    >
                      <span>{hackathon.ctaLabel}</span>
                      <ArrowRightIcon className="exp-cta-arrow h-4 w-4" />
                    </Link>
                  </Magnetic>
                  <span className="font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.42)]">
                    {hackathon.href}
                  </span>
                </div>
              </div>

              {/* Right Developer-Oriented Artwork / Configurable Photo Stage */}
              <ClipReveal
                duration={0.9}
                className="lg:col-span-7"
              >
                <div
                  ref={hackathonStageRef}
                  className="dg-cavity-dots relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] sm:min-h-[300px] lg:min-h-[348px]"
                >
                  <div className="relative min-h-0 flex-1">
                    <SafeMediaFrame
                      src={hackathon.imageUrl}
                      alt={hackathon.imageAlt ?? hackathon.title}
                      sizes="(max-width: 1024px) 100vw, 680px"
                    >
                      <EventExperienceArtwork
                        variant={hackathon.artworkVariant}
                        accent={hackathon.accent}
                      />
                    </SafeMediaFrame>
                  </div>

                  {/* Subtle architectural caption bar */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[rgba(243,242,238,0.08)] bg-[#141414] px-4 py-2.5 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                    <span className="whitespace-nowrap">{hackathon.stageCaptionLeft}</span>
                    <span data-hackathon-coords className="whitespace-nowrap tabular-nums">
                      {coords ? `XY ${coords.x}:${coords.y}` : hackathon.stageCaptionRight}
                    </span>
                  </div>
                </div>
              </ClipReveal>
            </div>
          </article>

          {/* Lower Asymmetric 7 : 5 Split — Contrasting Internal Hierarchies */}
          <div className="grid gap-6 md:gap-8 lg:grid-cols-12 lg:items-start">
            {/* 02 — SPEAKERS & SESSIONS (7 cols · Visual Stage Top + Portrait Rail) */}
            <article
              aria-labelledby={`event-title-${speakers.id}`}
              className="exp-panel group relative overflow-hidden rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-4 sm:p-5 lg:col-span-7 lg:p-6"
            >
              <BackgroundBackdrop item={speakers} />

              <div className="relative space-y-6">
                <PanelIndexMeta
                  item={speakers}
                  trailing={
                    speakers.status === "ready" ? (
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[rgba(243,242,238,0.72)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: GDG_ACCENTS[speakers.accent].hex,
                          }}
                        />
                        Live page
                      </span>
                    ) : (
                      <span className="text-[12px] text-[rgba(243,242,238,0.52)]">
                        Upcoming page
                      </span>
                    )
                  }
                />

                {/* Top Editorial Photo / Acoustic Artwork Frame */}
                <ClipReveal duration={0.9}>
                  <div className="dg-cavity-dots relative overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
                    <div className="aspect-[16/9] w-full">
                      <SafeMediaFrame
                        src={speakers.imageUrl}
                        alt={speakers.imageAlt ?? speakers.title}
                        sizes="(max-width: 1024px) 100vw, 660px"
                      >
                        <EventExperienceArtwork
                          variant={speakers.artworkVariant}
                          accent={speakers.accent}
                        />
                      </SafeMediaFrame>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-[rgba(243,242,238,0.08)] bg-[#141414] px-4 py-2 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                      <span>{speakers.stageCaptionLeft}</span>
                      <span>{speakers.stageCaptionRight}</span>
                    </div>
                  </div>
                </ClipReveal>

                {/* Magazine-style copy + Speaker Portrait Preview Rail */}
                <div className="grid gap-6 pt-1 sm:grid-cols-[1fr_auto] sm:items-end">
                  <div className="space-y-3">
                    <h3
                      id={`event-title-${speakers.id}`}
                      className="font-medium tracking-[-0.025em] text-[#F3F2EE]"
                      style={{
                        fontSize: "clamp(1.65rem, 2.6vw, 2.25rem)",
                        lineHeight: 1.12,
                      }}
                    >
                      {speakers.title}
                    </h3>
                    <p className="max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)]">
                      {speakers.description}
                    </p>
                  </div>

                  {/* Configurable 4:5 Speaker Portrait Slots (honest fallback frames) */}
                  {speakers.speakerPortraits && speakers.speakerPortraits.length > 0 && (
                    <div
                      aria-label="Speaker portrait preview slots"
                      className="flex items-center gap-2.5"
                    >
                      {speakers.speakerPortraits.slice(0, 3).map((slot, idx) => (
                        <div
                          key={slot.id}
                          className="h-20 w-16 overflow-hidden rounded-lg border border-[rgba(243,242,238,0.12)] bg-[#181818]"
                          title={slot.isPlaceholder ? `${slot.name} (${slot.role ?? "TBA"})` : slot.name}
                        >
                          <SafeMediaFrame
                            src={slot.imageUrl}
                            alt={slot.imageAlt ?? slot.name}
                            sizes="64px"
                          >
                            <SpeakerPortraitFallback
                              label={`0${idx + 1}`}
                            />
                          </SafeMediaFrame>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Metadata & Action Row */}
                <div className="flex flex-col gap-5 border-t border-[rgba(243,242,238,0.10)] pt-5 sm:flex-row sm:items-end sm:justify-between">
                  <dl className="flex flex-wrap gap-x-8 gap-y-2 text-[13px]">
                    {speakers.metadata.map((meta) => (
                      <div key={meta.label}>
                        <dt className="text-[11px] text-[rgba(243,242,238,0.48)]">
                          {meta.label}
                        </dt>
                        <dd className="mt-0.5 tabular-nums font-medium text-[#F3F2EE]">
                          {meta.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {speakers.status === "ready" ? (
                    <Link
                      href={speakers.href}
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.20)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] after:absolute after:inset-0 hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                      style={{ transitionTimingFunction: MASTER_EASE }}
                    >
                      <span>{speakers.ctaLabel}</span>
                      <ArrowRightIcon className="exp-cta-arrow h-4 w-4" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      data-destination={speakers.href}
                      onClick={() => setPendingNotice(speakers)}
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.20)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] after:absolute after:inset-0 hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                      style={{ transitionTimingFunction: MASTER_EASE }}
                    >
                      <span>{speakers.ctaLabel}</span>
                      <ArrowRightIcon className="exp-cta-arrow h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </article>

            {/* 03 — JOB FAIR (5 cols · Inverted Copy Top + Partner Matrix Bottom + Staggered Vertical Rhythm) */}
            <div ref={jobFairColRef} className="lg:col-span-5 lg:mt-10">
              <article
                aria-labelledby={`event-title-${jobFair.id}`}
                className="exp-panel group relative overflow-hidden rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-4 sm:p-5 lg:p-6"
              >
                <BackgroundBackdrop item={jobFair} />

                <div className="relative flex flex-col gap-6">
                  <PanelIndexMeta
                    item={jobFair}
                    trailing={
                      jobFair.status === "ready" ? (
                        <span className="inline-flex items-center gap-1.5 text-[12px] text-[rgba(243,242,238,0.72)]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full"
                            style={{
                              backgroundColor: GDG_ACCENTS[jobFair.accent].hex,
                            }}
                          />
                          Live page
                        </span>
                      ) : (
                        <span className="text-[12px] text-[rgba(243,242,238,0.52)]">
                          Upcoming page
                        </span>
                      )
                    }
                  />

                  {/* Top Typography (inverts Panel 02's visual-first composition) */}
                  <div className="space-y-3">
                    <h3
                      id={`event-title-${jobFair.id}`}
                      className="font-medium tracking-[-0.025em] text-[#F3F2EE]"
                      style={{
                        fontSize: "clamp(1.65rem, 2.6vw, 2.25rem)",
                        lineHeight: 1.12,
                      }}
                    >
                      {jobFair.title}
                    </h3>
                    <p className="text-[15px] leading-6 text-[rgba(243,242,238,0.66)]">
                      {jobFair.description}
                    </p>
                  </div>

                  {/* Stacked Hairline Metadata */}
                  <dl className="divide-y divide-[rgba(243,242,238,0.08)] border-t border-b border-[rgba(243,242,238,0.10)] text-[13px]">
                    {jobFair.metadata.map((meta) => (
                      <div
                        key={meta.label}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="text-[rgba(243,242,238,0.52)]">
                          {meta.label}
                        </dt>
                        <dd className="tabular-nums text-right font-medium text-[#F3F2EE]">
                          {meta.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Bottom Cavity: Configurable Company Logo Grid + Networking Schematic */}
                  <ClipReveal duration={0.9} delay={0.08}>
                    <div className="overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] bg-[#181818]">
                      {/* Optional event photo or crisp networking schematic */}
                      <div className="aspect-[11/4] w-full border-b border-[rgba(243,242,238,0.08)] bg-[#151515] px-3 py-2">
                        <SafeMediaFrame
                          src={jobFair.imageUrl}
                          alt={jobFair.imageAlt ?? jobFair.title}
                          sizes="(max-width: 1024px) 100vw, 440px"
                        >
                          <EventExperienceArtwork
                            variant={jobFair.artworkVariant}
                            accent={jobFair.accent}
                          />
                        </SafeMediaFrame>
                      </div>

                      {/* Configurable 3x2 Company Partner Lattice */}
                      {jobFair.companyLogos && jobFair.companyLogos.length > 0 && (
                        <div
                          aria-label="Participating company logo slots"
                          className="grid grid-cols-3 border-b border-[rgba(243,242,238,0.08)]"
                        >
                          {jobFair.companyLogos.slice(0, 6).map((company, idx) => (
                            <div
                              key={company.id}
                              className={`flex h-14 items-center justify-center px-2.5 text-center border-[rgba(243,242,238,0.08)] ${
                                (idx + 1) % 3 !== 0 ? "border-r" : ""
                              } ${idx < 3 ? "border-b" : ""}`}
                            >
                              {company.logoUrl ? (
                                <SafeMediaFrame
                                  src={company.logoUrl}
                                  alt={company.logoAlt ?? company.name}
                                  sizes="120px"
                                  imgClassName="object-contain p-2 brightness-95"
                                >
                                  <span className="font-mono text-[10px] tracking-[0.04em] text-[rgba(243,242,238,0.42)]">
                                    TBA
                                  </span>
                                </SafeMediaFrame>
                              ) : (
                                <span className="font-mono text-[10px] tracking-[0.04em] text-[rgba(243,242,238,0.38)]">
                                  PARTNER TBA
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-4 bg-[#141414] px-4 py-2 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                        <span>{jobFair.stageCaptionLeft}</span>
                        <span>{jobFair.stageCaptionRight}</span>
                      </div>
                    </div>
                  </ClipReveal>

                  {/* Action Row */}
                  <div className="flex items-center justify-between gap-4 pt-1">
                    {jobFair.status === "ready" ? (
                      <Link
                        href={jobFair.href}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.20)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] after:absolute after:inset-0 hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                        style={{ transitionTimingFunction: MASTER_EASE }}
                      >
                        <span>{jobFair.ctaLabel}</span>
                        <ArrowRightIcon className="exp-cta-arrow h-4 w-4" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        data-destination={jobFair.href}
                        onClick={() => setPendingNotice(jobFair)}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.20)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] after:absolute after:inset-0 hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                        style={{ transitionTimingFunction: MASTER_EASE }}
                      >
                        <span>{jobFair.ctaLabel}</span>
                        <ArrowRightIcon className="exp-cta-arrow h-4 w-4" />
                      </button>
                    )}
                    <span className="font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.42)]">
                      {jobFair.href}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        {/* Accessible Temporary Preview Notice for Unbuilt Event Routes */}
        {pendingNotice && (
          <div
            ref={noticeRef}
            role="status"
            aria-live="polite"
            className="mt-8 flex flex-col gap-3 rounded-xl border border-[rgba(243,242,238,0.22)] bg-[#111111] px-5 py-4 text-[14px] leading-5 text-[#F3F2EE] sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <InfoIcon
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: GDG_ACCENTS[pendingNotice.accent].hex }}
              />
              <div className="space-y-1">
                <p className="font-medium text-[#F3F2EE]">
                  {pendingNotice.title}{" "}
                  <span className="font-mono text-[12px] font-normal text-[rgba(243,242,238,0.56)]">
                    ({pendingNotice.href})
                  </span>
                </p>
                <p className="max-w-[68ch] text-[13px] leading-5 text-[rgba(243,242,238,0.68)]">
                  {pendingNotice.comingSoonMessage ??
                    `${pendingNotice.title} is scheduled for an upcoming phase.`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPendingNotice(null)}
              aria-label={`Dismiss ${pendingNotice.title} notice`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.14)] text-[rgba(243,242,238,0.64)] transition-colors hover:border-[rgba(243,242,238,0.28)] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
