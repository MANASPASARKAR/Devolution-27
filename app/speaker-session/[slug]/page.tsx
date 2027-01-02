import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllSpeakerSessionSlugs,
  getSessionBySlug,
  getSessionsForSpeaker,
  getSpeakerBySlug,
  getSpeakersForSession,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { GDG_ACCENTS, SITE_CONFIG } from "@/config/site";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  GitHubIcon,
  InfoIcon,
  LinkedInIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { SpeakerPortrait } from "@/components/speaker-session/SpeakerPortrait";

export function generateStaticParams() {
  return getAllSpeakerSessionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const session = getSessionBySlug(slug);
  if (session) {
    return {
      title: session.title,
      description: session.shortDescription,
    };
  }
  const speaker = getSpeakerBySlug(slug);
  if (speaker) {
    return {
      title: speaker.fullName,
      description: speaker.shortBio,
    };
  }
  return {
    title: "Not found",
    robots: { index: false, follow: false },
  };
}

function DetailSkeleton() {
  return (
    <div
      aria-label="Loading details"
      className="mt-8 min-h-[82vh] space-y-10"
    >
      <div className="space-y-4 border-b border-[rgba(243,242,238,0.14)] pb-10">
        <div className="h-5 w-48 rounded-full bg-[#111111]" />
        <div className="h-12 w-3/4 rounded-lg bg-[#111111]" />
        <div className="h-6 w-2/3 rounded bg-[#111111]" />
      </div>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <div className="h-64 rounded-2xl border border-[rgba(243,242,238,0.08)] bg-[#111111]" />
          <div className="h-44 rounded-2xl border border-[rgba(243,242,238,0.08)] bg-[#111111]" />
        </div>
        <div className="h-80 rounded-2xl border border-[rgba(243,242,238,0.08)] bg-[#111111] lg:col-span-4" />
      </div>
    </div>
  );
}

/**
 * Synchronous App Shell wrapper keeping `params` un-awaited above `<Suspense>`
 * so Next.js 16 Partial Prefetching reuses one instant shell across every slug.
 */
export default function SpeakerOrSessionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-[88vh] bg-[#090909] py-10 text-[#F3F2EE] md:py-14 lg:py-16">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-6 md:px-8">
        <Link
          href={SITE_CONFIG.routes.speakerSession}
          className="inline-flex items-center gap-2 text-[13px] text-[rgba(243,242,238,0.62)] transition-colors hover:text-[#F3F2EE]"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Return to Speakers &amp; Sessions</span>
        </Link>

        <Suspense fallback={<DetailSkeleton />}>
          <DetailContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}

async function DetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = getSessionBySlug(slug);
  const speaker = session ? undefined : getSpeakerBySlug(slug);

  if (!session && !speaker) {
    notFound();
  }

  /* ── Session Detail View ── */
  if (session) {
    const speakers = getSpeakersForSession(session);
    const accentHex = GDG_ACCENTS[session.accent].hex;
    const relatedSessions = SPEAKER_SESSION_CONFIG.sessions
      .filter((s) => s.id !== session.id)
      .slice(0, 3);

    return (
      <>
          {/* Header */}
          <header className="mt-8 border-b border-[rgba(243,242,238,0.14)] pb-10">
            <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[rgba(243,242,238,0.68)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentHex }}
                />
                {session.code} · {session.format.toUpperCase()}
              </span>
              <span className="rounded-full border border-[rgba(243,242,238,0.12)] bg-[#111111] px-2.5 py-0.5 text-[11px] text-[#F3F2EE]">
                {session.category}
              </span>
              <span className="rounded-full border border-[rgba(243,242,238,0.1)] bg-[#111111] px-2.5 py-0.5 font-mono text-[10px] text-[#FABB05]">
                PROVISIONAL
              </span>
            </div>

            <h1 className="mt-4 max-w-[24ch] text-[clamp(2rem,4.4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#F3F2EE]">
              {session.title}
            </h1>

            <p className="mt-4 max-w-[62ch] text-[17px] leading-7 text-[rgba(243,242,238,0.68)]">
              {session.shortDescription}
            </p>

            {/* Metadata Strip */}
            <dl className="mt-7 grid gap-4 border-t border-[rgba(243,242,238,0.1)] pt-6 text-[13px] sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-[rgba(243,242,238,0.5)]" />
                <div>
                  <dt className="text-[rgba(243,242,238,0.5)]">Date</dt>
                  <dd className="mt-0.5 font-medium text-[#F3F2EE]">
                    {session.date}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[rgba(243,242,238,0.5)]" />
                <div>
                  <dt className="text-[rgba(243,242,238,0.5)]">Time &amp; duration</dt>
                  <dd className="mt-0.5 tabular-nums font-medium text-[#F3F2EE]">
                    {session.startTime} – {session.endTime} ({session.duration})
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[rgba(243,242,238,0.5)]" />
                <div>
                  <dt className="text-[rgba(243,242,238,0.5)]">Venue</dt>
                  <dd className="mt-0.5 font-medium text-[#F3F2EE]">
                    {session.venue}
                  </dd>
                </div>
              </div>
            </dl>
          </header>

          {/* Main Content + Sidebar */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 space-y-10 lg:col-span-8">
              <section>
                <h2 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                  SESSION ABSTRACT
                </h2>
                <div className="mt-3 max-w-[65ch] space-y-4 text-[16px] leading-7 text-[rgba(243,242,238,0.74)]">
                  {session.detailedDescription.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>

              <section className="border-t border-[rgba(243,242,238,0.1)] pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                  LEARNING OUTCOMES
                </h2>
                <ul className="mt-4 space-y-3">
                  {session.learningOutcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-6 text-[rgba(243,242,238,0.78)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accentHex }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="grid gap-6 border-t border-[rgba(243,242,238,0.1)] pt-8 sm:grid-cols-2">
                <div className="min-w-0">
                  <h2 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                    INTENDED AUDIENCE
                  </h2>
                  <p className="mt-2 text-[14px] leading-6 text-[rgba(243,242,238,0.72)]">
                    {session.intendedAudience}
                  </p>
                </div>
                <div className="min-w-0">
                  <h2 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                    TOPICS &amp; PREREQUISITES
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {session.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[rgba(243,242,238,0.12)] bg-[#111111] px-2.5 py-0.5 text-[12px] text-[#F3F2EE]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {session.prerequisites && (
                    <p className="mt-3 text-[13px] text-[rgba(243,242,238,0.58)]">
                      Prerequisites: {session.prerequisites}
                    </p>
                  )}
                </div>
              </section>
            </div>

            {/* Right Rail: Speakers + Registration CTA */}
            <aside className="min-w-0 space-y-6 md:grid md:grid-cols-2 md:items-start md:gap-6 md:space-y-0 lg:sticky lg:top-24 lg:col-span-4 lg:block lg:space-y-6">
              <div className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-5">
                <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.5)]">
                  SESSION REGISTRATION
                </p>
                <p className="mt-2 text-[14px] leading-5 text-[rgba(243,242,238,0.68)]">
                  Preview the three-step registration flow with this session
                  preselected.
                </p>
                <Link
                  href={session.futureRegisterHref}
                  className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)]"
                >
                  <span>Register for this session</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-4">
                <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                  FEATURED {speakers.length === 1 ? "SPEAKER" : "SPEAKERS"} (SAMPLE)
                </p>
                {speakers.map((spk) => (
                  <Link
                    key={spk.id}
                    href={`/speaker-session/${spk.slug}`}
                    className="ss-speaker-card flex min-w-0 items-center gap-4 rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-3 transition-colors hover:border-[rgba(243,242,238,0.3)]"
                  >
                    <div className="w-[72px] shrink-0">
                      <SpeakerPortrait
                        name={spk.fullName}
                        initials={spk.initials}
                        imageUrl={spk.portraitUrl}
                        imageAlt={spk.portraitAlt}
                        accent={spk.accent}
                        compact
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-medium text-[#F3F2EE]">
                        {spk.fullName}
                      </p>
                      <p className="text-[12px] leading-snug text-[rgba(243,242,238,0.64)]">
                        {spk.designation}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[rgba(243,242,238,0.48)]">
                        {spk.company}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </aside>
          </div>

          {/* Related Sessions */}
          <section className="mt-16 border-t border-[rgba(243,242,238,0.14)] pt-10">
            <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
              More provisional sessions
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedSessions.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/speaker-session/${rel.slug}`}
                  className="group flex flex-col justify-between gap-4 rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111] p-5 transition-colors hover:border-[rgba(243,242,238,0.28)]"
                >
                  <div className="space-y-2">
                    <p className="tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.52)]">
                      {rel.dayLabel} · {rel.startTime}
                    </p>
                    <h3 className="text-[16px] font-medium leading-5 text-[#F3F2EE] group-hover:text-[#4384F3]">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[rgba(243,242,238,0.64)]">
                    <span>View details</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
      </>
    );
  }

  /* ── Speaker Detail View ── */
  const currentSpeaker = speaker!;
  const speakerSessions = getSessionsForSpeaker(currentSpeaker);
  const accentHex = GDG_ACCENTS[currentSpeaker.accent].hex;
  const otherSpeakers = SPEAKER_SESSION_CONFIG.speakers
    .filter((s) => s.id !== currentSpeaker.id)
    .slice(0, 3);

  return (
    <>
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-start lg:gap-10">
          {/* Portrait Column */}
          <div className="min-w-0 space-y-5 md:col-span-5 lg:col-span-4">
            <SpeakerPortrait
              name={currentSpeaker.fullName}
              initials={currentSpeaker.initials}
              imageUrl={currentSpeaker.portraitUrl}
              imageAlt={currentSpeaker.portraitAlt}
              objectPosition={currentSpeaker.portraitObjectPosition}
              accent={currentSpeaker.accent}
              aspectClass="aspect-[4/5]"
            />

            <div className="flex flex-wrap gap-2">
              <a
                href={currentSpeaker.socials.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#111111] px-4 text-[13px] text-[#F3F2EE] hover:border-[rgba(243,242,238,0.34)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              {currentSpeaker.socials.githubUrl && (
                <a
                  href={currentSpeaker.socials.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#111111] px-4 text-[13px] text-[#F3F2EE] hover:border-[rgba(243,242,238,0.34)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>

            <div className="flex items-start gap-2 border-l-2 border-[#FABB05] bg-[#111111] px-3.5 py-2.5 text-[12px] leading-5 text-[rgba(243,242,238,0.68)]">
              <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FABB05]" />
              <p>
                Fictional provisional profile. Official speaker identity, bio,
                and portrait will replace this slot before launch.
              </p>
            </div>
          </div>

          {/* Bio & Associated Sessions Column */}
          <div className="min-w-0 space-y-9 md:col-span-7 lg:col-span-8">
            <header className="border-b border-[rgba(243,242,238,0.14)] pb-7">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.58)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentHex }}
                />
                PROVISIONAL SPEAKER · {currentSpeaker.location.toUpperCase()}
              </span>
              <h1 className="mt-3 text-[clamp(2.15rem,4.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#F3F2EE]">
                {currentSpeaker.fullName}
              </h1>
              <p className="mt-2 text-[18px] text-[rgba(243,242,238,0.78)]">
                {currentSpeaker.designation}
              </p>
              <p className="text-[14px] text-[rgba(243,242,238,0.54)]">
                {currentSpeaker.company}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {currentSpeaker.expertise.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[rgba(243,242,238,0.14)] bg-[#111111] px-3 py-1 text-[12px] text-[#F3F2EE]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </header>

            <section>
              <h2 className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                BIOGRAPHY
              </h2>
              <div className="mt-3 max-w-[65ch] space-y-4 text-[16px] leading-7 text-[rgba(243,242,238,0.72)]">
                {currentSpeaker.detailedBio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            {/* Associated Sessions (supports multi-session speakers!) */}
            <section className="border-t border-[rgba(243,242,238,0.12)] pt-8">
              <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
                Associated {speakerSessions.length === 1 ? "session" : "sessions"} (
                {speakerSessions.length})
              </h2>
              <div className="mt-4 space-y-4">
                {speakerSessions.map((ses) => (
                  <div
                    key={ses.id}
                    className="rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[rgba(243,242,238,0.58)]">
                      <span className="tabular-nums font-mono">
                        {ses.dayLabel} · {ses.startTime} – {ses.endTime} ({ses.duration})
                      </span>
                      <span>{ses.format}</span>
                    </div>
                    <h3 className="mt-2 text-[20px] font-medium leading-6 text-[#F3F2EE]">
                      <Link
                        href={`/speaker-session/${ses.slug}`}
                        className="hover:text-[#4384F3]"
                      >
                        {ses.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[14px] leading-6 text-[rgba(243,242,238,0.64)]">
                      {ses.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[rgba(243,242,238,0.08)] pt-4">
                      <Link
                        href={`/speaker-session/${ses.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F3F2EE] hover:text-[#4384F3]"
                      >
                        <span>View session details</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={ses.futureRegisterHref}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[rgba(243,242,238,0.78)] transition-colors duration-[180ms] hover:text-[#4384F3]"
                      >
                        Register for session
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Related Speakers */}
        <section className="mt-16 border-t border-[rgba(243,242,238,0.14)] pt-10">
          <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
            More sample speakers
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {otherSpeakers.map((other) => (
              <Link
                key={other.id}
                href={`/speaker-session/${other.slug}`}
                className="flex min-w-0 items-center gap-3.5 rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111] p-4 transition-colors hover:border-[rgba(243,242,238,0.3)]"
              >
                <div className="w-[56px] shrink-0">
                  <SpeakerPortrait
                    name={other.fullName}
                    initials={other.initials}
                    imageUrl={other.portraitUrl}
                    imageAlt={other.portraitAlt}
                    accent={other.accent}
                    compact
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-medium text-[#F3F2EE]">
                    {other.fullName}
                  </p>
                  <p className="text-[12px] leading-snug text-[rgba(243,242,238,0.58)]">
                    {other.designation}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
    </>
  );
}
