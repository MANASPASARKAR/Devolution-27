"use client";

import type { ElementType } from "react";
import { useEffect, useRef } from "react";
import { ensureGsapPlugins, GSAP_SHARP_EASE, prefersReducedMotion } from "./gsap";

export interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  start?: string;
  /** When true, animates immediately on mount instead of waiting for scroll. */
  immediate?: boolean;
}

/**
 * Masked word-by-word editorial typography reveal.
 * Preserves exact accessible text via aria-label while animating inner masked spans.
 */
export function TextReveal({
  text,
  as = "h2",
  className = "",
  delay = 0,
  duration = 0.72,
  stagger = 0.032,
  start = "top 88%",
  immediate = false,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.split(" ");
  const Tag = as as ElementType;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const innerWords = el.querySelectorAll<HTMLElement>("[data-word-inner]");
      if (innerWords.length === 0) return;

      const isAlreadyVisible =
        immediate || el.getBoundingClientRect().top < window.innerHeight * 0.94;

      const effectiveStagger = Math.min(stagger, 0.3 / innerWords.length);

      if (isAlreadyVisible) {
        gsap.fromTo(
          innerWords,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration,
            delay,
            ease: GSAP_SHARP_EASE,
            stagger: effectiveStagger,
            clearProps: "transform",
          },
        );
        return;
      }

      gsap.set(innerWords, { yPercent: 108 });

      gsap.to(innerWords, {
        yPercent: 0,
        duration,
        delay,
        ease: GSAP_SHARP_EASE,
        stagger: effectiveStagger,
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, duration, immediate, stagger, start]);

  return (
    <Tag ref={containerRef} aria-label={text} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <span className="dg-text-mask">
            <span data-word-inner className="inline-block will-change-transform">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
