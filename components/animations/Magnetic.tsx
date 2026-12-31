"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { ensureGsapPlugins, GSAP_EASE, prefersReducedMotion } from "./gsap";

export interface MagneticProps {
  children: ReactNode;
  className?: string;
  /** Maximum pull distance in pixels (kept subtle for editorial restraint). */
  strength?: number;
}

/**
 * Subtle desktop-only magnetic offset for high-emphasis CTAs.
 * Automatically disabled on touch devices and under prefers-reduced-motion.
 */
export function Magnetic({
  children,
  className = "",
  strength = 6,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!canHover) return;

    const { gsap } = ensureGsapPlugins();
    const xTo = gsap.quickTo(el, "x", { duration: 0.28, ease: GSAP_EASE });
    const yTo = gsap.quickTo(el, "y", { duration: 0.28, ease: GSAP_EASE });

    const onMouseMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      xTo(relX * strength * 2);
      yTo(relY * strength * 2);
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);

    return () => {
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("mouseleave", onMouseLeave);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [strength]);

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
