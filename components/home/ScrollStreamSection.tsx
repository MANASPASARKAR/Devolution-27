"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import {
  HOME_CONFIG,
  type StreamCardIcon,
  type StreamCardItem,
} from "@/config/home";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";
const DESKTOP_BASE_TRAVEL_VH = 16;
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
      const startP = 0.04 + (charIndex / totalNonSpaceChars) * 0.8;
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
  word.chars.map((token) => token.startP)
);

function CardWireframeIcon({ icon }: { icon: StreamCardIcon }) {
  const strokeProps = {
    stroke: "#F3F2EE",
    strokeOpacity: 0.72,
    strokeWidth: 1.4,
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
          <path
            d="M21.8 16.8L15.2 28.2M26.2 16.8L32.8 28.2M16.5 31h15"
            {...strokeProps}
          />
        </svg>
      );
    case "speaker":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
          <rect x="19" y="9" width="10" height="17" rx="5" {...strokeProps} />
          <path
            d="M13 23a11 11 0 0 0 22 0M24 34v6M18 40h12"
            {...strokeProps}
          />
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
          <path
            d="M17 17l-7 7 7 7M31 17l7 7-7 7M26 13l-4 22"
            {...strokeProps}
          />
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
          <path
            d="M18 17v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M10 25h28"
            {...strokeProps}
          />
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
  const isLeftAnchor = card.desktop.anchor === "left";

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
      className="stream-card absolute top-0 opacity-[0.52] will-change-transform md:opacity-100"
      style={cardVars}
    >
      <div
        className="stream-card-shell flex aspect-[4/5] w-full flex-col rounded-[4px] bg-[#111111] p-2 md:p-2.5"
        style={{
          border: "1.5px dotted rgba(243, 242, 238, 0.24)",
        }}
      >
        {/* Top Meta Row: plain muted monochrome (no colored dots) */}
        <div className="flex items-center justify-between gap-1.5 text-[10px] leading-3.5 text-[rgba(243,242,238,0.52)] md:text-[11px] md:leading-4">
          <span className="truncate">{card.category}</span>
          <span className="shrink-0 tabular-nums">{card.indexLabel}</span>
        </div>

        {/* Inner Cavity (#181818 Neutral Charcoal + Faint Dotted Grid) */}
        <div
          className="relative my-1.5 flex flex-1 items-center justify-center overflow-hidden rounded-[3px] border border-[rgba(243,242,238,0.08)] bg-[#181818] md:my-2"
          style={
            card.type === "graphic"
              ? {
                  backgroundImage:
                    "radial-gradient(rgba(243, 242, 238, 0.09) 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                }
              : undefined
          }
        >
          {card.type === "image" && card.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={card.imageUrl}
              alt={card.title}
              className="stream-card-img h-full w-full object-cover brightness-[0.72]"
            />
          ) : (
            <CardWireframeIcon icon={card.icon} />
          )}
        </div>

        {/* Bottom Caption */}
        <div className="truncate text-[11px] font-medium leading-3.5 text-[#F3F2EE] md:text-[11.5px] md:leading-4">
          {card.title}
        </div>
      </div>
    </div>
  );
}

export default function ScrollStreamSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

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

      // 1. Differential parallax speed + scroll-linked dynamic tilt + subtle sway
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
            3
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
            3
          )}vh, 0) rotate(${deg.toFixed(2)}deg)`;
        }
      }

      // 2. Direct DOM opacity update for every non-space character (index 0 -> p = 0.89)
      for (let i = 0; i < CHAR_START_PS.length; i += 1) {
        const charEl = charRefs.current[i];
        if (!charEl) continue;
        if (reduced) {
          charEl.style.opacity = "1";
        } else {
          const t = Math.min(1, Math.max(0, (p - CHAR_START_PS[i]) / 0.05));
          charEl.style.opacity = (0.28 + t * 0.72).toFixed(4);
        }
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

  return (
    <section
      id="top"
      ref={wrapperRef}
      className="relative h-[260svh] w-full overflow-x-clip bg-[#090909] antialiased md:h-[300svh]"
      style={
        {
          "--bg-cavity": "#181818",
          fontFamily: '"Google Sans", system-ui, sans-serif',
        } as CSSProperties
      }
    >
      {/* Sticky Stage: overflow-hidden clips cleanly with zero top navbar offset */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Layer B: 11-Card Clustered Stream with bottom-only fade mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 md:pointer-events-auto"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 88%, transparent 100%)",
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

        {/* Layer A: Center Reading Corridor (no eyebrow, no Scroll label, Google Sans rounded statement) */}
        <div className="pointer-events-none relative z-20 flex h-full flex-col items-center justify-center px-5 text-center md:px-8">
          <h1
            aria-label={HOME_CONFIG.heroStatement}
            className="font-medium tracking-[-0.02em] antialiased"
            style={{
              fontFamily: '"Google Sans", system-ui, sans-serif',
              fontSize: "clamp(1.85rem, 3.1vw, 3.25rem)",
              fontWeight: 500,
              lineHeight: 1.18,
              letterSpacing: "-0.02em",
              maxWidth: "clamp(340px, 50vw, 760px)",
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
          </h1>

          {/* Mobile-ONLY primary CTA directly below statement */}
          <div className="pointer-events-auto relative z-30 mt-7 md:hidden">
            <a
              href={HOME_CONFIG.cta.href}
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F3F2EE] px-8 text-[15px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
              style={{ transitionTimingFunction: MASTER_EASE }}
            >
              {HOME_CONFIG.cta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
