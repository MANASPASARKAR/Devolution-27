import Link from "next/link";
import { accentStyles, hackathonConfig } from "@/config/hackathon";
import { FaqAccordion } from "@/components/hackathon/FaqAccordion";
import { ArrowDownIcon, ArrowRightIcon, InfoIcon } from "@/components/ui/Icons";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

export default function HackathonPage() {
  const {
    event,
    about,
    highlights,
    tracksNotice,
    tracks,
    timelineNotice,
    timeline,
    guidelinesNotice,
    guidelines,
    prizesNotice,
    rewards,
    faqs,
    cta,
  } = hackathonConfig;

  return (
    <div className="bg-[#090909] text-[#F3F2EE]">
      {/* 1. Editorial Hero */}
      <section className="border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="max-w-4xl">
            {/* Single-line quiet status strip */}
            <p className="hk-reveal inline-flex items-center gap-2.5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FABB05]"
              />
              <span>
                {event.organizer}, {event.institution} · {event.statusBadge}
              </span>
            </p>

            {/* Primary Heading — headline-display */}
            <h1 className="hk-reveal hk-reveal-delay-1 mt-6 text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F2EE]">
              {event.title}
            </h1>

            {/* Subtitle & lead copy */}
            <p className="hk-reveal hk-reveal-delay-2 mt-5 max-w-[65ch] text-[20px] font-medium leading-7 tracking-[-0.015em] text-[#F3F2EE] md:text-[22px] md:leading-8">
              {event.subtitle}
            </p>
            <p className="hk-reveal hk-reveal-delay-2 mt-4 max-w-[65ch] text-[16px] leading-6 text-[rgba(243,242,238,0.62)] md:text-[18px] md:leading-7">
              {event.description}
            </p>

            {/* CTAs — DESIGN.md 8px radius, 48px height */}
            <div className="hk-reveal hk-reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/hackathon/register"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[16px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                Register now
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href="#about"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#090909] px-6 text-[16px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)] hover:bg-[#111111]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                Explore details
                <ArrowDownIcon className="h-4 w-4 text-[rgba(243,242,238,0.62)]" />
              </a>
            </div>
          </div>

          {/* Hairline-divided metadata row matching homepage stats rhythm */}
          <dl className="mt-14 grid grid-cols-2 border-y border-[rgba(243,242,238,0.16)] md:mt-20 md:grid-cols-4">
            {[
              { label: "Date", value: event.date },
              { label: "Duration", value: event.duration },
              { label: "Venue", value: event.venue },
              { label: "Team size", value: event.teamSizeSummary },
            ].map((meta, index) => (
              <div
                key={meta.label}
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
                  {meta.label}
                </dt>
                <dd className="tabular-nums text-[16px] font-medium leading-6 text-[#F3F2EE]">
                  {meta.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. About the Hackathon */}
      <section
        id="about"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                {about.eyebrow}
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3.5vw,2.25rem)] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE]">
                {about.heading}
              </h2>
            </div>

            <div className="max-w-[65ch] space-y-4 text-[16px] leading-6 text-[rgba(243,242,238,0.62)] md:text-[18px] md:leading-7">
              <p className="text-[#F3F2EE]">{about.lead}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Three concise pillars separated by subtle hairlines */}
          <div className="mt-14 grid gap-8 border-t border-[rgba(243,242,238,0.08)] pt-10 md:grid-cols-3 md:gap-10">
            {about.pillars.map((pillar) => {
              const accent = accentStyles[pillar.accent];
              return (
                <div key={pillar.number} className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                    />
                    <span className="tabular-nums text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#F3F2EE]">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Key Highlights — Surface #111111 band matching homepage Section 3 */}
      <section
        id="highlights"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.16)] bg-[#111111] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="mb-10 flex flex-col gap-2 md:mb-12 md:flex-row md:items-end md:justify-between">
            <h2 className="text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
              Key highlights
            </h2>
            <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              Mode: {event.mode} · Fee: {event.registrationFee}
            </p>
          </div>

          <div className="grid grid-cols-2 border-y border-[rgba(243,242,238,0.16)] md:grid-cols-4">
            {highlights.map((item, idx) => {
              const accent = accentStyles[item.accent];
              const borderClasses =
                idx === 0
                  ? "border-r border-b md:border-b-0 border-[rgba(243,242,238,0.08)]"
                  : idx === 1
                    ? "border-b md:border-b-0 md:border-r border-[rgba(243,242,238,0.08)]"
                    : idx === 2
                      ? "border-r border-[rgba(243,242,238,0.08)]"
                      : "";

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between gap-5 px-4 py-7 md:px-6 md:py-9 ${borderClasses}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                      />
                    </div>
                    <p className="tabular-nums text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#F3F2EE]">
                      {item.value}
                    </p>
                  </div>
                  <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Provisional Hackathon Tracks — DESIGN.md card shell + #181818 cavity */}
      <section
        id="tracks"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                Potential domains
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
                Hackathon tracks
              </h2>
            </div>

            <div className="flex max-w-md items-start gap-2.5 border-l border-[rgba(243,242,238,0.16)] pl-4 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FABB05]" />
              <p>{tracksNotice}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {tracks.map((track) => {
              const accent = accentStyles[track.accent];
              return (
                <article
                  key={track.id}
                  className="flex flex-col rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-3 transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)]"
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  {/* #181818 Dot-matrix inner cavity */}
                  <div className="hk-cavity-dots flex items-center justify-between gap-4 rounded-xl border border-[rgba(243,242,238,0.08)] px-5 py-4">
                    <span className="tabular-nums text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
                      Track {track.index}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(243,242,238,0.08)] bg-[#111111] px-2.5 py-1 text-[12px] leading-4 text-[#F3F2EE]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      {track.status}
                    </span>
                  </div>

                  {/* Editorial track body */}
                  <div className="flex flex-1 flex-col justify-between px-3 pb-3 pt-5">
                    <div>
                      <h3 className="text-[22px] font-medium leading-7 tracking-[-0.02em] text-[#F3F2EE]">
                        {track.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-5 text-[#F3F2EE]">
                        {track.tagline}
                      </p>
                      <p className="mt-3 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                        {track.description}
                      </p>
                    </div>

                    <ul
                      aria-label={`${track.title} focus areas`}
                      className="mt-6 flex flex-wrap gap-2 border-t border-[rgba(243,242,238,0.08)] pt-4"
                    >
                      {track.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-full border border-[rgba(243,242,238,0.08)] bg-[#090909] px-2.5 py-1 text-[12px] leading-4 text-[rgba(243,242,238,0.62)]"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Event Timeline — Horizontal hairline-divided editorial rows */}
      <section
        id="timeline"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                Schedule overview
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
                Event timeline
              </h2>
              <p className="mt-3 max-w-[65ch] text-[16px] leading-6 text-[rgba(243,242,238,0.62)]">
                {timelineNotice}
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(243,242,238,0.08)] bg-[#111111] px-2.5 py-1.5 text-[14px] leading-5 text-[#F3F2EE]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#4384F3]"
              />
              All dates currently TBA
            </span>
          </div>

          <ol className="mt-10 divide-y divide-[rgba(243,242,238,0.08)] border-y border-[rgba(243,242,238,0.16)]">
            {timeline.map((milestone) => {
              const accent = accentStyles[milestone.accent];
              return (
                <li
                  key={milestone.id}
                  className="grid gap-4 py-6 md:grid-cols-[160px_1fr_auto] md:items-start md:gap-8 md:py-7"
                >
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1">
                    <span className="tabular-nums text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                      Phase {milestone.step}
                    </span>
                    <span className="tabular-nums text-[14px] font-medium leading-5 text-[#F3F2EE]">
                      {milestone.date}
                    </span>
                  </div>

                  <div className="max-w-[65ch]">
                    <h3 className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#F3F2EE]">
                      {milestone.phase}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                      {milestone.description}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(243,242,238,0.08)] bg-[#111111] px-2.5 py-1 text-[12px] leading-4 text-[rgba(243,242,238,0.62)]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                    />
                    {milestone.isProvisional ? "Provisional" : "Confirmed"}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6. Eligibility & Rules */}
      <section
        id="rules"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.16)] bg-[#111111] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="max-w-2xl">
            <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              Framework
            </p>
            <h2 className="mt-2 text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
              Eligibility &amp; rules
            </h2>
            <p className="mt-3 max-w-[65ch] text-[16px] leading-6 text-[rgba(243,242,238,0.62)]">
              {guidelinesNotice}
            </p>
          </div>

          <div className="mt-12 grid gap-10 border-t border-[rgba(243,242,238,0.16)] pt-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
            {guidelines.map((group) => {
              const accent = accentStyles[group.accent];
              return (
                <section key={group.id} className="space-y-4">
                  <div className="flex items-start justify-between gap-4 border-b border-[rgba(243,242,238,0.08)] pb-3">
                    <h3 className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#F3F2EE]">
                      {group.title}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[rgba(243,242,238,0.08)] bg-[#090909] px-2.5 py-1 text-[12px] leading-4 text-[rgba(243,242,238,0.62)]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      {group.status}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[rgba(243,242,238,0.42)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Prizes & Rewards */}
      <section
        id="prizes"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                Recognition
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
                Prizes &amp; rewards
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              {prizesNotice}
            </p>
          </div>

          <div className="mt-10 divide-y divide-[rgba(243,242,238,0.08)] border-y border-[rgba(243,242,238,0.16)]">
            {rewards.map((reward) => {
              const accent = accentStyles[reward.accent];
              return (
                <div
                  key={reward.id}
                  className="grid gap-4 py-7 md:grid-cols-[180px_1fr_auto] md:items-baseline md:gap-8"
                >
                  <div className="inline-flex items-center gap-2 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                    />
                    <span>{reward.category}</span>
                  </div>

                  <div className="max-w-[65ch]">
                    <h3 className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#F3F2EE]">
                      {reward.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                      {reward.description}
                    </p>
                  </div>

                  <p className="tabular-nums text-[18px] font-medium leading-6 text-[#F3F2EE]">
                    {reward.amount}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section
        id="faq"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.16)] py-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                Common questions
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.16] tracking-[-0.025em] text-[#F3F2EE] md:text-[36px]">
                Frequently asked questions
              </h2>
              <p className="mt-3 max-w-[40ch] text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
                Quick clarity on eligibility, provisional tracks, team size, and
                registration preview status.
              </p>
            </div>

            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* 9. Final Registration CTA */}
      <section className="py-16 md:py-24">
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
                href="/hackathon/register"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[16px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                {cta.primaryLabel}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href="#rules"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#090909] px-6 text-[16px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)] hover:bg-[#111111]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                {cta.secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
