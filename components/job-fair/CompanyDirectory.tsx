"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  JOB_FAIR_CONFIG,
  type JobFairCompany,
  type JobFairIndustry,
  type OpportunityCategory,
} from "@/config/job-fair";
import { GDG_ACCENTS } from "@/config/site";
import {
  ArrowUpRightIcon,
  InfoIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

interface CompanyDirectoryProps {
  onLocateBooth: (boothId: string) => void;
}

function CompanyMark({ company }: { company: JobFairCompany }) {
  const [failed, setFailed] = useState(false);
  const accentHex = GDG_ACCENTS[company.accent].hex;

  if (company.logoUrl && !failed) {
    return (
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[rgba(243,242,238,0.14)] bg-[#181818]">
        <Image
          src={company.logoUrl}
          alt={company.logoAlt}
          fill
          sizes="48px"
          onError={() => setFailed(true)}
          className="object-contain p-1.5"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="jf-cavity-dots flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.14)] font-mono text-[14px] font-medium text-[#F3F2EE]"
      style={{ boxShadow: `inset 0 -2px 0 0 ${accentHex}` }}
    >
      {company.monogram}
    </div>
  );
}

/**
 * Interactive participating companies directory.
 * Uses an asymmetric featured spotlight pair above a ruled editorial roster
 * ledger (avoiding repetitive identical boxed cards).
 */
export function CompanyDirectory({ onLocateBooth }: CompanyDirectoryProps) {
  const { companiesSection, companies, industries, opportunityCategories } =
    JOB_FAIR_CONFIG;

  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState<JobFairIndustry | "all">("all");
  const [opportunity, setOpportunity] = useState<OpportunityCategory | "all">(
    "all",
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      if (industry !== "all" && c.industry !== industry) return false;
      if (
        opportunity !== "all" &&
        !c.opportunityCategories.includes(opportunity)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.boothLabel.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.rolesSample.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [companies, query, industry, opportunity]);

  const isDefault = !query.trim() && industry === "all" && opportunity === "all";
  const featured = isDefault ? filtered.filter((c) => c.featured) : [];
  const roster = isDefault ? filtered.filter((c) => !c.featured) : filtered;
  const hasFilters = Boolean(query.trim()) || industry !== "all" || opportunity !== "all";

  return (
    <section
      id="companies"
      aria-labelledby="jf-companies-heading"
      className="jf-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
              <span className="tabular-nums font-mono text-[#F3F2EE]">
                {companiesSection.chapterIndex}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]" />
              <span>{companiesSection.eyebrow}</span>
            </div>
            <h2
              id="jf-companies-heading"
              className="mt-4 text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
            >
              {companiesSection.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
              {companiesSection.description}
            </p>
          </div>

          <div className="flex max-w-sm items-start gap-2.5 border-l border-[#FABB05] pl-4 text-[13px] leading-5 text-[rgba(243,242,238,0.66)]">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
            <p>{companiesSection.notice}</p>
          </div>
        </div>

        {/* Search & Filter Control Deck */}
        <div className="mt-10 space-y-4 rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1fr_220px_auto] md:items-center">
            <div>
              <label htmlFor="company-search" className="sr-only">
                Search participating companies
              </label>
              <input
                id="company-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search company, domain, role, or booth..."
                className="min-h-[42px] w-full rounded-none border border-[rgba(243,242,238,0.16)] bg-[#111111] px-3.5 py-2 text-[14px] text-[#F3F2EE] placeholder:text-[rgba(243,242,238,0.38)] hover:border-[rgba(243,242,238,0.28)]"
              />
            </div>

            <div>
              <label htmlFor="opportunity-filter" className="sr-only">
                Filter by opportunity category
              </label>
              <select
                id="opportunity-filter"
                value={opportunity}
                onChange={(e) =>
                  setOpportunity(e.target.value as OpportunityCategory | "all")
                }
                className="dg-select dg-input min-h-[42px] w-full rounded-none border border-[rgba(243,242,238,0.16)] bg-[#111111] px-3 py-2 text-[13px] text-[#F3F2EE]"
              >
                <option value="all">All opportunity types</option>
                {opportunityCategories.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-3 md:justify-end">
              <span className="tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.54)]">
                {String(filtered.length).padStart(2, "0")} /{" "}
                {String(companies.length).padStart(2, "0")}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setIndustry("all");
                    setOpportunity("all");
                  }}
                  className="text-[12px] font-medium text-[#4384F3] hover:text-[#F3F2EE]"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter companies by industry"
            className="flex flex-wrap gap-1.5 border-t border-[rgba(243,242,238,0.08)] pt-4"
          >
            <button
              type="button"
              aria-pressed={industry === "all"}
              onClick={() => setIndustry("all")}
              className={`rounded-md border px-3 py-1 text-[12px] transition-colors ${
                industry === "all"
                  ? "border-[#F3F2EE] bg-[#F3F2EE] font-medium text-[#090909]"
                  : "border-[rgba(243,242,238,0.14)] bg-[#111111] text-[rgba(243,242,238,0.7)] hover:text-[#F3F2EE]"
              }`}
            >
              All industries
            </button>
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                aria-pressed={industry === ind}
                onClick={() => setIndustry(ind)}
                className={`rounded-md border px-3 py-1 text-[12px] transition-colors ${
                  industry === ind
                    ? "border-[rgba(243,242,238,0.42)] bg-[#181818] text-[#F3F2EE]"
                    : "border-[rgba(243,242,238,0.1)] bg-[#111111] text-[rgba(243,242,238,0.62)] hover:text-[#F3F2EE]"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[rgba(243,242,238,0.12)] bg-[#090909] py-16 text-center text-[15px] text-[rgba(243,242,238,0.64)]">
            No provisional companies match your search or filters.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setIndustry("all");
                setOpportunity("all");
              }}
              className="text-[#4384F3] underline underline-offset-4 hover:text-[#F3F2EE]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Featured Spotlight Pair */}
            {featured.length > 0 && (
              <div className="grid gap-6 lg:grid-cols-2">
                {featured.map((company) => (
                  <article
                    key={company.id}
                    className="jf-panel-enter flex flex-col justify-between gap-6 rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#090909] p-6 transition-colors duration-[200ms] hover:border-[rgba(243,242,238,0.3)]"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <CompanyMark company={company} />
                          <div>
                            <h3 className="text-[20px] font-medium leading-6 tracking-[-0.02em] text-[#F3F2EE]">
                              {company.name}
                            </h3>
                            <p className="mt-0.5 text-[13px] text-[rgba(243,242,238,0.6)]">
                              {company.industry}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-sm border border-[rgba(243,242,238,0.12)] bg-[#111111] px-2 py-0.5 font-mono text-[10px] text-[#FABB05]">
                          {company.participationStatus.toUpperCase()}
                        </span>
                      </div>

                      <p className="text-[14px] leading-6 text-[rgba(243,242,238,0.68)]">
                        {company.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {company.opportunityCategories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-sm border border-[rgba(243,242,238,0.12)] bg-[#111111] px-2 py-0.5 text-[11px] text-[#F3F2EE]"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(243,242,238,0.08)] pt-4 text-[12px]">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[rgba(243,242,238,0.6)]">
                        <span className="tabular-nums font-mono text-[#F3F2EE]">
                          {company.boothLabel}
                        </span>
                        <span className="tabular-nums">
                          {company.participationTiming}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onLocateBooth(company.boothId)}
                          className="inline-flex items-center gap-1 font-medium text-[#F3F2EE] transition-colors hover:text-[#4384F3]"
                        >
                          <MapPinIcon className="h-3.5 w-3.5" />
                          <span>View booth</span>
                        </button>
                        <a
                          href={company.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${company.name} placeholder website`}
                          className="inline-flex items-center gap-1 text-[rgba(243,242,238,0.58)] hover:text-[#F3F2EE]"
                        >
                          <span>Site</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Editorial Hairline-Ruled Roster Ledger */}
            {roster.length > 0 && (
              <div className="divide-y divide-[rgba(243,242,238,0.1)] border-y border-[rgba(243,242,238,0.14)]">
                {roster.map((company) => (
                  <article
                    key={company.id}
                    className="jf-panel-enter grid gap-5 py-6 transition-colors hover:bg-[rgba(243,242,238,0.015)] lg:grid-cols-12 lg:items-center lg:gap-6"
                  >
                    <div className="flex items-center gap-3.5 lg:col-span-4">
                      <CompanyMark company={company} />
                      <div className="min-w-0">
                        <h3 className="truncate text-[17px] font-medium text-[#F3F2EE]">
                          {company.name}
                        </h3>
                        <p className="text-[12px] text-[rgba(243,242,238,0.58)]">
                          {company.industry} · {company.participationStatus}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 lg:col-span-5">
                      <p className="text-[13px] leading-5 text-[rgba(243,242,238,0.66)]">
                        {company.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {company.opportunityCategories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-sm border border-[rgba(243,242,238,0.1)] bg-[#090909] px-2 py-0.5 text-[11px] text-[rgba(243,242,238,0.78)]"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-3 lg:flex-col lg:items-end lg:gap-2">
                      <div className="lg:text-right">
                        <p className="tabular-nums font-mono text-[12px] font-medium text-[#F3F2EE]">
                          {company.boothLabel}
                        </p>
                        <p className="tabular-nums text-[11px] text-[rgba(243,242,238,0.52)]">
                          {company.participationTiming}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[12px]">
                        <button
                          type="button"
                          onClick={() => onLocateBooth(company.boothId)}
                          className="font-medium text-[#F3F2EE] hover:text-[#4384F3]"
                        >
                          View booth
                        </button>
                        <a
                          href={company.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[rgba(243,242,238,0.54)] hover:text-[#F3F2EE]"
                        >
                          <span>Site</span>
                          <ArrowUpRightIcon className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
