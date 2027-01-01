"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { SITE_CONFIG } from "@/config/site";
import { ArrowRightIcon, CheckIcon, InfoIcon } from "@/components/ui/Icons";
import type { SessionDemoConfirmation } from "./types";

interface SessionDemoConfirmationProps {
  record: SessionDemoConfirmation;
  onRestart: () => void;
}

export function SessionDemoConfirmationView({
  record,
  onRestart,
}: SessionDemoConfirmationProps) {
  const { confirmation } = SPEAKER_SESSION_CONFIG.registration;
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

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
    <div className="ss-panel-enter rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-6 sm:p-8 md:p-10">
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        {/* Acoustic Ring Checkmark */}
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
            r="30"
            stroke="rgba(67,132,243,0.18)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <circle
            cx="32"
            cy="32"
            r="25"
            stroke="rgba(243,242,238,0.12)"
            strokeWidth="2"
          />
          <circle
            cx="32"
            cy="32"
            r="25"
            stroke="#4384F3"
            strokeWidth="2"
            strokeLinecap="round"
            className="ss-confirm-ring"
          />
          <path
            d="M22 33 29 40 43 24"
            stroke="#F3F2EE"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ss-confirm-mark"
          />
        </svg>

        <div>
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#4384F3]">
            {confirmation.eyebrow.toUpperCase()}
          </p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-1.5 text-[clamp(1.65rem,3vw,2.2rem)] font-medium leading-tight tracking-[-0.03em] text-[#F3F2EE] focus:outline-none"
          >
            {confirmation.title}
          </h2>
          <p className="mt-2 max-w-[54ch] text-[15px] leading-6 text-[rgba(243,242,238,0.68)]">
            {confirmation.description}
          </p>
        </div>
      </div>

      {/* Demo Pass Ticket Box */}
      <div className="ss-cavity-dots mt-8 flex flex-col gap-4 rounded-xl border border-[rgba(243,242,238,0.14)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.08em] text-[rgba(243,242,238,0.52)]">
            DEMO REGISTRATION ID (NOT AN OFFICIAL SEAT)
          </p>
          <p
            data-testid="demo-session-id"
            className="mt-1.5 tabular-nums font-mono text-[clamp(1.65rem,4vw,2.3rem)] font-medium tracking-[0.06em] text-[#F3F2EE]"
          >
            {record.demoId}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.22)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.4)]"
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

      {/* Summary Grid */}
      <dl className="mt-6 grid gap-4 border-y border-[rgba(243,242,238,0.12)] py-5 text-[14px] sm:grid-cols-2">
        <div>
          <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.48)]">
            PARTICIPANT
          </dt>
          <dd className="mt-1 font-medium text-[#F3F2EE]">
            {record.participantName}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.48)]">
            SESSION
          </dt>
          <dd className="mt-1 font-medium text-[#F3F2EE]">
            {record.sessionTitle}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.48)]">
            SPEAKER(S)
          </dt>
          <dd className="mt-1 text-[rgba(243,242,238,0.82)]">
            {record.speakerNames.join(", ")}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.48)]">
            DATE &amp; TIMING
          </dt>
          <dd className="mt-1 tabular-nums text-[rgba(243,242,238,0.82)]">
            {record.date} · {record.timeRange} ({record.duration})
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-mono text-[10px] text-[rgba(243,242,238,0.48)]">
            VENUE
          </dt>
          <dd className="mt-1 text-[rgba(243,242,238,0.82)]">{record.venue}</dd>
        </div>
      </dl>

      <div
        role="note"
        className="mt-6 flex items-start gap-2.5 border-l-2 border-[#FABB05] bg-[#090909] px-4 py-3 text-[13px] leading-5 text-[rgba(243,242,238,0.74)]"
      >
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
        <p>{confirmation.disclaimer}</p>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link
          href={`/speaker-session/${record.sessionSlug}`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-5 text-[14px] font-medium text-[#090909] hover:bg-[rgba(243,242,238,0.88)]"
        >
          <span>{confirmation.viewSessionLabel}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link
          href={`${SITE_CONFIG.routes.speakerSession}#sessions`}
          className="inline-flex h-11 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] hover:border-[rgba(243,242,238,0.34)]"
        >
          {confirmation.browseSessionsLabel}
        </Link>
        <Link
          href={SITE_CONFIG.routes.home}
          className="inline-flex h-11 items-center justify-center px-3 text-[13px] text-[rgba(243,242,238,0.68)] hover:text-[#F3F2EE]"
        >
          {confirmation.homeLabel}
        </Link>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex h-11 items-center justify-center px-3 text-[13px] text-[#4384F3] hover:text-[#F3F2EE] sm:ml-auto"
        >
          {confirmation.restartLabel}
        </button>
      </div>
    </div>
  );
}
