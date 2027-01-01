"use client";

import { useState } from "react";
import Link from "next/link";
import type { SiteNavItem } from "@/config/site";
import { CloseIcon, InfoIcon } from "@/components/ui/Icons";

export function FooterEventsList({ items }: { items: SiteNavItem[] }) {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <ul className="space-y-2.5 text-[14px]">
        {items.map((item) => {
          const isComingSoon = item.status === "coming-soon";
          return (
            <li key={item.href}>
              {isComingSoon ? (
                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      item.comingSoonNote ??
                        `${item.label} (${item.href}) is scheduled for an upcoming phase.`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-left text-[rgba(243,242,238,0.52)] transition-colors duration-[180ms] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[rgba(243,242,238,0.38)]">
                    soon
                  </span>
                </button>
              ) : (
                <Link
                  href={item.href}
                  className="text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start justify-between gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#111111] px-3 py-2 text-[12px] leading-4 text-[rgba(243,242,238,0.74)]"
        >
          <span className="flex items-start gap-1.5">
            <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4384F3]" />
            <span>{notice}</span>
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss footer notice"
            className="shrink-0 text-[rgba(243,242,238,0.5)] hover:text-[#F3F2EE]"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
