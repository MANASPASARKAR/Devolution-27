import AboutSection from "@/components/home/AboutSection";
import DesktopPreloader from "@/components/home/DesktopPreloader";
import EventExperiencesSection from "@/components/home/EventExperiencesSection";
import EventStatsSection from "@/components/home/EventStatsSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import InteractiveGallerySection from "@/components/home/InteractiveGallerySection";
import PreviousEditionRecapSection from "@/components/home/PreviousEditionRecapSection";
import ScheduleSection from "@/components/home/ScheduleSection";
import ScrollStreamSection from "@/components/home/ScrollStreamSection";
import SponsorsSection from "@/components/home/SponsorsSection";
import { Footer } from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#F3F2EE] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-[#090909]"
      >
        Skip to main content
      </a>
      <Navbar />
      <DesktopPreloader />
      <main id="main-content" className="w-full overflow-x-clip bg-[#090909]">
        <ScrollStreamSection />
        <AboutSection />
        <EventExperiencesSection />
        <PreviousEditionRecapSection />
        <InteractiveGallerySection />
        <ScheduleSection />
        <EventStatsSection />
        <SponsorsSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
