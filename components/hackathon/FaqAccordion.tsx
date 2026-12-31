"use client";

import { useState } from "react";
import type { FaqItem } from "@/config/hackathon";
import { ChevronDownIcon } from "@/components/ui/Icons";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";
const dotColors = ["#4384F3", "#EA4335", "#FABB05", "#236232"];

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="divide-y divide-[rgba(243,242,238,0.08)] border-y border-[rgba(243,242,238,0.16)]">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        const accentColor = dotColors[index % dotColors.length];

        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.02)]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                <span className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-[180ms]"
                    style={{
                      backgroundColor: isOpen
                        ? accentColor
                        : "rgba(243, 242, 238, 0.28)",
                      transitionTimingFunction: MASTER_EASE,
                    }}
                  />
                  <span className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#F3F2EE]">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-[180ms] ${
                    isOpen
                      ? "border-[rgba(243,242,238,0.28)] bg-[#111111] text-[#F3F2EE]"
                      : "border-[rgba(243,242,238,0.16)] text-[rgba(243,242,238,0.62)]"
                  }`}
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-[200ms] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{ transitionTimingFunction: MASTER_EASE }}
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
                <p className="max-w-[65ch] pb-6 pl-5 pr-10 text-[16px] leading-6 text-[rgba(243,242,238,0.62)]">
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
