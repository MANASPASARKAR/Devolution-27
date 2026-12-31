"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOME_CONFIG, type NavItem } from "@/config/home";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

export interface NavbarProps {
  brandHref?: string;
  brandLabel?: string;
  navItems?: NavItem[];
  cta?: {
    label: string;
    href: string;
  };
  activeHref?: string;
}

export default function Navbar({
  brandHref = "#top",
  brandLabel = HOME_CONFIG.brandName,
  navItems = HOME_CONFIG.navItems,
  cta = HOME_CONFIG.cta,
  activeHref,
}: NavbarProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll while mobile drawer is active + close on ESC or desktop resize
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const isInternalRoute = (href: string) =>
    href.startsWith("/") && !href.includes("#");

  const brandLockupContent = (
    <>
      <span className="inline-flex items-center gap-0.5">
        <Image
          src="/assets/gdg-logo-left.png"
          alt=""
          width={294}
          height={346}
          priority
          className="h-5 w-auto select-none"
        />
        <Image
          src="/assets/gdg-logo-right.png"
          alt=""
          width={294}
          height={346}
          priority
          className="h-5 w-auto select-none"
        />
      </span>
      <span className="text-[16px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
        {brandLabel}
      </span>
    </>
  );

  const brandLockupClass =
    "inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]";

  const brandLockup = isInternalRoute(brandHref) ? (
    <Link
      href={brandHref}
      onClick={() => setMenuOpen(false)}
      className={brandLockupClass}
    >
      {brandLockupContent}
    </Link>
  ) : (
    <a
      href={brandHref}
      onClick={() => setMenuOpen(false)}
      className={brandLockupClass}
    >
      {brandLockupContent}
    </a>
  );

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 h-16 antialiased"
        style={{
          fontFamily: '"Google Sans", system-ui, sans-serif',
          background:
            "linear-gradient(to bottom, rgba(9, 9, 9, 0.72) 0%, rgba(9, 9, 9, 0.52) 100%)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(243, 242, 238, 0.06)",
        }}
      >
        {/* Desktop 3-Zone Grid (>= 768px) */}
        <div className="mx-auto hidden h-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 md:grid lg:px-8">
          <div className="justify-self-start">{brandLockup}</div>

          <nav aria-label="Primary" className="flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              const linkClass = `whitespace-nowrap text-[14px] font-normal transition-colors duration-[180ms] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] ${
                isActive ? "text-[#F3F2EE]" : "text-[rgba(243,242,238,0.76)]"
              }`;
              return isInternalRoute(item.href) ? (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={linkClass}
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={linkClass}
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="justify-self-end">
            {isInternalRoute(cta.href) ? (
              <Link
                href={cta.href}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#F3F2EE] px-5 text-[14px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                {cta.label}
              </Link>
            ) : (
              <a
                href={cta.href}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#F3F2EE] px-5 text-[14px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                {cta.label}
              </a>
            )}
          </div>
        </div>

        {/* Mobile Flex Header (< 768px) */}
        <div className="flex h-full items-center justify-between px-5 md:hidden">
          {brandLockup}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 flex-col items-center justify-center gap-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
          >
            <span
              className="block h-[1.5px] w-5 bg-[#F3F2EE] transition-transform duration-300"
              style={{
                transitionTimingFunction: MASTER_EASE,
                transform: menuOpen
                  ? "translateY(3.75px) rotate(45deg)"
                  : "translateY(0) rotate(0deg)",
              }}
            />
            <span
              className="block h-[1.5px] w-5 bg-[#F3F2EE] transition-transform duration-300"
              style={{
                transitionTimingFunction: MASTER_EASE,
                transform: menuOpen
                  ? "translateY(-3.75px) rotate(-45deg)"
                  : "translateY(0) rotate(0deg)",
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer Overlay (z-30, fixed below 64px top bar) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-between px-5 pt-6 pb-8 antialiased transition-[opacity,transform] duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        style={{
          fontFamily: '"Google Sans", system-ui, sans-serif',
          backgroundColor: "rgba(9, 9, 9, 0.94)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          transitionTimingFunction: MASTER_EASE,
        }}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {navItems.map((item) =>
            isInternalRoute(item.href) ? (
              <Link
                key={item.label}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[56px] items-center border-b border-[rgba(243,242,238,0.10)] text-[28px] font-medium tracking-[-0.025em] text-[#F3F2EE] transition-colors duration-[180ms] hover:text-[rgba(243,242,238,0.76)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[56px] items-center border-b border-[rgba(243,242,238,0.10)] text-[28px] font-medium tracking-[-0.025em] text-[#F3F2EE] transition-colors duration-[180ms] hover:text-[rgba(243,242,238,0.76)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {isInternalRoute(cta.href) ? (
          <Link
            href={cta.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#F3F2EE] text-[16px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
            style={{ transitionTimingFunction: MASTER_EASE }}
          >
            {cta.label}
          </Link>
        ) : (
          <a
            href={cta.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#F3F2EE] text-[16px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
            style={{ transitionTimingFunction: MASTER_EASE }}
          >
            {cta.label}
          </a>
        )}
      </div>
    </>
  );
}
