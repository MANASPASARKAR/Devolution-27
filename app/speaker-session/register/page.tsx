import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { SITE_CONFIG } from "@/config/site";
import { SessionRegistrationWizard } from "@/components/speaker-session/registration/SessionRegistrationWizard";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Session Registration",
  description:
    "Three-step frontend preview for registering to attend a Devolution '27 Speaker Session. Generates a DEMO-SS preview pass with no backend persistence.",
};

function FallbackSkeleton() {
  return (
    <div
      aria-label="Loading session registration"
      className="grid gap-10 lg:grid-cols-[1fr_330px] lg:gap-12"
    >
      <div className="space-y-6">
        <div className="h-16 rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111]" />
        <div className="h-[420px] rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111]" />
      </div>
      <div className="h-[340px] rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111]" />
    </div>
  );
}

export default function SpeakerSessionRegisterPage() {
  const { identity, registration } = SPEAKER_SESSION_CONFIG;

  return (
    <div className="relative bg-[#090909] py-10 text-[#F3F2EE] md:py-14 lg:py-16">
      {/* Subtle acoustic wave header motif */}
      <svg
        viewBox="0 0 1440 180"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-[200px] w-full opacity-35"
      >
        <path
          d="M-40 100 C 260 20, 560 170, 900 90 S 1300 30, 1480 100"
          stroke="rgba(67,132,243,0.32)"
          strokeWidth="1.2"
        />
        <path
          d="M-40 130 C 300 70, 620 180, 940 120 S 1320 60, 1480 130"
          stroke="rgba(243,242,238,0.1)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(243,242,238,0.1)] pb-4">
          <Link
            href={SITE_CONFIG.routes.speakerSession}
            className="inline-flex items-center gap-2 text-[13px] text-[rgba(243,242,238,0.62)] transition-colors hover:text-[#F3F2EE]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to Speakers &amp; Sessions</span>
          </Link>

          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.58)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#FABB05]"
            />
            <span>{registration.availabilityLabel.toUpperCase()}</span>
          </p>
        </div>

        <div className="mt-7 max-w-2xl pb-8 md:mt-9 md:pb-10">
          <p className="inline-flex items-start gap-2 text-[13px] text-[rgba(243,242,238,0.62)] sm:items-center">
            <span
              aria-hidden="true"
              className="mt-1.5 inline-flex shrink-0 gap-1 sm:mt-0"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FABB05]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
            </span>
            <span>
              {identity.brandLine} · {registration.eyebrow}
            </span>
          </p>

          <h1 className="mt-3 text-[clamp(2.15rem,4.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#F3F2EE]">
            {registration.heading}
          </h1>

          <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[17px]">
            {registration.subtitle}
          </p>
        </div>

        <Suspense fallback={<FallbackSkeleton />}>
          <SessionRegistrationWizard />
        </Suspense>
      </div>
    </div>
  );
}
