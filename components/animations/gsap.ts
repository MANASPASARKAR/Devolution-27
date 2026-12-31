"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";
export const EXIT_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

/** Close GSAP equivalent of MASTER_EASE for smooth architectural motion. */
export const GSAP_EASE = "power3.out";
export const GSAP_SHARP_EASE = "expo.out";

let pluginsRegistered = false;

export function ensureGsapPlugins(): {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
} {
  if (typeof window !== "undefined" && !pluginsRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    pluginsRegistered = true;
  }
  return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
