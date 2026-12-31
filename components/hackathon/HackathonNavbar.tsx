"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

const HACKATHON_NAV_ITEMS = [
  { label: "About", href: "/hackathon#about" },
  { label: "Tracks", href: "/hackathon#tracks" },
  { label: "Timeline", href: "/hackathon#timeline" },
  { label: "Rules", href: "/hackathon#rules" },
  { label: "FAQ", href: "/hackathon#faq" },
];

export function HackathonNavbar() {
  const pathname = usePathname();
  const isRegisterPage = pathname === "/hackathon/register";

  return (
    <Navbar
      brandHref="/"
      navItems={HACKATHON_NAV_ITEMS}
      cta={
        isRegisterPage
          ? { label: "Details", href: "/hackathon" }
          : { label: "Register", href: "/hackathon/register" }
      }
    />
  );
}
