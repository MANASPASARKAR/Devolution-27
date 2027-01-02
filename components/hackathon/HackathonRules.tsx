"use client";

import { useState } from "react";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { Reveal } from "@/components/animations";
import { ChevronDownIcon, InfoIcon } from "@/components/ui/Icons";

/**
 * Accessible expandable Hackathon handbook covering all 8 required rule groups.
 * Supports independent toggle plus Expand All / Collapse All.
 */
export function HackathonRules() {
  const { rulesSection, guidelines, event, registration } = hackathonConfig;
  const [openIds, setOpenIds] = useState<string[]>([
    guidelines[0]?.id ?? "eligibility",
    guidelines[1]?.id ?? "team-size",
  ]);

  const allOpen = openIds.length === guidelines.length;

  const toggleGroup = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds([]);
    } else {
      setOpenIds(guidelines.map((g) => g.id));
    }
  };

  return (
    <section
      id="rules"
      aria-labelledby="hackathon-rules-heading"
      className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#090909] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Summary Column */}
          <aside className="space-y-7 lg:sticky lg:top-32 lg:col-span-4">
            <div>
              <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
                <span className="tabular-nums font-mono text-[#F3F2EE]">
                  {rulesSection.chapterIndex}
                </span>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
                />
                <span>{rulesSection.eyebrow}</span>
              </div>
              <h2
                id="hackathon-rules-heading"
                className="mt-4 text-[clamp(1.85rem,3.4vw,2.45rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
              >
                {rulesSection.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
                {rulesSection.description}
              </p>
            </div>

            <dl className="divide-y divide-[rgba(243,242,238,0.08)] border-y border-[rgba(243,242,238,0.14)] text-[13px]">
              {[
                {
                  label: "Team size",
                  value: `${registration.minTeamSize}–${registration.maxTeamSize} members`,
                },
                { label: "Format", value: event.mode },
                { label: "Entry fee", value: event.registrationFee },
                { label: "Handbook status", value: "Provisional · Editable" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <dt className="text-[rgba(243,242,238,0.56)]">{row.label}</dt>
                  <dd className="tabular-nums text-right font-medium text-[#F3F2EE]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex items-start gap-2.5 border-l border-[rgba(243,242,238,0.18)] pl-3.5 text-[13px] leading-5 text-[rgba(243,242,238,0.58)]">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
              <p>{rulesSection.notice}</p>
            </div>
          </aside>

          {/* Right Expandable Handbook */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center justify-between border-b border-[rgba(243,242,238,0.14)] pb-3">
              <span className="tabular-nums font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.54)]">
                {String(guidelines.length).padStart(2, "0")} RULE SECTIONS ·{" "}
                {String(openIds.length).padStart(2, "0")} EXPANDED
              </span>
              <button
                type="button"
                onClick={toggleAll}
                className="text-[13px] font-medium text-[rgba(243,242,238,0.72)] transition-colors duration-[180ms] hover:text-[#F3F2EE]"
              >
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <Reveal className="divide-y divide-[rgba(243,242,238,0.08)] border-b border-[rgba(243,242,238,0.14)]">
              {guidelines.map((group) => {
                const isOpen = openIds.includes(group.id);
                const accent = accentStyles[group.accent];
                const triggerId = `rule-trigger-${group.id}`;
                const panelId = `rule-panel-${group.id}`;

                return (
                  <div key={group.id}>
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleGroup(group.id)}
                        className="flex w-full items-start justify-between gap-5 py-5 text-left transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.015)]"
                      >
                        <div className="flex items-start gap-4">
                          <span className="mt-1 tabular-nums font-mono text-[12px] text-[rgba(243,242,238,0.48)]">
                            {group.index}
                          </span>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="text-[18px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]">
                                {group.title}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2 py-0.5 text-[11px] text-[rgba(243,242,238,0.68)]">
                                <span
                                  aria-hidden="true"
                                  className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                                />
                                {group.status}
                              </span>
                            </div>
                            <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.58)]">
                              {group.summary}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-[180ms] ${
                            isOpen
                              ? "border-[rgba(243,242,238,0.28)] bg-[#111111] text-[#F3F2EE]"
                              : "border-[rgba(243,242,238,0.14)] text-[rgba(243,242,238,0.58)]"
                          }`}
                        >
                          <ChevronDownIcon
                            className={`h-4 w-4 transition-transform duration-[220ms] ${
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
                        <ul className="space-y-2.5 pr-1 pb-6 pl-2 sm:pr-4 sm:pl-9">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-[14px] leading-6 text-[rgba(243,242,238,0.72)]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1 w-1 shrink-0 rounded-full"
                                style={{ backgroundColor: accent.hex }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
