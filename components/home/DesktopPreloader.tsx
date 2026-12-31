"use client";

import type { CSSProperties, TransitionEvent } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { HOME_CONFIG } from "@/config/home";
import SlotRollWord, { type SlotWavePhase } from "./SlotRollWord";

/**
 * Exact 6.0-second desktop preloader timeline:
 *   0.0s - 0.6s : Initial calm hold on #F3F2EE DEVOLUTION, counter ramps from 0%
 *   0.6s - 1.6s : Pass 1 (1.0s) — Shuffled GDG Red (#EA4335) wave
 *   1.6s - 2.8s : Calm pause (1.2s) on pure #F3F2EE DEVOLUTION
 *   2.8s - 3.8s : Pass 2 (1.0s) — Shuffled GDG Yellow (#F8AB00) wave
 *   3.8s - 5.4s : Calm settled hold (1.6s) while counter finishes to 100%
 *   5.4s - 6.0s : Smooth curtain exit reveal into Section 2
 */
export const PRELOADER_TIMINGS = {
  bracketInMs: 360,
  pass1StartMs: 600,
  pass1ResetMs: 1750, // Silent single-frame reset to 0em inside the 1.6s-2.8s calm pause
  pass2StartMs: 2800,
  waveStaggerMs: 55, // 9 * 55ms = 495ms launch spread
  waveCharRollMs: 460, // 495ms + 460ms = 955ms (~1.0s complete pass)
  colorSettleMs: 100, // ~100ms fade back to #F3F2EE on baseline lock
  exitStartMs: 5400,
  exitLiftMs: 600, // 5400ms + 600ms = 6000ms exact
} as const;

const PASS1_SHUFFLE_ORDER = [3, 7, 1, 9, 4, 0, 6, 2, 8, 5] as const;
const PASS2_SHUFFLE_ORDER = [6, 2, 8, 0, 5, 9, 1, 4, 7, 3] as const;

const ENTRY_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";
const EXIT_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

const TOTAL_MS = PRELOADER_TIMINGS.exitStartMs + PRELOADER_TIMINGS.exitLiftMs;
const COUNTER_END_MS = PRELOADER_TIMINGS.exitStartMs - 150;
const FAILSAFE_MS = TOTAL_MS + 1200;

/**
 * In-memory document-load gate: replays on every full browser load/reload (F5 / Cmd+R),
 * skipped on internal SPA route transitions. Flipped only on preloader finish/unmount
 * so React StrictMode double-mounts in dev still play cleanly.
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
    setMounted(false);
  };

  useIsomorphicLayoutEffect(() => {
    const overlayEl = overlayRef.current;
    if (!overlayEl) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isDesktop || prefersReducedMotion || hasPlayedOnDocumentLoad) {
      overlayEl.style.display = "none";
      const skipRaf = window.requestAnimationFrame(() => {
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
          const eased = 1 - Math.pow(1 - raw, 1.25);
          const pct = Math.round(eased * 100);

          if (counterTextRef.current) {
            counterTextRef.current.textContent = `Loading ${pct}%`;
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
    event: TransitionEvent<HTMLDivElement>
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
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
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
      {/* Vertically centered lockup shifted slightly upward for generous bottom clearance */}
      <div
        className="flex -translate-y-[3vh] flex-col items-center justify-center will-change-[transform,opacity]"
        style={{
          transform: isExiting
            ? "translate3d(0, calc(-3vh - 28px), 0)"
            : "translate3d(0, -3vh, 0)",
          opacity: isExiting ? 0.15 : 1,
          transition: isExiting
            ? `transform ${PRELOADER_TIMINGS.exitLiftMs}ms ${EXIT_EASE}, opacity ${PRELOADER_TIMINGS.exitLiftMs}ms ${EXIT_EASE}`
            : "none",
        }}
      >
        {/* Larger GDG <> Mark raised well above DEVOLUTION */}
        <div
          className="flex items-center justify-between"
          style={{
            width: "clamp(52px, 5.5vw, 84px)",
            marginBottom: "clamp(56px, 9vh, 108px)",
          }}
        >
          <div
            className="w-[46%] will-change-[transform,opacity]"
            style={{
              opacity: isPlayingOrExiting ? 1 : 0,
              transform: isPlayingOrExiting
                ? "translate3d(0, 0, 0)"
                : "translate3d(-32px, 0, 0)",
              transition: isPlayingOrExiting
                ? `transform ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}, opacity ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}`
                : "none",
            }}
          >
            <Image
              src="/assets/gdg-logo-left.png"
              alt=""
              width={294}
              height={346}
              priority
              className="h-auto w-full select-none"
            />
          </div>
          <div
            className="w-[46%] will-change-[transform,opacity]"
            style={{
              opacity: isPlayingOrExiting ? 1 : 0,
              transform: isPlayingOrExiting
                ? "translate3d(0, 0, 0)"
                : "translate3d(32px, 0, 0)",
              transition: isPlayingOrExiting
                ? `transform ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}, opacity ${PRELOADER_TIMINGS.bracketInMs}ms ${ENTRY_EASE}`
                : "none",
            }}
          >
            <Image
              src="/assets/gdg-logo-right.png"
              alt=""
              width={294}
              height={346}
              priority
              className="h-auto w-full select-none"
            />
          </div>
        </div>

        {/* Two Fast Shuffled Waves (Pass 1 Red -> Pass 2 Yellow) */}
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
            fontSize: "clamp(3.5rem, 13.2vw, 12rem)",
            fontWeight: 500,
            letterSpacing: "-0.04em",
          }}
        />
      </div>

      {/* Minimal Bottom Percentage Counter + 1px Hairline Progress Track */}
      <div
        className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 select-none"
        style={{
          bottom: "clamp(28px, 5vh, 48px)",
          opacity: isExiting ? 0 : 1,
          transition: isExiting
            ? `opacity ${Math.round(PRELOADER_TIMINGS.exitLiftMs * 0.45)}ms ${EXIT_EASE}`
            : "none",
        }}
      >
        <span
          ref={counterTextRef}
          className="tabular-nums text-[0.8125rem] font-normal tracking-[0.01em] text-[rgba(243,242,238,0.55)]"
        >
          Loading 0%
        </span>
        <div className="h-[1px] w-36 overflow-hidden bg-[rgba(243,242,238,0.14)]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#F3F2EE] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}
