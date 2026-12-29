import Link from "next/link";
import { hackathonConfig } from "@/lib/hackathon-config";
import { GdgBracketMark, GoogleColorDots } from "./icons";

export function HackathonFooter() {
  const { event } = hackathonConfig;

  return (
    <footer className="border-t border-white/[0.08] bg-[#08090B]">
      {/* Delicate four-color top hairline accent */}
      <div
        aria-hidden="true"
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#4285F4]/40 to-transparent"
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <GdgBracketMark className="h-5 w-8" />
              <span className="text-base font-semibold tracking-[-0.02em] text-white">
                {event.brand} · {event.title}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#A1A1AA]">
              Hosted by {event.organizer}, {event.institution}. Official event
              dates, venue hall, rules, and prize details will be updated once
              confirmed.
            </p>
            <GoogleColorDots className="pt-1" />
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
              Hackathon
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/hackathon#about"
                  className="text-[#D4D4D8] transition-colors hover:text-white"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/hackathon#tracks"
                  className="text-[#D4D4D8] transition-colors hover:text-white"
                >
                  Provisional Tracks
                </Link>
              </li>
              <li>
                <Link
                  href="/hackathon#timeline"
                  className="text-[#D4D4D8] transition-colors hover:text-white"
                >
                  Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/hackathon#rules"
                  className="text-[#D4D4D8] transition-colors hover:text-white"
                >
                  Eligibility &amp; Rules
                </Link>
              </li>
              <li>
                <Link
                  href="/hackathon#faq"
                  className="text-[#D4D4D8] transition-colors hover:text-white"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
              Participate
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/hackathon/register"
                  className="text-[#D4D4D8] transition-colors hover:text-white"
                >
                  Registration Preview
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-[#D4D4D8] transition-colors hover:text-white"
                >
                  Devolution &apos;27 Home
                </Link>
              </li>
              <li className="pt-1 text-[#A1A1AA]">
                Contact: <span className="font-mono text-xs">{event.contactEmail}</span>
              </li>
              <li className="text-[#A1A1AA]">
                Venue: <span className="font-mono text-xs">{event.venue}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {event.organizer} · {event.institution}
          </p>
          <p className="font-mono tracking-[0.04em]">
            Hackathon Module · Provisional content marked TBA
          </p>
        </div>
      </div>
    </footer>
  );
}
