"use client";

import Navbar from "@/components/layout/Navbar";
import { SITE_CONFIG } from "@/config/site";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";

export function SpeakerSessionNavbar() {
  const cta = SPEAKER_SESSION_CONFIG.registrationEnabled
    ? {
        label: "Register",
        href: SITE_CONFIG.routes.speakerSessionRegister,
      }
    : {
        label: "View schedule",
        href: SITE_CONFIG.routes.schedule,
      };

  return (
    <Navbar
      activeHref={SITE_CONFIG.routes.speakerSession}
      cta={cta}
    />
  );
}
