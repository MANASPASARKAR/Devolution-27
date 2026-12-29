"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { hackathonConfig } from "@/lib/hackathon-config";
import { CloseIcon, GdgBracketMark, MenuIcon } from "./icons";

const navItems = [
  { label: "About", href: "/hackathon#about" },
  { label: "Tracks", href: "/hackathon#tracks" },
  { label: "Timeline", href: "/hackathon#timeline" },
  { label: "Rules", href: "/hackathon#rules" },
  { label: "FAQ", href: "/hackathon#faq" },
];

export function HackathonHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isRegisterPage = pathname === "/hackathon/register";

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#08090B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand lockup */}
        <Link
          href="/hackathon"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3 rounded-lg py-1"
        >
          <GdgBracketMark className="h-5 w-8 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-white">
              {hackathonConfig.event.brand}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Hackathon
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Hackathon sections"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm text-[#A1A1AA] transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/"
            className="text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
          >
            Event Home
          </Link>
          {isRegisterPage ? (
            <Link
              href="/hackathon"
              className="inline-flex h-9 items-center rounded-full border border-white/[0.16] bg-white/[0.03] px-4 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.07]"
            >
              Details
            </Link>
          ) : (
            <Link
              href="/hackathon/register"
              className="inline-flex h-9 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#08090B] transition-all hover:bg-[#E4E4E7]"
            >
              Register Now
            </Link>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="hackathon-mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-white transition-colors hover:bg-white/[0.08] md:hidden"
        >
          {menuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="hackathon-mobile-menu"
          className="border-t border-white/[0.08] bg-[#08090B] px-5 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile hackathon sections" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              Event Home
            </Link>
          </nav>

          <div className="mt-4 border-t border-white/[0.08] pt-4">
            {isRegisterPage ? (
              <Link
                href="/hackathon"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-full items-center justify-center rounded-full border border-white/[0.18] text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
              >
                Back to Hackathon Details
              </Link>
            ) : (
              <Link
                href="/hackathon/register"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-full items-center justify-center rounded-full bg-white text-sm font-semibold text-[#08090B] transition-colors hover:bg-[#E4E4E7]"
              >
                Register Now
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
