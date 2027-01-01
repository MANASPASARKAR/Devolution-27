import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { hackathonConfig } from "@/config/hackathon";
import { SITE_CONFIG } from "@/config/site";
import { RegistrationWizard } from "@/components/hackathon/registration/RegistrationWizard";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Four-step frontend registration preview for the Devolution '27 Hackathon. Validates team details locally and generates a DEMO-HK preview ID with no backend persistence.",
};

function WizardFallback() {
  return (
    <div
      aria-label="Loading registration wizard"
      className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12"
    >
      <div className="space-y-6">
        <div className="h-16 rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111]" />
        <div className="h-[440px] rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111]" />
      </div>
      <div className="h-[380px] rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111]" />
    </div>
  );
}

export default function HackathonRegisterPage() {
  const { event, registration } = hackathonConfig;

  return (
    <div className="relative bg-[#090909] py-10 text-[#F3F2EE] md:py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="hk-blueprint-grid pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
        {/* Top Back Link & Status Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(243,242,238,0.10)] pb-4">
          <Link
            href={SITE_CONFIG.routes.hackathon}
            className="inline-flex items-center gap-2 text-[13px] leading-5 text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to Hackathon details</span>
          </Link>

          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.58)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#FABB05]"
            />
            <span>{registration.availabilityLabel.toUpperCase()}</span>
          </p>
        </div>

        {/* Editorial Header */}
        <div className="mt-7 max-w-2xl pb-8 md:mt-9 md:pb-10">
          <p className="inline-flex items-start gap-2 text-[13px] text-[rgba(243,242,238,0.62)] sm:items-center">
            <span aria-hidden="true" className="mt-1.5 inline-flex shrink-0 gap-1 sm:mt-0">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4384F3]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FABB05]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#236232]" />
            </span>
            <span>
              {event.brand} · {event.title} · {registration.eyebrow}
            </span>
          </p>

          <h1 className="mt-3 text-[clamp(2.15rem,4.6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#F3F2EE]">
            {registration.heading}
          </h1>

          <p className="mt-3 max-w-[58ch] text-[15px] leading-6 text-[rgba(243,242,238,0.64)] md:text-[17px] md:leading-7">
            {registration.subtitle}
          </p>
        </div>

        {/* Multi-Step Registration Wizard wrapped in Suspense for ?track= query */}
        <Suspense fallback={<WizardFallback />}>
          <RegistrationWizard />
        </Suspense>
      </div>
    </div>
  );
}
