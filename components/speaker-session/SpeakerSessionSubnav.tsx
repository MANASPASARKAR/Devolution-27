"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { SITE_CONFIG } from "@/config/site";

export function SpeakerSessionSubnav() {
  const { subnav, hero } = SPEAKER_SESSION_CONFIG;
  const [activeId, setActiveId] = useState<string>(subnav[0]?.id ?? "intro");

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
      aria-label="Speakers and Sessions sections"
      className="sticky top-16 z-30 border-b border-[rgba(243,242,238,0.12)] bg-[#090909]"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6 md:px-8">
        <div className="ss-no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-2">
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
                      ? "origin-left scale-x-100 bg-[#4384F3]"
                      : "origin-left scale-x-0 bg-transparent"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="hidden md:block">
          <Link
            href={SITE_CONFIG.routes.speakerSessionRegister}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[rgba(243,242,238,0.78)] transition-colors duration-[180ms] hover:text-[#4384F3]"
          >
            {hero.registerCtaLabel}
          </Link>
        </div>
      </div>
    </nav>
  );
}
