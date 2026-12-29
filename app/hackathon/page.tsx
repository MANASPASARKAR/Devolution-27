import Link from "next/link";
import { accentStyles, hackathonConfig } from "@/lib/hackathon-config";
import { AmbientBackdrop } from "@/components/hackathon/ambient-backdrop";
import { FaqAccordion } from "@/components/hackathon/faq-accordion";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  GdgBracketMark,
  GoogleColorDots,
  InfoIcon,
} from "@/components/hackathon/icons";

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
    <div className="bg-[#08090B] text-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <AmbientBackdrop variant="hero" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:pt-28">
          <div className="max-w-4xl">
            {/* GDG on Campus + Devolution branding badge */}
            <div className="hk-reveal inline-flex flex-wrap items-center gap-3 rounded-full border border-white/[0.12] bg-[#111214]/90 px-4 py-2 backdrop-blur-sm">
              <GdgBracketMark className="h-3.5 w-6" />
              <span className="text-xs font-medium tracking-[0.02em] text-white sm:text-[13px]">
                {event.organizer}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                {event.institution}
              </span>
            </div>

            {/* Eyebrow */}
            <p className="hk-reveal hk-reveal-delay-1 mt-8 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA] sm:text-sm">
              {event.brand} <span className="mx-2 text-white/25">/</span>{" "}
              {event.edition}
            </p>

            {/* Primary Heading */}
            <h1 className="hk-reveal hk-reveal-delay-1 mt-4 text-[clamp(3.25rem,9vw,6.75rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-white">
              {event.title}
              <span className="ml-1 inline-block h-[0.14em] w-[0.14em] rounded-full bg-[#4285F4] align-baseline" />
            </h1>

            {/* Subtitle & Intro */}
            <p className="hk-reveal hk-reveal-delay-2 mt-6 max-w-2xl text-xl font-medium tracking-[-0.02em] text-[#E4E4E7] sm:text-2xl">
              {event.subtitle}
            </p>
            <p className="hk-reveal hk-reveal-delay-2 mt-4 max-w-2xl text-base leading-7 text-[#A1A1AA] sm:text-lg sm:leading-8">
              {event.description}
            </p>

            {/* CTAs */}
            <div className="hk-reveal hk-reveal-delay-3 mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/hackathon/register"
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white px-7 text-sm font-semibold text-[#08090B] transition-all hover:bg-[#E4E4E7] sm:h-13 sm:text-[15px]"
              >
                Register Now
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#about"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-[#111214]/70 px-7 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.06] sm:h-13 sm:text-[15px]"
              >
                Explore Details
                <ArrowDownIcon className="h-4 w-4 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-white" />
              </a>
            </div>

            {/* Status line */}
            <p className="hk-reveal hk-reveal-delay-3 mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#FBBC05]"
              />
              {event.statusBadge}
            </p>
          </div>

          {/* Compact event metadata strip */}
          <dl className="mt-14 grid grid-cols-2 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:mt-20 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                Date
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white sm:text-base">
                {event.date}
              </dd>
            </div>
            <div className="py-5 pl-4 sm:pl-6 lg:px-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                Duration
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white sm:text-base">
                {event.duration}
              </dd>
            </div>
            <div className="py-5 pr-4 lg:px-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                Venue
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white sm:text-base">
                {event.venue}
              </dd>
            </div>
            <div className="py-5 pl-4 sm:pl-6 lg:px-6 lg:last:pr-0">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                Team Size
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white sm:text-base">
                {event.teamSizeSummary}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. ABOUT THE HACKATHON */}
      <section
        id="about"
        className="hk-section-anchor border-b border-white/[0.08] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <div className="flex items-center gap-3">
                <GoogleColorDots />
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                  {about.eyebrow}
                </p>
              </div>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                {about.heading}
              </h2>
            </div>

            <div className="space-y-5 pt-1 text-base leading-7 text-[#A1A1AA] sm:text-[17px] sm:leading-8">
              <p className="text-[#E4E4E7]">{about.lead}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Three concise pillars separated by subtle hairlines */}
          <div className="mt-16 grid gap-8 border-t border-white/[0.08] pt-10 md:grid-cols-3 md:gap-10">
            {about.pillars.map((pillar) => {
              const accent = accentStyles[pillar.accent];
              return (
                <div key={pillar.number} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-xs ${accent.text}`}>
                      {pillar.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-white/[0.08]"
                    />
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-6 text-[#A1A1AA] sm:text-[15px]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. EVENT HIGHLIGHTS */}
      <section
        id="highlights"
        className="hk-section-anchor border-b border-white/[0.08] bg-[#111214]/45 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Event Snapshot
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold tracking-[-0.03em] text-white">
                Key Highlights
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#A1A1AA]">
              Mode: {event.mode} <span className="mx-2 text-white/20">·</span>{" "}
              Fee: {event.registrationFee}
            </p>
          </div>

          <div className="mt-10 grid overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111214] sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, idx) => {
              const accent = accentStyles[item.accent];
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between p-6 sm:p-7 ${
                    idx > 0 ? "border-t border-white/[0.08]" : ""
                  } ${
                    idx % 2 === 1 ? "sm:border-l sm:border-white/[0.08]" : ""
                  } ${
                    idx >= 2 ? "lg:border-t-0" : "sm:border-t-0"
                  } ${idx > 0 ? "lg:border-l lg:border-white/[0.08]" : ""}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${accent.dot}`}
                      />
                    </div>
                    <p className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-[2.15rem]">
                      {item.value}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HACKATHON TRACKS */}
      <section
        id="tracks"
        className="hk-section-anchor border-b border-white/[0.08] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Potential Domains
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                Hackathon Tracks
              </h2>
            </div>

            <div className="flex max-w-md items-start gap-3 rounded-xl border border-[#FBBC05]/25 bg-[#FBBC05]/[0.06] px-4 py-3 text-xs leading-5 text-[#E4E4E7]">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBC05]" />
              <p>{tracksNotice}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {tracks.map((track) => {
              const accent = accentStyles[track.accent];
              return (
                <article
                  key={track.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111214] p-7 transition-colors duration-200 hover:border-white/[0.18] sm:p-8"
                >
                  {/* Subtle top accent bar */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-7 top-0 h-px opacity-80 transition-opacity group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${accent.hex}, transparent 80%)`,
                    }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`font-mono text-xs tracking-[0.12em] ${accent.text}`}
                      >
                        TRACK {track.index}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${accent.border} ${accent.bgSoft} text-white`}
                      >
                        {track.status}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-white">
                      {track.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#D4D4D8]">
                      {track.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-[#A1A1AA] sm:text-[15px] sm:leading-7">
                      {track.description}
                    </p>
                  </div>

                  <ul
                    aria-label={`${track.title} focus areas`}
                    className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5"
                  >
                    {track.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-full border border-white/[0.09] bg-[#08090B] px-3 py-1 font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EVENT TIMELINE */}
      <section
        id="timeline"
        className="hk-section-anchor border-b border-white/[0.08] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Schedule Overview
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                Event Timeline
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#A1A1AA] sm:text-[15px] sm:leading-7">
                {timelineNotice}
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#111214] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#4285F4]"
                />
                All dates currently TBA
              </div>
            </div>

            <ol className="relative space-y-0">
              {/* Vertical rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-[15px] top-6 w-px bg-white/[0.1]"
              />

              {timeline.map((milestone, index) => {
                const accent = accentStyles[milestone.accent];
                const isLast = index === timeline.length - 1;
                return (
                  <li
                    key={milestone.id}
                    className={`relative pl-12 ${isLast ? "" : "pb-10"}`}
                  >
                    {/* Node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-[#08090B]"
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
                    </span>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#111214]/80 p-6 transition-colors hover:border-white/[0.15]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`font-mono text-xs ${accent.text}`}>
                          PHASE {milestone.step}
                        </span>
                        <span className="rounded-full border border-white/[0.1] bg-[#08090B] px-3 py-1 font-mono text-[11px] text-[#E4E4E7]">
                          {milestone.date}
                        </span>
                      </div>
                      <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-white">
                        {milestone.phase}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                        {milestone.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. ELIGIBILITY AND RULES */}
      <section
        id="rules"
        className="hk-section-anchor border-b border-white/[0.08] bg-[#111214]/35 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
              Framework
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
              Eligibility &amp; Rules
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#A1A1AA] sm:text-[15px] sm:leading-7">
              {guidelinesNotice}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {guidelines.map((group) => {
              const accent = accentStyles[group.accent];
              return (
                <section
                  key={group.id}
                  className="rounded-2xl border border-white/[0.09] bg-[#08090B] p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-white sm:text-xl">
                      {group.title}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${accent.border} ${accent.text}`}
                    >
                      {group.status}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-6 text-[#A1A1AA]"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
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

      {/* 7. PRIZES AND REWARDS */}
      <section
        id="prizes"
        className="hk-section-anchor border-b border-white/[0.08] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Recognition
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                Prizes &amp; Rewards
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#A1A1AA]">
              {prizesNotice}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {rewards.map((reward, index) => {
              const accent = accentStyles[reward.accent];
              const isPrimary = index === 0;
              return (
                <div
                  key={reward.id}
                  className={`relative overflow-hidden rounded-2xl border p-7 sm:p-8 ${
                    isPrimary
                      ? "border-[#FBBC05]/30 bg-[#111214] sm:col-span-2"
                      : "border-white/[0.09] bg-[#111214]"
                  }`}
                >
                  {isPrimary && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#FBBC05]/[0.09] blur-3xl"
                    />
                  )}
                  <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-xl">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] ${accent.text}`}
                      >
                        {reward.category}
                      </span>
                      <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                        {reward.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#A1A1AA]">
                        {reward.description}
                      </p>
                    </div>
                    <p
                      className={`shrink-0 font-mono font-semibold tracking-[-0.02em] text-white ${
                        isPrimary ? "text-3xl sm:text-4xl" : "text-lg"
                      }`}
                    >
                      {reward.amount}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section
        id="faq"
        className="hk-section-anchor border-b border-white/[0.08] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                Common Questions
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-white">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
                Quick clarity on eligibility, provisional tracks, team size, and
                registration preview status.
              </p>
            </div>

            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* 9. FINAL REGISTRATION CTA */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="hk-orb hk-orb-blue -bottom-40 left-1/4 h-[380px] w-[380px] opacity-60" />
          <div className="hk-orb hk-orb-green -bottom-40 right-1/4 h-[340px] w-[340px] opacity-45" />
        </div>

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <GoogleColorDots className="justify-center" />
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
            {cta.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(2.25rem,5.2vw,3.85rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
            {cta.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#A1A1AA] sm:text-lg">
            {cta.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/hackathon/register"
              className="group inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 text-[15px] font-semibold text-[#08090B] transition-all hover:bg-[#E4E4E7] sm:w-auto"
            >
              {cta.primaryLabel}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#rules"
              className="inline-flex h-13 w-full items-center justify-center rounded-full border border-white/[0.16] bg-[#111214]/80 px-8 text-[15px] font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.06] sm:w-auto"
            >
              {cta.secondaryLabel}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
