import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/config/site";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-[#F3F2EE]">
      <Navbar />
      <main
        id="main-content"
        className="relative flex flex-1 items-center justify-center px-5 pt-28 pb-20 sm:px-6 md:px-8"
      >
        {/* Subtle GDG <> bracket motif */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 240"
          fill="none"
          className="pointer-events-none absolute inset-0 m-auto h-[220px] w-full max-w-[680px] opacity-[0.12]"
        >
          <path
            d="M150 30 L55 120 L150 210"
            stroke="#4384F3"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M450 30 L545 120 L450 210"
            stroke="#EA4335"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative z-10 max-w-lg text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.08em] text-[#4384F3]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#EA4335]"
            />
            <span>404 · ROUTE NOT FOUND</span>
          </p>

          <h1
            className="mt-4 font-medium tracking-[-0.04em] text-[#F3F2EE]"
            style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)", lineHeight: 1.05 }}
          >
            This page doesn&apos;t exist.
          </h1>

          <p className="mx-auto mt-4 max-w-[46ch] text-[15px] leading-6 text-[rgba(243,242,238,0.66)]">
            The link may be outdated or mistyped. Jump back to the homepage or
            head directly into one of the Devolution &apos;27 experiences below.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={SITE_CONFIG.routes.home}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:w-auto"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span>Return home</span>
            </Link>
            <Link
              href={SITE_CONFIG.routes.hackathon}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#111111] px-6 text-[14px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:w-auto"
            >
              <span>Explore Hackathon</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[rgba(243,242,238,0.1)] pt-5 text-[13px] text-[rgba(243,242,238,0.62)]">
            <Link
              href={SITE_CONFIG.routes.speakerSession}
              className="transition-colors hover:text-[#F3F2EE]"
            >
              Speakers &amp; Sessions
            </Link>
            <Link
              href={SITE_CONFIG.routes.jobFair}
              className="transition-colors hover:text-[#F3F2EE]"
            >
              Job Fair
            </Link>
            <Link
              href={SITE_CONFIG.routes.schedule}
              className="transition-colors hover:text-[#F3F2EE]"
            >
              Schedule
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
