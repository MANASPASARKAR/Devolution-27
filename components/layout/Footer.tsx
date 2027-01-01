import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { FooterEventsList } from "./FooterEventsList";

export function Footer() {
  const { edition, organizer, event, contact, footerColumns, socials, assets } =
    SITE_CONFIG;

  return (
    <footer className="border-t border-[rgba(243,242,238,0.16)] bg-[#090909] text-[#F3F2EE]">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 md:px-8 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1fr_1.35fr] lg:gap-10">
          {/* Column 1: Brand & Edition */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
            >
              <span className="inline-flex items-center gap-0.5">
                <Image
                  src={assets.gdgLogoLeft}
                  alt=""
                  width={294}
                  height={346}
                  className="h-5 w-auto select-none"
                />
                <Image
                  src={assets.gdgLogoRight}
                  alt=""
                  width={294}
                  height={346}
                  className="h-5 w-auto select-none"
                />
              </span>
              <span className="text-[16px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
                {edition.name}
              </span>
            </Link>

            <p className="max-w-[38ch] text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              {edition.tagline}
            </p>

            <div className="space-y-1 pt-1 text-[13px] leading-5 text-[rgba(243,242,238,0.62)]">
              <p className="tabular-nums text-[#F3F2EE]">{event.datesLabel}</p>
              <p className="tabular-nums text-[rgba(243,242,238,0.56)]">
                {event.timeRange}
              </p>
              <p>{event.venueShort}</p>
            </div>

            <div className="border-t border-[rgba(243,242,238,0.08)] pt-3 text-[12px] text-[rgba(243,242,238,0.54)]">
              <p className="mb-1.5 font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.42)]">
                PREVIOUS EDITION · {edition.previousEditionName.toUpperCase()}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <Link
                  href="/#recap"
                  className="text-[rgba(243,242,238,0.68)] transition-colors hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                >
                  Recap preview
                </Link>
                <Link
                  href="/#gallery"
                  className="text-[rgba(243,242,238,0.68)] transition-colors hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                >
                  Archive gallery
                </Link>
              </div>
            </div>
          </div>

          {/* Column 2: Navigate */}
          <div className="space-y-3.5">
            <h2 className="text-[14px] font-medium text-[#F3F2EE]">Navigate</h2>
            <ul className="space-y-2.5 text-[14px]">
              {footerColumns.navigate.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[rgba(243,242,238,0.62)] transition-colors duration-[180ms] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Events & Registration (gracefully guards unbuilt routes) */}
          <div className="space-y-3.5">
            <h2 className="text-[14px] font-medium text-[#F3F2EE]">Events</h2>
            <FooterEventsList items={footerColumns.events} />
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="space-y-3.5">
            <h2 className="text-[14px] font-medium text-[#F3F2EE]">Contact</h2>
            <div className="space-y-1.5 text-[14px] leading-5 text-[rgba(243,242,238,0.62)]">
              <p className="break-words text-[#F3F2EE]">
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-[#4384F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                >
                  {contact.email}
                </a>
              </p>
              <p className="tabular-nums">{contact.phone}</p>
              <p>{contact.officeNote}</p>
            </div>

            <div className="pt-2">
              <h3 className="sr-only">Social links</h3>
              <ul className="flex flex-wrap gap-2">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (${social.handle})${
                        social.isPlaceholder ? " — placeholder link" : ""
                      }`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#111111] px-2.5 py-1.5 text-[12px] leading-4 text-[rgba(243,242,238,0.78)] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.28)] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                    >
                      {social.platform === "linkedin" ? (
                        <LinkedInIcon className="h-3.5 w-3.5" />
                      ) : social.platform === "github" ? (
                        <GitHubIcon className="h-3.5 w-3.5" />
                      ) : null}
                      <span>{social.label}</span>
                      <ArrowUpRightIcon className="h-3 w-3 text-[rgba(243,242,238,0.5)]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Meta & Copyright Row */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[rgba(243,242,238,0.08)] pt-6 text-[12px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.62)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {edition.year} {organizer.name} · {organizer.institution},{" "}
            {organizer.city}
          </p>
          <p>
            {SITE_CONFIG.dataStatus === "provisional"
              ? "Frontend preview · Provisional details pending official confirmation"
              : `${edition.name} · Official Edition`}
          </p>
        </div>
      </div>
    </footer>
  );
}
