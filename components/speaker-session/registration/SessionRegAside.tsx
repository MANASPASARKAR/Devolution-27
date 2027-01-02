"use client";

import { useState } from "react";
import Image from "next/image";
import {
  getSessionBySlug,
  getSpeakersForSession,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { GDG_ACCENTS } from "@/config/site";
import { InfoIcon } from "@/components/ui/Icons";
import type { SessionRegStepNumber } from "./types";

interface SessionRegAsideProps {
  selectedSlug: string;
  currentStep: SessionRegStepNumber;
  isConfirmed: boolean;
}

export function SessionRegAside({
  selectedSlug,
  currentStep,
  isConfirmed,
}: SessionRegAsideProps) {
  const { registration } = SPEAKER_SESSION_CONFIG;
  const [imgFailed, setImgFailed] = useState(false);

  const session = getSessionBySlug(selectedSlug);
  const speakers = session ? getSpeakersForSession(session) : [];
  const stepMeta =
    registration.steps.find((s) => s.number === currentStep) ??
    registration.steps[0];
  const accentHex = session ? GDG_ACCENTS[session.accent].hex : "#4384F3";

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      {/* Compact Conference Pass Preview */}
      <div className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-2.5">
        <div className="ss-cavity-dots relative overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)] p-4">
          {!imgFailed && registration.media.sidePhoto.src && (
            <>
              <Image
                src={registration.media.sidePhoto.src}
                alt={registration.media.sidePhoto.alt}
                fill
                sizes="(min-width: 1024px) 330px, 100vw"
                onError={() => setImgFailed(true)}
                className="object-cover object-bottom opacity-[0.12] grayscale"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#111111]/45"
              />
            </>
          )}

          {/* Subtle acoustic arc corner motif */}
          <svg
            viewBox="0 0 240 120"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-24 w-48 opacity-35"
          >
            <path d="M80 120 A 110 110 0 0 1 240 20" stroke={accentHex} strokeWidth="1" />
            <path d="M120 120 A 75 75 0 0 1 240 50" stroke="rgba(243,242,238,0.22)" strokeWidth="1" />
          </svg>

          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.68)]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentHex }}
                />
                SESSION PASS
              </span>
              <span>{isConfirmed ? "DEMO READY" : `STEP 0${currentStep}/03`}</span>
            </div>

            {session ? (
              <div className="space-y-1.5">
                <p className="text-[16px] font-medium leading-5 text-[#F3F2EE]">
                  {session.title}
                </p>
                <p className="text-[12px] text-[rgba(243,242,238,0.68)]">
                  {speakers.map((s) => s.fullName).join(", ")}
                </p>
              </div>
            ) : (
              <p className="text-[14px] text-[rgba(243,242,238,0.56)]">
                Select a session in Step 01 to preview your conference pass.
              </p>
            )}
          </div>
        </div>

        <dl className="divide-y divide-[rgba(243,242,238,0.08)] px-2 pt-2 text-[13px]">
          {[
            { label: "Date", value: session?.date ?? SPEAKER_SESSION_CONFIG.identity.dateLabel },
            {
              label: "Timing",
              value: session
                ? `${session.startTime} – ${session.endTime}`
                : "Select session",
            },
            {
              label: "Duration",
              value: session?.duration ?? "—",
            },
            {
              label: "Venue",
              value: session?.venue ?? SPEAKER_SESSION_CONFIG.identity.venueLabel,
            },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-3 py-2.5"
            >
              <dt className="text-[rgba(243,242,238,0.56)]">{row.label}</dt>
              <dd className="tabular-nums text-right font-medium text-[#F3F2EE]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Contextual Guidance */}
      {!isConfirmed && (
        <div className="hidden rounded-2xl border border-[rgba(243,242,238,0.12)] bg-[#111111] p-5 lg:block">
          <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
            {stepMeta.code} · GUIDANCE
          </p>
          <ul className="mt-3 space-y-2.5">
            {stepMeta.guidance.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2 text-[13px] leading-5 text-[rgba(243,242,238,0.68)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4384F3]"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        role="note"
        className="flex items-start gap-2.5 border-l border-[#FABB05] bg-[#111111] px-4 py-3 text-[12px] leading-5 text-[rgba(243,242,238,0.66)]"
      >
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
        <p>
          In-memory preview only. No data is stored in cookies, localStorage,
          sessionStorage, or sent to any server.
        </p>
      </div>
    </aside>
  );
}
