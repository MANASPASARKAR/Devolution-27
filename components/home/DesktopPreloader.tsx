"use client";

import type { CSSProperties, TransitionEvent } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { HOME_CONFIG } from "@/config/home";
import SlotRollWord, { type SlotWavePhase } from "./SlotRollWord";

/**
 * Refined 3.2-second desktop preloader timeline:
 *   0.00s - 0.34s : GDG <> brackets settle + clean #F3F2EE DEVOLUTION frame
 *   0.34s - 1.05s : Pass 1 — Shuffled GDG Red (#EA4335) slot-roll wave
 *   1.05s - 1.24s : Brief calm hold + silent reset to 0em
 *   1.24s - 1.98s : Pass 2 — Shuffled GDG Yellow (#FABB05) slot-roll wave
 *   1.98s - 2.55s : Crisp settled hold while counter reaches 100%
 *   2.55s - 3.20s : Smooth curtain lift revealing the composed hero beneath
 */
export const PRELOADER_TIMINGS = {
  bracketInMs: 320,
  pass1StartMs: 340,
  pass1ResetMs: 1120,
  pass2StartMs: 1240,
  waveStaggerMs: 36, // 9 * 36ms = 324ms spread
  waveCharRollMs: 380, // 324ms + 380ms = 704ms pass
  colorSettleMs: 110,
  exitStartMs: 2550,
  exitLiftMs: 650, // 2550ms + 650ms = 3200ms exact
} as const;

const PASS1_SHUFFLE_ORDER = [3, 7, 1, 9, 4, 0, 6, 2, 8, 5] as const;
const PASS2_SHUFFLE_ORDER = [6, 2, 8, 0, 5, 9, 1, 4, 7, 3] as const;

const ENTRY_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";
const EXIT_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

const TOTAL_MS = PRELOADER_TIMINGS.exitStartMs + PRELOADER_TIMINGS.exitLiftMs;
const COUNTER_END_MS = PRELOADER_TIMINGS.exitStartMs - 120;
const FAILSAFE_MS = TOTAL_MS + 1200;

/**
 * In-memory document-load gate: plays once per full browser load/reload,
 * skipped on internal SPA route transitions. Flipped only on finish so
 * React StrictMode double-mounts in development still play cleanly.
 */
let hasPlayedOnDocumentLoad = false;

type CurtainPhase = "init" | "playing" | "exiting";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function DesktopPreloader() {
  const [mounted, setMounted] = useState(true);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>("init");
  const [wavePhase, setWavePhase] = useState<SlotWavePhase>("idle");

  const overlayRef = useRef<HTMLDivElement>(null);
  const counterTextRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const previousOverflowRef = useRef("");

  const finishAndUnmount = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    hasPlayedOnDocumentLoad = true;
    document.body.style.overflow = previousOverflowRef.current;
    window.dispatchEvent(new CustomEvent("devolution:preloader-done"));
    setMounted(false);
  };

  useIsomorphicLayoutEffect(() => {
    const overlayEl = overlayRef.current;
    if (!overlayEl) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!isDesktop || prefersReducedMotion || hasPlayedOnDocumentLoad) {
      overlayEl.style.display = "none";
      const skipRaf = window.requestAnimationFrame(() => {
        window.dispatchEvent(new CustomEvent("devolution:preloader-done"));
        setMounted(false);
      });
      return () => window.cancelAnimationFrame(skipRaf);
    }

    completedRef.current = false;
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let raf1 = 0;
    let raf2 = 0;
    let counterRaf = 0;
    let pass1Timer: number | undefined;
    let resetTimer: number | undefined;
    let pass2Timer: number | undefined;
    let exitTimer: number | undefined;
    let failsafeTimer: number | undefined;

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setCurtainPhase("playing");
        const startPerf = performance.now();

        const tickCounter = (now: number) => {
          const elapsed = now - startPerf;
          const raw = Math.min(1, Math.max(0, elapsed / COUNTER_END_MS));
          const eased = 1 - Math.pow(1 - raw, 1.35);
          const pct = Math.round(eased * 100);

          if (counterTextRef.current) {
            counterTextRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
          }

          if (raw < 1 && !completedRef.current) {
            counterRaf = window.requestAnimationFrame(tickCounter);
          }
        };
        counterRaf = window.requestAnimationFrame(tickCounter);

        pass1Timer = window.setTimeout(() => {
          setWavePhase("pass1");
        }, PRELOADER_TIMINGS.pass1StartMs);

        resetTimer = window.setTimeout(() => {
          setWavePhase("reset");
        }, PRELOADER_TIMINGS.pass1ResetMs);

        pass2Timer = window.setTimeout(() => {
          setWavePhase("pass2");
        }, PRELOADER_TIMINGS.pass2StartMs);

        exitTimer = window.setTimeout(() => {
          window.dispatchEvent(new CustomEvent("devolution:preloader-exit"));
          setCurtainPhase("exiting");
        }, PRELOADER_TIMINGS.exitStartMs);

        failsafeTimer = window.setTimeout(() => {
          finishAndUnmount();
        }, FAILSAFE_MS);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.cancelAnimationFrame(counterRaf);
      if (pass1Timer !== undefined) window.clearTimeout(pass1Timer);
      if (resetTimer !== undefined) window.clearTimeout(resetTimer);
      if (pass2Timer !== undefined) window.clearTimeout(pass2Timer);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (failsafeTimer !== undefined) window.clearTimeout(failsafeTimer);
      document.body.style.overflow = previousOverflowRef.current;
    };
  }, []);

  const handleCurtainTransitionEnd = (
    event: TransitionEvent<HTMLDivElement>,
  ) => {
    if (
      curtainPhase === "exiting" &&
      event.target === event.currentTarget &&
      event.propertyName === "transform"
    ) {
      finishAndUnmount();
    }
  };

  if (!mounted) return null;

  const isPlayingOrExiting = curtainPhase !== "init";
  const isExiting = curtainPhase === "exiting";

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      onTransitionEnd={handleCurtainTransitionEnd}
      className="devolution-desktop-preloader fixed inset-0 z-50 hidden flex-col items-center justify-center bg-[#141414] px-6 text-center text-[#F3F2EE] antialiased will-change-[transform,opacity] md:flex"
      style={
        {
          "--bg-preloader": "#141414",
          fontFamily: '"Google Sans", system-ui, sans-serif',
          transform: isExiting
            ? "translate3d(0, -100%, 0)"
            : "translate3d(0, 0, 0)",
          transition: isExiting
            ? `transform ${PRELOADER_TIMINGS.exitLiftMs}ms ${EXIT_EASE}`
            : "none",
          pointerEvents: isExiting ? "none" : "auto",
        } as CSSProperties
      }
    >
      {/* Centered GDG <> + DEVOLUTION lockup */}
      <div
        className="flex flex-col items-center justify-center will-change-[transform,opacity]"
        style={{
          transform: isExiting
            ? "translate3d(0, calc(-2.5vh - 28px), 0)"
            : "translate3d(0, -2.5vh, 0)",
          opacity: isExiting ? 0.12 : 1,
          transition: isExiting
            ? `transform ${PRELOADER_TIMINGS.exitLiftMs}ms ${EXIT_EASE}, opacity ${PRELOADER_TIMINGS.exitLiftMs}ms ${EXIT_EASE}`
            : "none",
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{
            width: "clamp(52px, 5vw, 76px)",
            marginBottom: "clamp(40px, 7vh, 84px)",
          }}
        >
          <div
            className="w-[46%] will-change-[transform,opacity]"
            style={{
              opacity: isPlayingOrExiting ? 1 : 0,
              transform: isPlayingOrExiting
                ? "translate3d(0, 0, 0)"
                : "translate3d(-28px, 0, 0)",
              transition: isPlayingOrExiting
                ? `transform ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}, opacity ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}`
                : "none",
            }}
          >
            <Image
              src={SITE_CONFIG.assets.gdgLogoLeft}
              alt=""
              width={294}
              height={346}
              loading="eager"
              className="h-auto w-full select-none"
            />
          </div>
          <div
            className="w-[46%] will-change-[transform,opacity]"
            style={{
              opacity: isPlayingOrExiting ? 1 : 0,
              transform: isPlayingOrExiting
                ? "translate3d(0, 0, 0)"
                : "translate3d(28px, 0, 0)",
              transition: isPlayingOrExiting
                ? `transform ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}, opacity ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}`
                : "none",
            }}
          >
            <Image
              src={SITE_CONFIG.assets.gdgLogoRight}
              alt=""
              width={294}
              height={346}
              loading="eager"
              className="h-auto w-full select-none"
            />
          </div>
        </div>

        <SlotRollWord
          text={HOME_CONFIG.brandName}
          wavePhase={wavePhase}
          pass1Order={PASS1_SHUFFLE_ORDER}
          pass2Order={PASS2_SHUFFLE_ORDER}
          staggerMs={PRELOADER_TIMINGS.waveStaggerMs}
          charRollMs={PRELOADER_TIMINGS.waveCharRollMs}
          colorSettleMs={PRELOADER_TIMINGS.colorSettleMs}
          className="m-0 whitespace-nowrap select-none text-[#F3F2EE]"
          style={{
            fontSize: "clamp(3.5rem, 12.5vw, 11.25rem)",
            fontWeight: 500,
            letterSpacing: "-0.04em",
          }}
        />

        <p
          className="mt-4 flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.52)]"
          style={{
            opacity: isPlayingOrExiting ? 1 : 0,
            transition: `opacity 380ms ${ENTRY_EASE} 180ms`,
          }}
        >
          <span className="tabular-nums">{SITE_CONFIG.edition.year}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[rgba(243,242,238,0.28)]" />
          <span>{SITE_CONFIG.organizer.name}</span>
        </p>
      </div>

      {/* Bottom counter + 1px hairline track */}
      <div
        className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 select-none"
        style={{
          bottom: "clamp(28px, 5vh, 48px)",
          opacity: isExiting ? 0 : 1,
          transition: isExiting
            ? `opacity ${Math.round(PRELOADER_TIMINGS.exitLiftMs * 0.4)}ms ${EXIT_EASE}`
            : "none",
        }}
      >
        <span
          ref={counterTextRef}
          className="tabular-nums text-[12px] font-medium tracking-[0.06em] text-[rgba(243,242,238,0.62)]"
        >
          000%
        </span>
        <div className="h-[1px] w-40 overflow-hidden bg-[rgba(243,242,238,0.14)]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#F3F2EE] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Bottom 1px structural edge for crisp curtain lift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-[rgba(243,242,238,0.14)]"
      />
    </div>
  );
}
