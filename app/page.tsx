import DesktopPreloader from "@/components/DesktopPreloader";
import EventStatsSection from "@/components/EventStatsSection";
import Navbar from "@/components/Navbar";
import ScrollStreamSection from "@/components/ScrollStreamSection";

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
