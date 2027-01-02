"use client";

import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { GDG_ACCENTS } from "@/config/site";
import { ArrowUpRightIcon, InfoIcon, MapPinIcon } from "@/components/ui/Icons";

interface VenueBoothDirectoryProps {
  selectedBoothId: string;
  onSelectBooth: (boothId: string) => void;
}

/**
 * Interactive illustrative SVG floor schematic for the Day 2 Career Pavilion.
 * Clicking any booth updates the adjacent company inspector cleanly.
 */
export function VenueBoothDirectory({
  selectedBoothId,
  onSelectBooth,
}: VenueBoothDirectoryProps) {
  const { venueSection, booths, companies, identity } = JOB_FAIR_CONFIG;

  const companyMap = new Map(companies.map((c) => [c.id, c]));
  const selectedBooth =
    booths.find((b) => b.id === selectedBoothId) ?? booths[0];
  const selectedCompany = selectedBooth
    ? companyMap.get(selectedBooth.companyId)
    : undefined;

  return (
    <section
      id="booths"
      aria-labelledby="jf-booths-heading"
      className="jf-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {venueSection.chapterIndex}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
              <span>{venueSection.eyebrow}</span>
            </div>
            <h2
              id="jf-booths-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {venueSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
              {venueSection.description}
            </p>
          </div>

          <a
            href={venueSection.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-4 text-[13px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)]"
          >
            <MapPinIcon className="h-4 w-4 text-[#236232]" />
            <span>{venueSection.mapLabel}</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Illustrative Notice */}
        <div
          role="note"
          className="mt-8 flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.72)]"
        >
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
          <p>{venueSection.notice}</p>
        </div>

        {/* Interactive Schematic + Inspector Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* SVG Floor Plan */}
          <div className="min-w-0 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#090909] p-4 sm:p-5 lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
              <span>{identity.venueShort.toUpperCase()} · SCHEMATIC</span>
              <span>ILLUSTRATIVE · NOT TO SCALE</span>
            </div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.04em] text-[rgba(243,242,238,0.48)] md:hidden">
              Swipe horizontally to view all booths →
            </p>

            <div className="jf-cavity-dots overflow-x-auto rounded-xl border border-[rgba(243,242,238,0.08)] p-3">
              <svg
                viewBox="0 0 778 368"
                className="h-auto min-w-[600px] w-full"
                role="img"
                aria-label="Illustrative booth schematic showing Wings A and B with booths A-01 through B-05"
              >
                {/* Outer pavilion perimeter */}
                <rect
                  x="16"
                  y="16"
                  width="746"
                  height="336"
                  rx="12"
                  fill="#0d0d0d"
                  stroke="rgba(243,242,238,0.18)"
                  strokeWidth="1.25"
                />

                {/* North Check-in Desk + Entry */}
                <rect
                  x="290"
                  y="24"
                  width="198"
                  height="30"
                  rx="6"
                  fill="#181818"
                  stroke="#236232"
                  strokeWidth="1.2"
                />
                <text x="389" y="43" textAnchor="middle" fill="#F3F2EE" fontSize="10" fontFamily="monospace">
                  NORTH CHECK-IN DESK
                </text>

                {/* Central Walkway & Orientation Stage */}
                <line x1="40" y1="192" x2="738" y2="192" stroke="rgba(243,242,238,0.08)" strokeDasharray="6 6" />
                <text x="389" y="185" textAnchor="middle" fill="rgba(243,242,238,0.42)" fontSize="9.5" fontFamily="monospace">
                  CENTRAL CONCOURSE · NETWORKING CORRIDOR
                </text>

                <rect
                  x="290"
                  y="200"
                  width="198"
                  height="26"
                  rx="6"
                  fill="#181818"
                  stroke="rgba(67,132,243,0.45)"
                  strokeWidth="1.1"
                />
                <text x="389" y="217" textAnchor="middle" fill="#4384F3" fontSize="9.5" fontFamily="monospace">
                  ORIENTATION STAGE
                </text>

                {/* Wing labels */}
                <text x="56" y="68" fill="rgba(243,242,238,0.48)" fontSize="9" fontFamily="monospace">
                  WING A · NORTH
                </text>
                <text x="56" y="330" fill="rgba(243,242,238,0.48)" fontSize="9" fontFamily="monospace">
                  WING B · SOUTH
                </text>

                {/* Interactive Booth Rectangles */}
                {booths.map((booth) => {
                  const company = companyMap.get(booth.companyId);
                  const isSelected = booth.id === selectedBooth?.id;
                  const accentHex = company
                    ? GDG_ACCENTS[company.accent].hex
                    : "#4384F3";
                  return (
                    <g
                      key={booth.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Booth ${booth.label}: ${company?.name ?? "Unassigned"}`}
                      aria-pressed={isSelected}
                      onClick={() => onSelectBooth(booth.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectBooth(booth.id);
                        }
                      }}
                      className="jf-booth-btn cursor-pointer"
                    >
                      <rect
                        x={booth.x}
                        y={booth.y}
                        width={booth.width}
                        height={booth.height}
                        rx="8"
                        fill={isSelected ? "#181818" : "#111111"}
                        stroke={isSelected ? "#F3F2EE" : "rgba(243,242,238,0.2)"}
                        strokeWidth={isSelected ? 1.8 : 1.1}
                      />
                      <circle
                        cx={booth.x + 14}
                        cy={booth.y + 18}
                        r="3"
                        fill={accentHex}
                      />
                      <text
                        x={booth.x + 24}
                        y={booth.y + 21}
                        fill="#F3F2EE"
                        fontSize="10.5"
                        fontFamily="monospace"
                        fontWeight={isSelected ? "600" : "400"}
                      >
                        {booth.label}
                      </text>
                      <text
                        x={booth.x + 12}
                        y={booth.y + 42}
                        fill={isSelected ? "#F3F2EE" : "rgba(243,242,238,0.68)"}
                        fontSize="10"
                        fontFamily="Google Sans, sans-serif"
                      >
                        {company ? company.name.split(" ").slice(0, 2).join(" ") : "TBA"}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Booth Inspector + Reporting Instructions */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#090909] p-5">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                <span>SELECTED BOOTH</span>
                <span className="tabular-nums text-[#F3F2EE]">
                  {selectedBooth?.label}
                </span>
              </div>

              {selectedCompany ? (
                <div className="mt-4 space-y-3">
                  <h3 className="text-[20px] font-medium leading-6 text-[#F3F2EE]">
                    {selectedCompany.name}
                  </h3>
                  <p className="text-[13px] text-[rgba(243,242,238,0.62)]">
                    {selectedCompany.industry} · {selectedCompany.zone}
                  </p>
                  <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.72)]">
                    {selectedCompany.shortDescription}
                  </p>
                  <dl className="space-y-2 border-t border-[rgba(243,242,238,0.08)] pt-3 text-[12px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[rgba(243,242,238,0.52)]">Hours</dt>
                      <dd className="tabular-nums text-[#F3F2EE]">
                        {selectedCompany.participationTiming}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[rgba(243,242,238,0.52)]">Focus</dt>
                      <dd className="text-right text-[#F3F2EE]">
                        {selectedCompany.opportunityCategories.join(", ")}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl border border-[rgba(243,242,238,0.12)] bg-[#090909] p-5">
              <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                REPORTING &amp; VENUE NOTES
              </p>
              <p className="mt-2 text-[13px] font-medium text-[#F3F2EE]">
                {identity.reportingLocation}
              </p>
              <ul className="mt-3 space-y-2 text-[13px] leading-5 text-[rgba(243,242,238,0.64)]">
                {venueSection.instructions.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#236232]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
