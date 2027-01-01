import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { SpeakerSessionNavbar } from "@/components/speaker-session/SpeakerSessionNavbar";
import { SITE_CONFIG } from "@/config/site";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import "./speaker-session.css";

export const metadata: Metadata = {
  title: {
    default: `${SPEAKER_SESSION_CONFIG.seo.title} | ${SITE_CONFIG.edition.name} — ${SITE_CONFIG.organizer.name}`,
    template: `%s | ${SITE_CONFIG.edition.name} ${SPEAKER_SESSION_CONFIG.seo.title}`,
  },
  description: SPEAKER_SESSION_CONFIG.seo.description,
};

export default function SpeakerSessionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="ss-root flex min-h-screen flex-col">
      <a
        href="#speaker-session-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#F3F2EE] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-[#090909]"
      >
        Skip to main content
      </a>
      <SpeakerSessionNavbar />
      <main id="speaker-session-main" className="relative flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
