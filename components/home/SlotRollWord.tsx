"use client";

import type { CSSProperties } from "react";

export type SlotWavePhase = "idle" | "pass1" | "reset" | "pass2";

interface SlotRollWordProps {
  text: string;
  wavePhase: SlotWavePhase;
  pass1Order: readonly number[];
  pass2Order: readonly number[];
  staggerMs: number;
  charRollMs: number;
  colorSettleMs: number;
  className?: string;
  style?: CSSProperties;
}

const SLOT_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function SlotRollWord({
  text,
  wavePhase,
  pass1Order,
  pass2Order,
  staggerMs,
  charRollMs,
  colorSettleMs,
  className = "",
  style,
}: SlotRollWordProps) {
  const chars = text.split("");

  return (
    <p
      aria-label={text}
      className={className}
      style={{ "--slot-h": "1.15em", ...style } as CSSProperties}
    >
      {chars.map((char, index) => {
        const displayChar = char === " " ? "\u00A0" : char;

        const activeOrder = wavePhase === "pass2" ? pass2Order : pass1Order;
        const rank = activeOrder.indexOf(index);
        const delayMs = (rank >= 0 ? rank : index) * staggerMs;

        const isRolling = wavePhase === "pass1" || wavePhase === "pass2";
        const trackTransform = isRolling
          ? "translate3d(0, -1.15em, 0)"
          : "translate3d(0, 0em, 0)";
        const trackTransition = isRolling
          ? `transform ${charRollMs}ms ${SLOT_EASE} ${delayMs}ms`
          : "none";

        const incomingColor =
          wavePhase === "pass2" ? "#FABB05" : "#EA4335";
        const settleKeyframe =
          wavePhase === "pass2"
            ? "slotSettleFromYellow"
            : "slotSettleFromRed";
        const settleDelayMs = delayMs + Math.max(0, charRollMs - 30);

        return (
          <span key={`slot-${index}`} aria-hidden="true" className="slot-mask">
            <span
              className="slot-track"
              style={{
                transform: trackTransform,
                transition: trackTransition,
              }}
            >
              <span className="slot-glyph select-none text-[#F3F2EE]">
                {displayChar}
              </span>
              <span
                className="slot-glyph select-none"
                style={{
                  color: incomingColor,
                  animation: isRolling
                    ? `${settleKeyframe} ${colorSettleMs}ms ease-out ${settleDelayMs}ms forwards`
                    : "none",
                }}
              >
                {displayChar}
              </span>
            </span>
          </span>
        );
      })}
    </p>
  );
}
