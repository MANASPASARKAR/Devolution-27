import { SessionSchedule } from "@/components/speaker-session/SessionSchedule";
import { SessionsDirectory } from "@/components/speaker-session/SessionsDirectory";
import { SpeakerDirectory } from "@/components/speaker-session/SpeakerDirectory";
import { SpeakerSessionFinalCta } from "@/components/speaker-session/SpeakerSessionFinalCta";
import { SpeakerSessionHero } from "@/components/speaker-session/SpeakerSessionHero";
import { SpeakerSessionIntro } from "@/components/speaker-session/SpeakerSessionIntro";
import { SpeakerSessionSubnav } from "@/components/speaker-session/SpeakerSessionSubnav";

export default function SpeakerSessionPage() {
  return (
    <div className="bg-[#090909] text-[#F3F2EE]">
      <SpeakerSessionHero />
      <SpeakerSessionSubnav />
      <SpeakerSessionIntro />
      <SpeakerDirectory />
      <SessionsDirectory />
      <SessionSchedule />
      <SpeakerSessionFinalCta />
    </div>
  );
}
