import DesktopPreloader from "@/components/home/DesktopPreloader";
import EventStatsSection from "@/components/home/EventStatsSection";
import ScrollStreamSection from "@/components/home/ScrollStreamSection";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <DesktopPreloader />
      <main className="w-full overflow-x-clip bg-[#090909]">
        <ScrollStreamSection />
        <EventStatsSection />
      </main>
    </>
  );
}
