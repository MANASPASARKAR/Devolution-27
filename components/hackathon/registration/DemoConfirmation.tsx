"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { SITE_CONFIG } from "@/config/site";
import { ArrowRightIcon, CheckIcon, InfoIcon } from "@/components/ui/Icons";
import type { DemoConfirmationRecord } from "./types";

interface DemoConfirmationProps {
  record: DemoConfirmationRecord;
  onRestart: () => void;
}

/**
 * Polished frontend-only confirmation screen featuring an animated SVG
 * checkmark ring, DEMO-HK-XXXX identifier, copy button, and clear disclaimer.
 */
export function DemoConfirmation({ record, onRestart }: DemoConfirmationProps) {
  const { tracks, registration } = hackathonConfig;
  const { confirmation } = registration;
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const track = tracks.find((t) => t.id === record.trackId);
  const trackAccent = track ? accentStyles[track.accent] : null;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(record.demoId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="hk-step-enter rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-6 sm:p-8 md:p-10">
      {/* Animated SVG Verification Mark */}
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <svg
          viewBox="0 0 64 64"
          width="64"
          height="64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="rgba(243,242,238,0.12)"
            strokeWidth="2"
          />
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="#4384F3"
            strokeWidth="2"
            strokeLinecap="round"
            className="hk-confirm-ring"
          />
          <path
            d="M21 33.5 28.5 41 44 24.5"
            stroke="#F3F2EE"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="hk-confirm-mark"
          />
        </svg>

        <div>
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#4384F3]">
            {confirmation.eyebrow.toUpperCase()}
          </p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-1.5 text-[clamp(1.65rem,3vw,2.25rem)] font-medium leading-tight tracking-[-0.03em] text-[#F3F2EE] focus:outline-none"
          >
            {confirmation.title}
          </h2>
          <p className="mt-2 max-w-[54ch] text-[15px] leading-6 text-[rgba(243,242,238,0.68)]">
            {confirmation.description}
          </p>
        </div>
      </div>

      {/* Prominent Demo ID Readout */}
      <div className="hk-cavity-dots mt-8 flex flex-col gap-4 rounded-xl border border-[rgba(243,242,238,0.12)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.08em] text-[rgba(243,242,238,0.52)]">
            DEMO REGISTRATION ID (NOT AN OFFICIAL TICKET)
          </p>
          <p
            data-testid="demo-registration-id"
            className="mt-1.5 tabular-nums font-mono text-[clamp(1.65rem,4vw,2.35rem)] font-medium tracking-[0.06em] text-[#F3F2EE]"
          >
            {record.demoId}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.22)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.4)] hover:bg-[#111111]"
        >
          {copied ? (
            <>
              <CheckIcon className="h-4 w-4 text-[#236232]" />
              <span>{confirmation.copiedLabel}</span>
            </>
          ) : (
            <span>{confirmation.copyLabel}</span>
          )}
        </button>
      </div>

      {/* Summary Ledger */}
      <dl className="mt-6 grid gap-4 border-y border-[rgba(243,242,238,0.12)] py-5 sm:grid-cols-3">
        <div>
          <dt className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.48)]">
            TEAM NAME
          </dt>
          <dd className="mt-1 text-[15px] font-medium text-[#F3F2EE]">
            {record.teamName}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.48)]">
            SELECTED TRACK
          </dt>
          <dd className="mt-1 inline-flex items-center gap-2 text-[15px] font-medium text-[#F3F2EE]">
            {trackAccent && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: trackAccent.hex }}
              />
            )}
            <span>{record.trackTitle}</span>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.48)]">
            TEAM SIZE
          </dt>
          <dd className="mt-1 tabular-nums text-[15px] font-medium text-[#F3F2EE]">
            {record.teamSize} {record.teamSize === 1 ? "member" : "members"}
          </dd>
        </div>
      </dl>

      {/* Non-Persisted Disclaimer */}
      <div
        role="note"
        className="mt-6 flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.74)]"
      >
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
        <p>{confirmation.disclaimer}</p>
      </div>

      {/* Navigation Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link
          href={SITE_CONFIG.routes.hackathon}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors hover:bg-[rgba(243,242,238,0.88)]"
        >
          <span>{confirmation.returnHackathonLabel}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link
          href={SITE_CONFIG.routes.home}
          className="inline-flex h-11 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-6 text-[14px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)]"
        >
          {confirmation.returnHomeLabel}
        </Link>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex h-11 items-center justify-center px-3 text-[13px] text-[rgba(243,242,238,0.62)] transition-colors hover:text-[#F3F2EE] sm:ml-auto"
        >
          {confirmation.restartLabel}
        </button>
      </div>
    </div>
  );
}
