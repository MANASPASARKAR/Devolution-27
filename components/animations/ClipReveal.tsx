"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { ensureGsapPlugins, GSAP_SHARP_EASE, prefersReducedMotion } from "./gsap";

export interface ClipRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  start?: string;
}

/**
 * Subtle GPU-composited clip-path frame reveal for photography, video shells,
 * and featured editorial panels.
 */
export function ClipReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
  start = "top 86%",
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const isAlreadyVisible =
        el.getBoundingClientRect().top < window.innerHeight * 0.94;

      if (isAlreadyVisible) {
        gsap.fromTo(
          el,
          { clipPath: "inset(6% 0% 0% 0%)", opacity: 0.92 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration,
            delay,
            ease: GSAP_SHARP_EASE,
            clearProps: "clipPath,opacity",
          },
        );
        return;
      }

      gsap.set(el, { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.72 });

      gsap.to(el, {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration,
        delay,
        ease: GSAP_SHARP_EASE,
        clearProps: "clipPath,opacity",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, duration, start]);

  return (
    <div ref={ref} className={`dg-reveal will-change-[clip-path,opacity] ${className}`}>
      {children}
    </div>
  );
}
