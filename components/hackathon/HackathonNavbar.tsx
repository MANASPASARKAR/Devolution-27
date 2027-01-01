"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { SITE_CONFIG } from "@/config/site";

/**
 * Uses the unified global navigation across all Hackathon routes so visitors
 * can move freely between Home, Hackathon, Speakers & Sessions, Job Fair, and Schedule.
 */
export function HackathonNavbar() {
  const pathname = usePathname();
  const isRegisterPage = pathname === "/hackathon/register";

  return (
    <Navbar
      cta={
        isRegisterPage
          ? { label: "Hackathon info", href: SITE_CONFIG.routes.hackathon }
          : { label: "Register", href: SITE_CONFIG.routes.hackathonRegister }
      }
    />
  );
}
