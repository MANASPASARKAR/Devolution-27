"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HOME_CONFIG,
  type StreamCardIcon,
  type StreamCardItem,
} from "@/config/home";
import { GDG_ACCENTS, SITE_CONFIG } from "@/config/site";
import {
  ensureGsapPlugins,
  GSAP_SHARP_EASE,
  Magnetic,
  prefersReducedMotion,
} from "@/components/animations";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CalendarIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";
const DESKTOP_BASE_TRAVEL_VH = 18;
const MOBILE_BASE_TRAVEL_VH = 14;

interface CharToken {
  char: string;
  charIndex: number;
  startP: number;
  isDigit: boolean;
}

interface WordGroup {
  chars: CharToken[];
}

const STATEMENT_WORDS: WordGroup[] = (() => {
  const rawWords = HOME_CONFIG.heroStatement.split(" ");
  const totalNonSpaceChars = rawWords.reduce((sum, w) => sum + w.length, 0);

  let runningIndex = 0;
  return rawWords.map((word) => {
    const chars: CharToken[] = word.split("").map((char) => {
      const charIndex = runningIndex;
      runningIndex += 1;
      // Character illumination unfolds cleanly between p = 0.34 and p = 0.90
      const startP = 0.34 + (charIndex / totalNonSpaceChars) * 0.52;
      return {
        char,
        charIndex,
        startP,
        isDigit: /\d/.test(char),
      };
    });
    return { chars };
  });
})();

const CHAR_START_PS: number[] = STATEMENT_WORDS.flatMap((word) =>
  word.chars.map((token) => token.startP),
);

function CardWireframeIcon({ icon }: { icon: StreamCardIcon }) {
  const strokeProps = {
    stroke: "#F3F2EE",
    strokeOpacity: 0.72,
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  switch (icon) {
    case "keynote":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <rect x="8" y="10" width="32" height="20" rx="3" {...strokeProps} />
          <path d="M18 38h12M24 30v8" {...strokeProps} />
          <path d="M16 18l5 4 7-6 4 4" {...strokeProps} />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <circle cx="24" cy="14" r="3.5" {...strokeProps} />
          <circle cx="13" cy="31" r="3.5" {...strokeProps} />
          <circle cx="35" cy="31" r="3.5" {...strokeProps} />
          <path d="M21.8 16.8L15.2 28.2M26.2 16.8L32.8 28.2M16.5 31h15" {...strokeProps} />
        </svg>
      );
    case "speaker":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <rect x="19" y="9" width="10" height="17" rx="5" {...strokeProps} />
          <path d="M13 23a11 11 0 0 0 22 0M24 34v6M18 40h12" {...strokeProps} />
        </svg>
      );
    case "venue":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <path d="M10 38h28M14 38V17l10-6 10 6v21" {...strokeProps} />
          <path d="M20 38v-9h8v9M19 22h2M27 22h2" {...strokeProps} />
        </svg>
      );
    case "hackathon":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <path d="M17 17l-7 7 7 7M31 17l7 7-7 7M26 13l-4 22" {...strokeProps} />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <path
            d="M16 33h17a7 7 0 0 0 1.4-13.86A9.5 9.5 0 0 0 16.3 17 6.5 6.5 0 0 0 16 33Z"
            {...strokeProps}
          />
        </svg>
      );
    case "job-fair":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <rect x="10" y="17" width="28" height="20" rx="3" {...strokeProps} />
          <path d="M18 17v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M10 25h28" {...strokeProps} />
        </svg>
      );
    case "panel":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <rect x="9" y="11" width="20" height="14" rx="3" {...strokeProps} />
          <path d="M19 25v4l5-4h5" {...strokeProps} />
          <rect x="21" y="23" width="18" height="13" rx="3" {...strokeProps} />
        </svg>
      );
    case "open-source":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <circle cx="16" cy="14" r="3" {...strokeProps} />
          <circle cx="16" cy="34" r="3" {...strokeProps} />
          <circle cx="33" cy="21" r="3" {...strokeProps} />
          <path d="M16 17v14M19 15c7 0 14 0 14 3" {...strokeProps} />
        </svg>
      );
    case "workshops":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <rect x="9" y="11" width="30" height="22" rx="3" {...strokeProps} />
          <path d="M9 18h30M16 24l4 3-4 3M23 30h8" {...strokeProps} />
        </svg>
      );
    case "community":
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <circle cx="24" cy="17" r="4" {...strokeProps} />
          <circle cx="13" cy="21" r="3" {...strokeProps} />
          <circle cx="35" cy="21" r="3" {...strokeProps} />
          <path
            d="M15 36c0-4.2 4-7 9-7s9 2.8 9 7M8 36c0-3 2.3-5 5.2-5M34.8 31c2.9 0 5.2 2 5.2 5"
            {...strokeProps}
          />
        </svg>
      );
  }
}

function StreamCard({
  card,
  cardRef,
}: {
  card: StreamCardItem;
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const isLeftAnchor = card.desktop.anchor === "left";
  const accent = GDG_ACCENTS[card.accent];
  const showImage =
    card.type === "image" && Boolean(card.imageUrl) && !imageFailed;

  const cardVars = {
    "--m-left": card.mobile.left,
    "--m-y": `${card.mobile.startY}vh`,
    "--m-rot": `${card.mobile.startRotate}deg`,
    "--m-z": String(card.mobile.z),
    "--md-left": isLeftAnchor ? card.desktop.mdOffset : "auto",
    "--md-right": isLeftAnchor ? "auto" : card.desktop.mdOffset,
    "--lg-left": isLeftAnchor ? card.desktop.lgOffset : "auto",
    "--lg-right": isLeftAnchor ? "auto" : card.desktop.lgOffset,
    "--d-y": `${card.desktop.startY}vh`,
    "--d-rot": `${card.desktop.startRotate}deg`,
    "--d-z": String(card.desktop.z),
  } as CSSProperties;

  return (
    <div
      ref={cardRef}
      className="stream-card absolute top-0 opacity-[0.14] will-change-transform md:opacity-[0.44] lg:opacity-[0.88]"
      style={cardVars}
    >
      <div className="stream-card-shell flex aspect-[4/5] w-full flex-col rounded-xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-2 md:p-2.5">
        {/* Header with subtle GDG accent dot + tabular index (hidden on tiny mobile behind hero copy) */}
        <div className="hidden items-center justify-between gap-1.5 text-[10px] leading-3.5 text-[rgba(243,242,238,0.56)] md:flex md:text-[11px] md:leading-4">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
            />
            <span className="truncate">{card.category}</span>
          </span>
          <span className="shrink-0 tabular-nums">{card.indexLabel}</span>
        </div>

        {/* #181818 Neutral Charcoal Cavity (supports replaceable image or wireframe SVG) */}
        <div
          className={`relative my-0 flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-[rgba(243,242,238,0.08)] md:my-2 ${
            showImage ? "bg-[#181818]" : "dg-cavity-dots"
          }`}
        >
          {showImage && card.imageUrl ? (
            <Image
              src={card.imageUrl}
              alt={card.imageAlt ?? card.title}
              fill
              sizes="(max-width: 767px) 138px, 184px"
              onError={() => setImageFailed(true)}
              className="stream-card-img object-cover brightness-[0.72]"
            />
          ) : (
            <CardWireframeIcon icon={card.icon} />
          )}
        </div>

        {/* Bottom Caption */}
        <div className="hidden truncate text-[11px] font-medium leading-3.5 text-[#F3F2EE] md:block md:text-[11.5px] md:leading-4">
          {card.title}
        </div>
      </div>
    </div>
  );
}

export default function ScrollStreamSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const manifestoLayerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const bracketsRef = useRef<SVGSVGElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // 1. Entrance choreography: masked hero headline + architectural SVG bracket draw
  useEffect(() => {
    const heroEl = heroLayerRef.current;
    const svgEl = bracketsRef.current;
    if (!heroEl || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const playEntrance = () => {
      const ctx = gsap.context(() => {
        const titleWords = heroEl.querySelectorAll<HTMLElement>("[data-hero-word]");
        const metaItems = heroEl.querySelectorAll<HTMLElement>("[data-hero-fade]");

        if (titleWords.length > 0) {
          gsap.fromTo(
            titleWords,
            { yPercent: 108 },
            {
              yPercent: 0,
              duration: 0.82,
              ease: GSAP_SHARP_EASE,
              stagger: 0.08,
              clearProps: "transform",
            },
          );
        }

        if (metaItems.length > 0) {
          gsap.fromTo(
            metaItems,
            { opacity: 0.01, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              delay: 0.14,
              ease: "power3.out",
              stagger: 0.055,
              clearProps: "transform,opacity",
            },
          );
        }

        if (svgEl) {
          const paths = svgEl.querySelectorAll<SVGPathElement>("path[data-draw]");
          paths.forEach((path) => {
            const len = path.getTotalLength();
            gsap.fromTo(
              path,
              { strokeDasharray: len, strokeDashoffset: len },
              {
                strokeDashoffset: 0,
                duration: 1.2,
                delay: 0.1,
                ease: GSAP_SHARP_EASE,
              },
            );
          });
        }
      }, wrapperRef);

      return ctx;
    };

    let ctx: ReturnType<typeof gsap.context> | null = null;
    const onPreloaderExit = () => {
      ctx?.revert();
      ctx = playEntrance();
    };

    // Wait briefly if preloader is actively covering desktop; play immediately otherwise
    const preloaderVisible =
      window.matchMedia("(min-width: 768px)").matches &&
      document.querySelector(".devolution-desktop-preloader") !== null;

    if (preloaderVisible) {
      window.addEventListener("devolution:preloader-exit", onPreloaderExit, {
        once: true,
      });
      // Safety trigger in case event already fired
      const fallback = window.setTimeout(() => {
        if (!ctx) ctx = playEntrance();
      }, 3100);
      return () => {
        window.clearTimeout(fallback);
        window.removeEventListener("devolution:preloader-exit", onPreloaderExit);
        ctx?.revert();
      };
    }

    ctx = playEntrance();
    return () => ctx?.revert();
  }, []);

  // 2. Scroll-linked choreography: hero -> manifesto crossfade + 11-card differential stream
  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyFrame = () => {
      const isDesktop = window.innerWidth >= 768;
      const reduced = motionQuery.matches;

      let p = 0;
      if (!reduced) {
        const rect = wrapperEl.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        p = Math.min(1, Math.max(0, -rect.top / scrollable));
      }

      // Differential parallax speed + tilt + subtle sway on all 11 cards
      for (let i = 0; i < HOME_CONFIG.cards.length; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        if (isDesktop) {
          const cfg = HOME_CONFIG.cards[i].desktop;
          const yVh =
            cfg.startY - (reduced ? 0 : DESKTOP_BASE_TRAVEL_VH * cfg.speed * p);
          const xPx = reduced ? 0 : cfg.swayX * p;
          const deg =
            cfg.startRotate +
            (reduced ? 0 : (cfg.endRotate - cfg.startRotate) * p);
          el.style.transform = `translate3d(${xPx.toFixed(2)}px, ${yVh.toFixed(
            3,
          )}vh, 0) rotate(${deg.toFixed(2)}deg)`;
        } else {
          const cfg = HOME_CONFIG.cards[i].mobile;
          const yVh =
            cfg.startY - (reduced ? 0 : MOBILE_BASE_TRAVEL_VH * cfg.speed * p);
          const xPx = reduced ? 0 : cfg.swayX * 0.6 * p;
          const deg =
            cfg.startRotate +
            (reduced ? 0 : (cfg.endRotate - cfg.startRotate) * 0.6 * p);
          el.style.transform = `translate3d(${xPx.toFixed(2)}px, ${yVh.toFixed(
            3,
          )}vh, 0) rotate(${deg.toFixed(2)}deg)`;
        }
      }

      if (reduced) return;

      // Hero lockup fades gently up as user enters the manifesto phase
      const heroEl = heroLayerRef.current;
      if (heroEl) {
        const fadeT = Math.min(1, Math.max(0, (p - 0.1) / 0.2));
        heroEl.style.opacity = (1 - fadeT).toFixed(4);
        heroEl.style.transform = `translate3d(0, ${(-38 * fadeT).toFixed(2)}px, 0)`;
        heroEl.style.pointerEvents = fadeT > 0.55 ? "none" : "auto";
      }

      // Scroll hint fades quickly on first scroll
      if (scrollHintRef.current) {
        const hintFade = Math.min(1, Math.max(0, p / 0.08));
        scrollHintRef.current.style.opacity = (1 - hintFade).toFixed(4);
      }

      // Manifesto layer enters smoothly into the center corridor
      const manifestoEl = manifestoLayerRef.current;
      if (manifestoEl) {
        const enterT = Math.min(1, Math.max(0, (p - 0.26) / 0.12));
        manifestoEl.style.opacity = enterT.toFixed(4);
        manifestoEl.style.transform = `translate3d(0, ${(22 * (1 - enterT)).toFixed(2)}px, 0)`;
      }

      // Character-by-character illumination (0.22 -> 1.0)
      for (let i = 0; i < CHAR_START_PS.length; i += 1) {
        const charEl = charRefs.current[i];
        if (!charEl) continue;
        const t = Math.min(1, Math.max(0, (p - CHAR_START_PS[i]) / 0.045));
        charEl.style.opacity = (0.22 + t * 0.78).toFixed(4);
      }

      // Bottom horizontal progress datum
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    };

    let rafId = 0;
    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applyFrame();
      });
    };

    applyFrame();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    motionQuery.addEventListener("change", scheduleUpdate);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionQuery.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  const { hero } = HOME_CONFIG;

  return (
    <section
      id="top"
      ref={wrapperRef}
      className="stream-stage-wrapper relative h-[250svh] w-full overflow-x-clip border-b border-[rgba(243,242,238,0.12)] bg-[#090909] antialiased md:h-[290svh]"
      style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
    >
      <div className="stream-stage-sticky sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Optional configurable background hero photograph */}
        {hero.backgroundImageUrl && (
          <div aria-hidden="true" className="absolute inset-0 z-0 opacity-20">
            <Image
              src={hero.backgroundImageUrl}
              alt={hero.backgroundImageAlt ?? ""}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}

        {/* Custom architectural GDG <> SVG bracket ornament */}
        <svg
          ref={bracketsRef}
          aria-hidden="true"
          viewBox="0 0 1200 600"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          className="pointer-events-none absolute inset-0 z-[5] m-auto hidden h-[76vh] w-[min(92vw,1180px)] opacity-[0.11] md:block"
        >
          <path
            data-draw
            d="M270 110 L110 300 L270 490"
            stroke="#F3F2EE"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-draw
            d="M930 110 L1090 300 L930 490"
            stroke="#F3F2EE"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-draw
            d="M295 140 L155 300 L295 460"
            stroke="#4384F3"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <path
            data-draw
            d="M905 140 L1045 300 L905 460"
            stroke="#EA4335"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
        </svg>

        {/* Layer B: 11-Card Clustered Scroll Stream */}
        <div
          aria-hidden="true"
          className="stream-cards-layer pointer-events-none absolute inset-0 z-10 lg:pointer-events-auto"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 7%, black 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 7%, black 88%, transparent 100%)",
          }}
        >
          {HOME_CONFIG.cards.map((card, index) => (
            <StreamCard
              key={card.id}
              card={card}
              cardRef={(el) => {
                cardRefs.current[index] = el;
              }}
            />
          ))}
        </div>

        {/* Layer A1: Immediately Readable Editorial Hero Lockup */}
        <div
          ref={heroLayerRef}
          className="stream-hero-layer pointer-events-auto absolute inset-0 z-20 flex flex-col items-center justify-center px-5 pt-14 text-center md:px-8"
        >
          <div className="mx-auto flex max-w-[780px] flex-col items-center">
            {/* Quiet GDG 4-dot organizer line */}
            <p
              data-hero-fade
              className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.01em] text-[rgba(243,242,238,0.72)] md:text-[14px]"
            >
              <span aria-hidden="true" className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#FABB05]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
              </span>
              <span>{hero.eyebrow}</span>
            </p>

            {/* Primary oversized display H1 (fully readable at scrollY = 0) */}
            <h1
              aria-label={`${hero.titleLine1} ${hero.titleLine2}`}
              className="mt-5 font-medium tracking-[-0.04em] text-[#F3F2EE]"
              style={{
                fontSize: "clamp(2.85rem, 8.2vw, 6.75rem)",
                lineHeight: 0.96,
              }}
            >
              <span className="dg-text-mask">
                <span data-hero-word className="inline-block will-change-transform">
                  {hero.titleLine1}
                </span>
              </span>{" "}
              <span className="dg-text-mask">
                <span
                  data-hero-word
                  className="inline-block tabular-nums text-[rgba(243,242,238,0.52)] will-change-transform"
                >
                  {hero.titleLine2}
                </span>
              </span>
            </h1>

            {/* Concise event introduction */}
            <p
              data-hero-fade
              className="mt-5 max-w-[46ch] text-[16px] leading-6 text-[rgba(243,242,238,0.74)] md:text-[18px] md:leading-7"
            >
              {hero.subtitle}
            </p>

            {/* Date & Venue metadata strip */}
            <div
              data-hero-fade
              className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-[rgba(243,242,238,0.14)] px-4 py-2.5 text-[13px] text-[#F3F2EE] md:text-[14px]"
            >
              <span className="inline-flex items-center gap-2 tabular-nums">
                <CalendarIcon className="h-4 w-4 text-[rgba(243,242,238,0.62)]" />
                <span>{SITE_CONFIG.event.datesLabel}</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3.5 w-[1px] bg-[rgba(243,242,238,0.18)] sm:block"
              />
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-[rgba(243,242,238,0.62)]" />
                <span>{SITE_CONFIG.event.venueShort}</span>
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div
              data-hero-fade
              className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            >
              <Magnetic strength={5} className="w-full sm:w-auto">
                <Link
                  href={hero.primaryCta.href}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-7 text-[15px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:w-auto"
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Magnetic>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-7 text-[15px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.32)] hover:bg-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:w-auto"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                <span>{hero.secondaryCta.label}</span>
                <ArrowDownIcon className="h-4 w-4 text-[rgba(243,242,238,0.62)]" />
              </a>
            </div>

            {/* Subtle coordinate & edition footer line — never collides with floating cards */}
            <p
              data-hero-fade
              className="mt-7 hidden items-center gap-3 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.4)] md:inline-flex"
            >
              <span>{hero.editionTag}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[rgba(243,242,238,0.28)]" />
              <span className="tabular-nums">{hero.coordinates}</span>
            </p>
          </div>
        </div>

        {/* Layer A2: Scroll-Lit Manifesto Statement */}
        <div
          ref={manifestoLayerRef}
          className="stream-manifesto-layer pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center opacity-0 md:px-8"
        >
          <p
            aria-label={HOME_CONFIG.heroStatement}
            className="font-medium tracking-[-0.025em] antialiased"
            style={{
              fontSize: "clamp(1.75rem, 3.2vw, 3.25rem)",
              lineHeight: 1.18,
              maxWidth: "clamp(340px, 52vw, 760px)",
              textWrap: "balance",
            }}
          >
            {STATEMENT_WORDS.map((wordGroup, wordIdx) => (
              <span key={`word-${wordIdx}`}>
                <span className="inline-block whitespace-nowrap">
                  {wordGroup.chars.map((token) => (
                    <span
                      key={`char-${token.charIndex}`}
                      ref={(el) => {
                        charRefs.current[token.charIndex] = el;
                      }}
                      className={`stream-char inline-block ${
                        token.isDigit ? "tabular-nums" : ""
                      }`}
                    >
                      {token.char}
                    </span>
                  ))}
                </span>
                {wordIdx < STATEMENT_WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>

        {/* Animated Scroll Indicator (flat #090909 plate keeps text crisp over stream cards) */}
        <div
          ref={scrollHintRef}
          aria-hidden="true"
          className="hero-scroll-hint pointer-events-none absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-lg border border-[rgba(243,242,238,0.14)] bg-[#090909] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[rgba(243,242,238,0.68)]"
        >
          <span>{hero.scrollHint}</span>
          <div className="relative h-3.5 w-[1px] overflow-hidden bg-[rgba(243,242,238,0.22)]">
            <span className="hero-scroll-tick absolute top-0 left-0 block h-2 w-full bg-[#F3F2EE]" />
          </div>
        </div>

        {/* Bottom 1px Scroll Datum Track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-30 h-[2px] bg-[rgba(243,242,238,0.06)]"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#F3F2EE] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
