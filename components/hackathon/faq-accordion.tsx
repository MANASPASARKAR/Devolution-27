"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/hackathon-config";
import { ChevronDownIcon } from "./icons";

const dotColors = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"];

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        const accentColor = dotColors[index % dotColors.length];

        return (
          <div key={item.id} className="group">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:bg-white/[0.015] sm:px-3"
              >
                <span className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-200"
                    style={{
                      backgroundColor: isOpen ? accentColor : "rgba(161, 161, 170, 0.45)",
                      transform: isOpen ? "scale(1.25)" : "scale(1)",
                    }}
                  />
                  <span className="text-base font-medium leading-7 tracking-[-0.01em] text-white sm:text-lg">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                    isOpen
                      ? "border-white/25 bg-white/[0.08] text-white"
                      : "border-white/[0.1] text-[#A1A1AA] group-hover:border-white/20 group-hover:text-white"
                  }`}
                >
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen}
              className="hk-accordion-panel"
            >
              <div className="hk-accordion-inner">
                <p className="pb-6 pl-5.5 pr-12 text-sm leading-7 text-[#A1A1AA] sm:px-8.5 sm:pr-20 sm:text-[15px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
