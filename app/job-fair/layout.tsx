import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./job-fair.css";

export const metadata: Metadata = {
  title: {
    default: "Job Fair | Devolution '27 — GDG on Campus, MIT-WPU",
    template: "%s | Devolution '27 Job Fair",
  },
  description:
    "Explore the informational Day 2 Job Fair pavilion at Devolution '27 hosted by GDG on Campus, MIT-WPU, Pune. Browse provisional participating companies, Day 2 schedule, booth map, preparation guidance, and FAQ.",
};

export default function JobFairLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="jf-root flex min-h-screen flex-col">
      <a
        href="#job-fair-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#F3F2EE] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-[#090909]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="job-fair-main" className="relative flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
