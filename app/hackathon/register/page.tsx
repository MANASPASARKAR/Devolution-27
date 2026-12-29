import type { Metadata } from "next";
import Link from "next/link";
import { hackathonConfig } from "@/lib/hackathon-config";
import { AmbientBackdrop } from "@/components/hackathon/ambient-backdrop";
import { RegistrationForm } from "@/components/hackathon/registration-form";
import {
  ArrowLeftIcon,
  GoogleColorDots,
  InfoIcon,
} from "@/components/hackathon/icons";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Preview the Devolution '27 Hackathon team registration form. Frontend-only validation preview; official registration details are TBA.",
};

export default function HackathonRegisterPage() {
  const { event, registration } = hackathonConfig;

  return (
    <div className="relative overflow-hidden bg-[#08090B] pb-24 pt-12 text-white sm:pb-32 sm:pt-16">
      <AmbientBackdrop variant="subpage" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        {/* Back navigation */}
        <Link
          href="/hackathon"
          className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#111214]/80 px-4 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-white/25 hover:text-white"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          Back to Hackathon Details
        </Link>

        {/* Header */}
        <div className="mt-8 max-w-2xl">
          <div className="flex items-center gap-3">
            <GoogleColorDots />
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
              {event.brand} · {event.organizer}
            </p>
          </div>
          <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,3.75rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-white">
            Hackathon Registration
          </h1>
          <p className="mt-4 text-base leading-7 text-[#A1A1AA] sm:text-lg">
            Review the team details required for participation and test the
            client-side registration workflow.
          </p>
        </div>

        {/* Snapshot bar */}
        <dl className="mt-10 grid grid-cols-2 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.09] bg-[#111214]/85 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Date
            </dt>
            <dd className="mt-1 text-sm font-medium text-white">{event.date}</dd>
          </div>
          <div className="border-l border-white/[0.08] p-4 sm:border-l-0 sm:p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Venue
            </dt>
            <dd className="mt-1 text-sm font-medium text-white">{event.venue}</dd>
          </div>
          <div className="p-4 sm:p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Team Size
            </dt>
            <dd className="mt-1 text-sm font-medium text-white">
              {registration.minTeamSize}–{registration.maxTeamSize}{" "}
              <span className="text-xs font-normal text-[#A1A1AA]">
                (provisional)
              </span>
            </dd>
          </div>
          <div className="border-l border-white/[0.08] p-4 sm:border-l-0 sm:p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Fee
            </dt>
            <dd className="mt-1 text-sm font-medium text-white">
              {registration.registrationFee}
            </dd>
          </div>
        </dl>

        {/* Transparent frontend-only disclaimer */}
        <div
          role="note"
          className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#FBBC05]/30 bg-[#FBBC05]/[0.06] px-5 py-4 text-sm leading-6 text-[#E4E4E7]"
        >
          <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBC05]" />
          <div>
            <p className="font-medium text-white">
              Frontend-only preview — submissions are not active yet
            </p>
            <p className="mt-1 text-[#A1A1AA]">
              This form validates inputs locally in your browser. It does not
              create a registration, reserve a team slot, or store any personal
              information. Official registration opens once dates and rules are
              confirmed.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="mt-8">
          <RegistrationForm />
        </div>
      </div>
    </div>
  );
}
