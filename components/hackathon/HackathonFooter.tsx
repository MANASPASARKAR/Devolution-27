import Image from "next/image";
import Link from "next/link";
import { hackathonConfig } from "@/config/hackathon";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

export function HackathonFooter() {
  const { event } = hackathonConfig;

  return (
    <footer className="border-t border-[rgba(243,242,238,0.16)] bg-[#090909]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
            >
              <span className="inline-flex items-center gap-0.5">
                <Image
                  src="/assets/gdg-logo-left.png"
                  alt=""
                  width={294}
                  height={346}
                  className="h-5 w-auto select-none"
                />
                <Image
                  src="/assets/gdg-logo-right.png"
                  alt=""
                  width={294}
                  height={346}
                  className="h-5 w-auto select-none"
                />
              </span>
              <span className="text-[16px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
                {event.brand} · {event.title}
              </span>
            </Link>
            <p className="max-w-[42ch] text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              Hosted by {event.organizer}, {event.institution}. Official event
              dates, venue hall, rules, and prize details will be updated once
              confirmed.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[14px] font-medium text-[#F3F2EE]">Hackathon</h2>
            <ul className="space-y-2.5 text-[14px]">
              {[
                { label: "About", href: "/hackathon#about" },
                { label: "Provisional tracks", href: "/hackathon#tracks" },
                { label: "Timeline", href: "/hackathon#timeline" },
                { label: "Eligibility & rules", href: "/hackathon#rules" },
                { label: "FAQ", href: "/hackathon#faq" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE]"
                    style={{ transitionTimingFunction: MASTER_EASE }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-[14px] font-medium text-[#F3F2EE]">
              Participate
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/hackathon/register"
                  className="text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE]"
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  Registration preview
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE]"
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  Devolution &apos;27 home
                </Link>
              </li>
              <li className="pt-1 text-[rgba(243,242,238,0.62)]">
                Contact:{" "}
                <span className="tabular-nums text-[#F3F2EE]">
                  {event.contactEmail}
                </span>
              </li>
              <li className="text-[rgba(243,242,238,0.62)]">
                Venue:{" "}
                <span className="tabular-nums text-[#F3F2EE]">
                  {event.venue}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[rgba(243,242,238,0.08)] pt-6 text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.62)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {event.organizer} · {event.institution}
          </p>
          <p>Provisional details marked TBA</p>
        </div>
      </div>
    </footer>
  );
}
