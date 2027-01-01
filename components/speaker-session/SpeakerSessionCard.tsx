import type { SpeakerSessionEntry } from "@/config/speaker-session";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  ClockIcon,
  LinkedInIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import { SpeakerPortrait } from "./SpeakerPortrait";

export interface SpeakerSessionCardProps {
  session: SpeakerSessionEntry;
  registrationEnabled?: boolean;
}

/**
 * Flat monochrome tall portrait card (#111111 shell + #181818 .dg-cavity-dots frame).
 * Stays strictly free of colored brand pills, gradients, shadows, and blur.
 */
export function SpeakerSessionCard({
  session,
  registrationEnabled = false,
}: SpeakerSessionCardProps) {
  const { speaker } = session;
  const hasLinkedin = Boolean(
    speaker.linkedinUrl && speaker.linkedinUrl.trim().length > 0,
  );
  const roleLine =
    speaker.designation === "TBA" && speaker.organization === "TBA"
      ? "Role & organization TBA"
      : `${speaker.designation} · ${speaker.organization}`;

  const timingText =
    session.timeRange === "TBA"
      ? "Time TBA"
      : session.duration && session.duration !== "TBA"
        ? `${session.timeRange} (${session.duration})`
        : session.timeRange;

  return (
    <article
      className="group flex h-full flex-col rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-3 transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)]"
      style={{ transitionTimingFunction: "var(--ease-master)" }}
    >
      {/* Top 3:4 portrait cavity */}
      <SpeakerPortrait
        imageUrl={speaker.imageUrl}
        imageAlt={speaker.imageAlt}
        fallbackLabel={speaker.fallbackLabel}
        isPlaceholder={speaker.isPlaceholder}
      />

      {/* Hairline header strip: index + muted format badge */}
      <div className="mt-4 flex items-center justify-between gap-2 px-1">
        <span className="tabular-nums font-mono text-[12px] leading-4 text-[rgba(243,242,238,0.56)]">
          {session.index}
        </span>
        <StatusBadge label={session.formatLabel} muted />
      </div>

      {/* Speaker & session editorial copy */}
      <div className="mt-3 flex flex-1 flex-col px-1 pb-1">
        <div>
          <h3 className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#F3F2EE]">
            {speaker.name}
          </h3>
          <p className="mt-1 text-[13px] leading-5 text-[rgba(243,242,238,0.62)]">
            {roleLine}
          </p>
        </div>

        <div className="mt-4 border-t border-[rgba(243,242,238,0.08)] pt-4">
          <p className="text-[15px] font-medium leading-5 tracking-[-0.01em] text-[#F3F2EE]">
            {session.title}
          </p>
          <p className="mt-1.5 text-[13px] leading-5 text-[rgba(243,242,238,0.62)]">
            {session.shortDescription}
          </p>
        </div>

        {/* Hairline metadata block */}
        <dl className="mb-5 mt-5 space-y-2 border-t border-[rgba(243,242,238,0.08)] pt-4 text-[12px] leading-4 text-[rgba(243,242,238,0.62)]">
          <div className="flex items-start gap-2">
            <dt className="sr-only">Date</dt>
            <CalendarIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[rgba(243,242,238,0.48)]" />
            <dd className="tabular-nums">{session.dateLabel}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">Time</dt>
            <ClockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[rgba(243,242,238,0.48)]" />
            <dd className="tabular-nums">{timingText}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">Venue</dt>
            <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[rgba(243,242,238,0.48)]" />
            <dd>{session.venue}</dd>
          </div>
        </dl>

        {/* Footer row pinned cleanly to bottom edge */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[rgba(243,242,238,0.08)] pt-4">
          <span className="text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.48)]">
            {session.isProvisional
              ? registrationEnabled
                ? "Provisional slot"
                : "Details TBA"
              : "Confirmed"}
          </span>

          {hasLinkedin && (
            <a
              href={speaker.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${speaker.name} on LinkedIn`}
              className="inline-flex items-center gap-1 rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#090909] px-2.5 py-1 text-[12px] leading-4 text-[rgba(243,242,238,0.78)] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)] hover:text-[#F3F2EE]"
              style={{ transitionTimingFunction: "var(--ease-master)" }}
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <ArrowUpRightIcon className="h-3 w-3 text-[rgba(243,242,238,0.5)]" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
