"use client";

import { useEffect, useState } from "react";
import { JOB_FAIR_CONFIG } from "@/config/job-fair";

export function JobFairSubnav() {
  const { subnav } = JOB_FAIR_CONFIG;
  const [activeId, setActiveId] = useState<string>(subnav[0]?.id ?? "overview");

  useEffect(() => {
    const sections = subnav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -56% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [subnav]);

  return (
    <nav
      aria-label="Job Fair sections"
      className="sticky top-16 z-30 border-b border-[rgba(243,242,238,0.12)] bg-[#090909]"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6 md:px-8">
        <div className="jf-no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-2">
          {subnav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActiveId(item.id)}
                className={`relative shrink-0 whitespace-nowrap px-2.5 py-3.5 text-[13px] transition-colors duration-[180ms] ${
                  isActive
                    ? "font-medium text-[#F3F2EE]"
                    : "text-[rgba(243,242,238,0.56)] hover:text-[#F3F2EE]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-2.5 bottom-0 left-2.5 h-[1.5px] transition-transform duration-[200ms] ${
                    isActive
                      ? "origin-left scale-x-100 bg-[#236232]"
                      : "origin-left scale-x-0 bg-transparent"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.48)] md:inline">
          DAY 02 · INFORMATIONAL ONLY
        </span>
      </div>
    </nav>
  );
}
