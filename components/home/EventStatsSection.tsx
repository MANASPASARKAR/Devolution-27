"use client";

import { useEffect, useRef, useState } from "react";
import { HOME_CONFIG } from "@/config/home";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

export default function EventStatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frameId = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getCellBorderClasses = (index: number) => {
    switch (index) {
      case 0:
        return "border-r border-b md:border-b-0 border-[rgba(243,242,238,0.08)]";
      case 1:
        return "border-b md:border-b-0 md:border-r border-[rgba(243,242,238,0.08)]";
      case 2:
        return "border-r border-[rgba(243,242,238,0.08)]";
      default:
        return "";
    }
  };

  return (
    <>
      <section
        id="stats"
        ref={sectionRef}
        className="w-full border-t border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 antialiased md:py-24"
        style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
      >
        <style>{`
          @media (prefers-reduced-motion: reduce) {
            .stats-reveal {
              opacity: 1 !important;
              transform: none !important;
              transition: none !important;
            }
          }
        `}</style>
        <div
          className="stats-reveal mx-auto max-w-[1200px] px-5 md:px-8"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
            transition: `opacity 600ms ${MASTER_EASE}, transform 600ms ${MASTER_EASE}`,
          }}
        >
          {/* Minimal Header Row */}
          <div className="mb-10 flex flex-col gap-2 md:mb-12 md:flex-row md:items-end md:justify-between">
            <h2 className="text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
              {HOME_CONFIG.statsSection.heading}
            </h2>
            <p className="text-[14px] font-normal leading-5 text-[rgba(243,242,238,0.62)]">
              {HOME_CONFIG.statsSection.note}
            </p>
          </div>

          {/* 4-Column Hairline-Divided Row */}
          <div className="grid grid-cols-2 border-t border-b border-[rgba(243,242,238,0.14)] md:grid-cols-4">
            {HOME_CONFIG.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-2 px-4 py-7 md:px-6 md:py-9 ${getCellBorderClasses(
                  index
                )}`}
              >
                <span className="tabular-nums text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#F3F2EE]">
                  {stat.value}
                </span>
                <span className="text-[14px] font-normal leading-5 text-[rgba(243,242,238,0.62)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Quiet Bottom Anchor Link */}
          <div className="mt-8 flex justify-start">
            <a
              href={HOME_CONFIG.statsSection.handoffLinkHref}
              className="text-[14px] font-medium text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
              style={{ transitionTimingFunction: MASTER_EASE }}
            >
              {HOME_CONFIG.statsSection.handoffLinkLabel}
            </a>
          </div>
        </div>
      </section>

      {/* TODO: Teammates attach Section 4 (3-pillar breakdown: Speaker Sessions, Hackathon, Day 2 Job Fair) directly below */}
    </>
  );
}
