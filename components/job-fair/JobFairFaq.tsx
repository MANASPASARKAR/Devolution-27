"use client";

import { useRef, useState } from "react";
import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { ChevronDownIcon } from "@/components/ui/Icons";

const DOT_COLORS = ["#236232", "#4384F3", "#FABB05", "#EA4335"];

export function JobFairFaq() {
  const { faqSection, faqs } = JOB_FAIR_CONFIG;
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      triggerRefs.current[(index + 1) % faqs.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      triggerRefs.current[(index - 1 + faqs.length) % faqs.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      triggerRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      triggerRefs.current[faqs.length - 1]?.focus();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="jf-faq-heading"
      className="jf-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {faqSection.chapterIndex}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
              <span>{faqSection.eyebrow}</span>
            </div>
            <h2
              id="jf-faq-heading"
              className="mt-4 text-[clamp(1.85rem,3.4vw,2.45rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {faqSection.heading}
            </h2>
            <p className="mt-3 max-w-[38ch] text-[15px] leading-6 text-[rgba(243,242,238,0.62)]">
              {faqSection.description}
            </p>
            <p className="mt-6 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.46)]">
              TIP: USE ↑ / ↓ ARROW KEYS TO NAVIGATE QUESTIONS
            </p>
          </div>

          <div className="divide-y divide-[rgba(243,242,238,0.08)] border-y border-[rgba(243,242,238,0.16)] lg:col-span-8">
            {faqs.map((item, idx) => {
              const isOpen = openId === item.id;
              const triggerId = `jf-faq-trigger-${item.id}`;
              const panelId = `jf-faq-panel-${item.id}`;
              const accent = DOT_COLORS[idx % DOT_COLORS.length];

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      ref={(el) => {
                        triggerRefs.current[idx] = el;
                      }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="flex w-full items-start justify-between gap-5 py-5 text-left transition-colors hover:bg-[rgba(243,242,238,0.02)] md:py-6"
                    >
                      <span className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: isOpen
                              ? accent
                              : "rgba(243,242,238,0.28)",
                          }}
                        />
                        <span className="space-y-1">
                          <span className="block font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.48)]">
                            {item.category.toUpperCase()}
                          </span>
                          <span className="block text-[17px] font-medium leading-6 text-[#F3F2EE] md:text-[18px]">
                            {item.question}
                          </span>
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          isOpen
                            ? "border-[rgba(243,242,238,0.28)] bg-[#090909] text-[#F3F2EE]"
                            : "border-[rgba(243,242,238,0.16)] text-[rgba(243,242,238,0.6)]"
                        }`}
                      >
                        <ChevronDownIcon
                          className={`h-4 w-4 transition-transform duration-[200ms] ${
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
                    className="jf-accordion-panel"
                  >
                    <div className="jf-accordion-inner">
                      <p className="max-w-[65ch] pb-6 pl-5 pr-8 text-[15px] leading-6 text-[rgba(243,242,238,0.66)]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
