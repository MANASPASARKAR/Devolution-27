"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { ensureGsapPlugins, prefersReducedMotion } from "./gsap";

export interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Subtle vertical travel in pixels across the scroll pass. */
  offset?: number;
}

/**
 * Lightweight ScrollTrigger scrub parallax wrapper with zero scroll hijacking.
 */
export function Parallax({
  children,
  className = "",
  offset = 24,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -offset },
        {
          y: offset,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [offset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
