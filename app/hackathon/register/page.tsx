import type { Metadata } from "next";
import Link from "next/link";
import { hackathonConfig } from "@/config/hackathon";
import { RegistrationForm } from "@/components/hackathon/RegistrationForm";
import { ArrowLeftIcon, InfoIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Preview the Devolution '27 Hackathon team registration form. Frontend-only validation preview; official registration details are TBA.",
};

export default function HackathonRegisterPage() {
  const { event, registration } = hackathonConfig;

  return (
    <div className="bg-[#090909] py-12 text-[#F3F2EE] md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Back tertiary link */}
        <Link
          href="/hackathon"
          className="inline-flex items-center gap-2 text-[14px] leading-5 text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE]"
          style={{ transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)" }}
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Hackathon details
        </Link>

        {/* Page header */}
        <div className="mt-8 max-w-2xl pb-10 md:pb-12">
          <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
            {event.brand} · {event.organizer}
          </p>
          <h1 className="mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F2EE]">
            Hackathon registration
          </h1>
          <p className="mt-4 max-w-[60ch] text-[16px] leading-6 text-[rgba(243,242,238,0.62)] md:text-[18px] md:leading-7">
            Review the team details required for participation and test the
            client-side registration workflow.
          </p>
        </div>

        {/* 2-column layout: form left + sticky snapshot rail right on desktop */}
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-14">
          <div className="order-2 lg:order-1">
            <RegistrationForm />
          </div>

          <aside className="order-1 space-y-6 lg:sticky lg:top-24 lg:order-2">
            {/* Event snapshot card (#111111 shell + #181818 dot-matrix header) */}
            <div className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-3">
              <div className="hk-cavity-dots flex items-center justify-between rounded-xl border border-[rgba(243,242,238,0.08)] px-4 py-3">
                <span className="text-[14px] font-medium text-[#F3F2EE]">
                  Event snapshot
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[rgba(243,242,238,0.62)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#FABB05]"
                  />
                  TBA
                </span>
              </div>

              <dl className="divide-y divide-[rgba(243,242,238,0.08)] px-2 pt-2">
                {[
                  { label: "Date", value: event.date },
                  { label: "Venue", value: event.venue },
                  {
                    label: "Team size",
                    value: `${registration.minTeamSize}–${registration.maxTeamSize} (provisional)`,
                  },
                  { label: "Fee", value: registration.registrationFee },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 py-3"
                  >
                    <dt className="text-[14px] text-[rgba(243,242,238,0.62)]">
                      {item.label}
                    </dt>
                    <dd className="tabular-nums text-right text-[14px] font-medium text-[#F3F2EE]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Transparent frontend-only disclaimer */}
            <div
              role="note"
              className="border-l border-[#FABB05] bg-[#111111] p-4 text-[14px] leading-5"
            >
              <div className="flex items-start gap-2.5">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
                <div className="space-y-1.5">
                  <p className="font-medium text-[#F3F2EE]">
                    Frontend-only preview
                  </p>
                  <p className="text-[rgba(243,242,238,0.62)]">
                    This form validates inputs locally in your browser. It does
                    not submit a registration, reserve a team slot, or store any
                    personal information.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
