"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { ensureGsapPlugins, GSAP_EASE, prefersReducedMotion } from "./gsap";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before animating once in view. */
  delay?: number;
  /** Vertical offset in pixels (kept subtle per DESIGN.md). */
  y?: number;
  /** Duration in seconds. */
  duration?: number;
  /** ScrollTrigger start position. */
  start?: string;
  /** Optional CSS selector to stagger direct/descendant items instead of the wrapper. */
  staggerSelector?: string;
  /** Stagger interval in seconds (capped spread kept architectural). */
  stagger?: number;
}

/**
 * One-shot scroll-triggered architectural reveal powered by GSAP ScrollTrigger.
 * SSR renders content fully visible; elements below the fold animate cleanly on scroll.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 16,
  duration = 0.62,
  start = "top 88%",
  staggerSelector,
  stagger = 0.055,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const targets = staggerSelector
        ? el.querySelectorAll<HTMLElement>(staggerSelector)
        : [el];

      if (targets.length === 0) return;

      const isAlreadyVisible =
        el.getBoundingClientRect().top < window.innerHeight * 0.94;

      if (isAlreadyVisible) {
        gsap.fromTo(
          targets,
          { opacity: 0.01, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: GSAP_EASE,
            stagger: staggerSelector ? stagger : 0,
            clearProps: "transform,opacity",
          },
        );
        return;
      }

      gsap.set(targets, { opacity: 0, y });

      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: GSAP_EASE,
        stagger: staggerSelector ? Math.min(stagger, 0.3 / targets.length) : 0,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, duration, stagger, staggerSelector, start, y]);

  return (
    <div ref={ref} className={`dg-reveal ${className}`}>
      {children}
    </div>
  );
}
