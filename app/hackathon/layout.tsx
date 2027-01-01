import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { HackathonNavbar } from "@/components/hackathon/HackathonNavbar";
import "./hackathon.css";

export const metadata: Metadata = {
  title: {
    default: "Hackathon | Devolution '27 — GDG on Campus, MIT-WPU",
    template: "%s | Devolution '27 Hackathon",
  },
  description:
    "Explore the Devolution '27 Hackathon hosted by GDG on Campus, MIT-WPU, Pune. Discover tracks, sample problem statements, prizes, timeline, judging criteria, rules, FAQ, and preview team registration.",
};

export default function HackathonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="hk-root flex min-h-screen flex-col">
      <a
        href="#hackathon-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#F3F2EE] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-[#090909]"
      >
        Skip to main content
      </a>
      <HackathonNavbar />
      <main id="hackathon-main" className="relative flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
