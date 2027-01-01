import Link from "next/link";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { SpeakerDirectory } from "@/components/speaker-session/SpeakerDirectory";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ArrowRightIcon, InfoIcon } from "@/components/ui/Icons";

export default function SpeakerSessionPage() {
  const {
    showProvisionalNotice,
    event,
    heroMetadata,
    lineupNotice,
    directorySection,
    upcomingRoutesNote,
    cta,
  } = SPEAKER_SESSION_CONFIG;

  return (
    <div className="bg-[#090909] text-[#F3F2EE]">
      {/* 1. Editorial Hero & 2. Metadata Strip */}
      <section className="border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="max-w-4xl">
            <div className="ss-reveal flex flex-wrap items-center gap-3">
              <StatusBadge label={event.statusBadge} muted />
              <span className="text-[13px] leading-5 text-[rgba(243,242,238,0.62)]">
                {event.organizer} · {event.institution}
              </span>
            </div>

            <h1 className="ss-reveal ss-reveal-delay-1 mt-6 text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F2EE]">
              {event.title}
            </h1>

            <p className="ss-reveal ss-reveal-delay-2 mt-5 max-w-[65ch] text-[20px] font-medium leading-7 tracking-[-0.015em] text-[#F3F2EE] md:text-[22px] md:leading-8">
              {event.subtitle}
            </p>
            <p className="ss-reveal ss-reveal-delay-2 mt-4 max-w-[65ch] text-[16px] leading-6 text-[rgba(243,242,238,0.62)] md:text-[18px] md:leading-7">
              {event.description}
            </p>
          </div>

          <dl className="ss-reveal ss-reveal-delay-3 mt-14 grid grid-cols-2 border-y border-[rgba(243,242,238,0.16)] md:mt-20 md:grid-cols-4">
            {heroMetadata.map((item, index) => (
              <div
                key={item.label}
                className={`flex flex-col gap-1.5 py-6 md:px-6 md:py-7 ${
                  index === 0
                    ? "border-b border-r border-[rgba(243,242,238,0.08)] pr-4 md:border-b-0 md:pl-0"
                    : index === 1
                      ? "border-b border-[rgba(243,242,238,0.08)] pl-4 md:border-b-0 md:border-r"
                      : index === 2
                        ? "border-r border-[rgba(243,242,238,0.08)] pr-4"
                        : "pl-4"
                }`}
              >
                <dt className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                  {item.label}
                </dt>
                <dd className="tabular-nums text-[16px] font-medium leading-6 text-[#F3F2EE]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Provisional Notice & 4. Directory */}
      <section
        id="lineup"
        className="dg-section-anchor border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          {showProvisionalNotice && (
            <div
              role="note"
              className="mb-12 flex items-start gap-3 border border-[rgba(243,242,238,0.16)] border-l-[rgba(243,242,238,0.48)] bg-[#111111] px-4 py-3.5 text-[14px] leading-5 text-[rgba(243,242,238,0.72)] md:mb-14"
            >
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[rgba(243,242,238,0.62)]" />
              <p className="max-w-[75ch]">{lineupNotice}</p>
            </div>
          )}

          <div className="mb-10 max-w-2xl md:mb-12">
            <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              {directorySection.eyebrow}
            </p>
            <h2 className="mt-2 text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
              {directorySection.heading}
            </h2>
            <p className="mt-3 max-w-[65ch] text-[16px] leading-6 text-[rgba(243,242,238,0.62)]">
              {directorySection.description}
            </p>
          </div>

          <SpeakerDirectory />

          <p className="mt-10 border-t border-[rgba(243,242,238,0.08)] pt-6 text-[13px] leading-5 text-[rgba(243,242,238,0.56)]">
            {upcomingRoutesNote}
          </p>
        </div>
      </section>

      {/* 5. Bottom CTA Band */}
      <section className="bg-[#111111] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                {cta.eyebrow}
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F2EE]">
                {cta.heading}
              </h2>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-6 text-[rgba(243,242,238,0.62)] md:text-[18px] md:leading-7">
                {cta.description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={cta.primaryHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[16px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)]"
                style={{ transitionTimingFunction: "var(--ease-master)" }}
              >
                {cta.primaryLabel}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href={cta.secondaryHref}
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#090909] px-6 text-[16px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)] hover:bg-[#111111]"
                style={{ transitionTimingFunction: "var(--ease-master)" }}
              >
                {cta.secondaryLabel}
              </Link>
            </div>
          </div>

          <p className="mt-10 border-t border-[rgba(243,242,238,0.08)] pt-6 text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.56)]">
            {cta.footnote}
          </p>
        </div>
      </section>
    </div>
  );
}
