import type { Metadata } from "next";
import { HackathonHeader } from "@/components/hackathon/hackathon-header";
import { HackathonFooter } from "@/components/hackathon/hackathon-footer";
import "./hackathon.css";

export const metadata: Metadata = {
  title: {
    default: "Hackathon | Devolution '27 — GDG on Campus, MIT-WPU",
    template: "%s | Devolution '27 Hackathon",
  },
  description:
    "Explore the Devolution '27 Hackathon hosted by GDG on Campus, MIT-WPU, Pune. View provisional tracks, timeline, rules, FAQ, and preview team registration.",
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08090B]"
      >
        Skip to main content
      </a>
      <HackathonHeader />
      <main id="hackathon-main" className="relative flex-1">
        {children}
      </main>
      <HackathonFooter />
    </div>
  );
}
