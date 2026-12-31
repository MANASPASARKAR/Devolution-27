"use client";

import { useEffect, useRef } from "react";
import { ensureGsapPlugins, GSAP_EASE, prefersReducedMotion } from "./gsap";

export interface CountUpProps {
  /** Raw display string (e.g., "02", "1,200+", "[TBD]"). */
  value: string;
  /** Strictly animates only when explicitly confirmed. */
  animate: boolean;
  className?: string;
  duration?: number;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
  padLength: number;
  hasCommas: boolean;
}

function parseNumericValue(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^\d]*)(\d[\d,]*)([^\d]*)$/);
  if (!match) return null;

  const [, prefix, digitsRaw, suffix] = match;
  const cleanDigits = digitsRaw.replace(/,/g, "");
  const target = Number.parseInt(cleanDigits, 10);
  if (!Number.isFinite(target)) return null;

  const hasCommas = digitsRaw.includes(",");
  const padLength = !hasCommas && cleanDigits.startsWith("0") ? cleanDigits.length : 0;

  return { prefix, target, suffix, padLength, hasCommas };
}

function formatMetric(current: number, meta: ParsedMetric): string {
  const rounded = Math.round(current);
  let formatted = meta.hasCommas
    ? rounded.toLocaleString("en-US")
    : String(rounded);

  if (meta.padLength > 0 && formatted.length < meta.padLength) {
    formatted = formatted.padStart(meta.padLength, "0");
  }

  return `${meta.prefix}${formatted}${meta.suffix}`;
}

/**
 * Scroll-triggered tabular-nums counter.
 * Renders unconfirmed/non-numeric strings (e.g., "TBA", "[TBD]") statically.
 */
export function CountUp({
  value,
  animate,
  className = "",
  duration = 1.0,
}: CountUpProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || !animate || prefersReducedMotion()) return;

    const parsed = parseNumericValue(value);
    if (!parsed) return;

    const { gsap } = ensureGsapPlugins();
    const state = { n: 0 };

    const ctx = gsap.context(() => {
      gsap.to(state, {
        n: parsed.target,
        duration,
        ease: GSAP_EASE,
        onUpdate: () => {
          if (spanRef.current) {
            spanRef.current.textContent = formatMetric(state.n, parsed);
          }
        },
        onComplete: () => {
          if (spanRef.current) {
            spanRef.current.textContent = value;
          }
        },
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [animate, duration, value]);

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
