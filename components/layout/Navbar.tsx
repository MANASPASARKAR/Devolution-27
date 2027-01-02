"use client";

import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, type SiteNavItem } from "@/config/site";
import { CloseIcon, InfoIcon } from "@/components/ui/Icons";

const MASTER_EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

export interface NavbarProps {
  brandHref?: string;
  brandLabel?: string;
  navItems?: SiteNavItem[];
  cta?: {
    label: string;
    href: string;
  };
  activeHref?: string;
}

export default function Navbar({
  brandHref = SITE_CONFIG.routes.home,
  brandLabel = SITE_CONFIG.edition.name,
  navItems = SITE_CONFIG.navItems,
  cta = SITE_CONFIG.primaryCta,
  activeHref,
}: NavbarProps = {}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const [notice, setNotice] = useState<string | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Track scroll depth for crisp bottom hairline border (flat opaque surface per DESIGN.md)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section spy on homepage
  useEffect(() => {
    if (pathname !== "/") {
      const clearRaf = window.requestAnimationFrame(() => setActiveHash(""));
      return () => window.cancelAnimationFrame(clearRaf);
    }

    const sectionIds = ["about", "schedule", "stats", "sponsors"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHash(`/#${visible[0].target.id}`);
        } else if (window.scrollY < 400) {
          setActiveHash("");
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Lock body scroll while mobile drawer is active + close on ESC or desktop resize
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }
      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          toggleBtnRef.current?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          toggleBtnRef.current?.focus();
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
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

  // Auto-dismiss temporary coming-soon notice
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const isItemActive = (item: SiteNavItem): boolean => {
    if (activeHref) return activeHref === item.href;

    if (item.href.startsWith("/#")) {
      return pathname === "/" && activeHash === item.href;
    }

    if (item.matchPrefix === "/") {
      return pathname === "/" && activeHash === "";
    }

    if (item.matchPrefix) {
      return pathname.startsWith(item.matchPrefix);
    }

    return pathname === item.href;
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: SiteNavItem,
  ) => {
    setMenuOpen(false);

    if (item.status === "coming-soon") {
      event.preventDefault();
      setNotice(
        item.comingSoonNote ?? `${item.label} will be available in an upcoming phase.`,
      );
      return;
    }

    // Smooth-scroll home anchors when already on "/"
    if (pathname === "/" && (item.href === "/#about" || item.href === "/#schedule")) {
      const targetId = item.href.replace("/#", "");
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        setActiveHash(item.href);
      }
    }
  };

  const brandLockup = (
    <Link
      href={brandHref}
      onClick={() => {
        setMenuOpen(false);
        setActiveHash("");
      }}
      className="inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
    >
      <span className="inline-flex items-center gap-0.5">
        <Image
          src={SITE_CONFIG.assets.gdgLogoLeft}
          alt=""
          width={294}
          height={346}
          loading="eager"
          className="h-5 w-auto select-none"
        />
        <Image
          src={SITE_CONFIG.assets.gdgLogoRight}
          alt=""
          width={294}
          height={346}
          loading="eager"
          className="h-5 w-auto select-none"
        />
      </span>
      <span className="whitespace-nowrap text-[15px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
        {brandLabel}
      </span>
    </Link>
  );

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 h-16 bg-[#090909] antialiased transition-colors duration-[180ms]"
        style={{
          fontFamily: '"Google Sans", system-ui, sans-serif',
          borderBottom: scrolled
            ? "1px solid rgba(243, 242, 238, 0.14)"
            : "1px solid rgba(243, 242, 238, 0.06)",
          transitionTimingFunction: MASTER_EASE,
        }}
      >
        {/* Desktop 3-Zone Grid (>= 1024px prevents crowding on tablets) */}
        <div className="mx-auto hidden h-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 lg:grid lg:px-8">
          <div className="justify-self-start">{brandLockup}</div>

          <nav aria-label="Primary" className="flex items-center gap-6 xl:gap-7">
            {navItems.map((item) => {
              const isActive = isItemActive(item);
              const isComingSoon = item.status === "coming-soon";

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={!isComingSoon}
                  aria-current={isActive ? "page" : undefined}
                  aria-disabled={isComingSoon || undefined}
                  onClick={(event) => handleNavClick(event, item)}
                  className={`group relative flex h-16 items-center whitespace-nowrap text-[14px] transition-colors duration-[180ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4384F3] ${
                    isActive
                      ? "font-medium text-[#F3F2EE]"
                      : isComingSoon
                        ? "font-normal text-[rgba(243,242,238,0.48)] hover:text-[rgba(243,242,238,0.78)]"
                        : "font-normal text-[rgba(243,242,238,0.68)] hover:text-[#F3F2EE]"
                  }`}
                  style={{ transitionTimingFunction: MASTER_EASE }}
                >
                  <span>{item.label}</span>
                  {/* Crisp architectural bottom indicator */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left transition-transform duration-[220ms] ${
                      isActive
                        ? "scale-x-100 bg-[#F3F2EE]"
                        : "scale-x-0 bg-[rgba(243,242,238,0.42)] group-hover:scale-x-100"
                    }`}
                    style={{ transitionTimingFunction: MASTER_EASE }}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="justify-self-end">
            <Link
              href={cta.href}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-[#F3F2EE] px-5 text-[14px] font-medium whitespace-nowrap text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
              style={{ transitionTimingFunction: MASTER_EASE }}
            >
              {cta.label}
            </Link>
          </div>
        </div>

        {/* Tablet & Mobile Header (< 1024px) */}
        <div className="flex h-full items-center justify-between px-5 md:px-8 lg:hidden">
          {brandLockup}

          <div className="flex items-center gap-3">
            <Link
              href={cta.href}
              className="hidden h-9 items-center justify-center rounded-lg bg-[#F3F2EE] px-4 text-[13px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] sm:inline-flex"
              style={{ transitionTimingFunction: MASTER_EASE }}
            >
              {cta.label}
            </Link>
            <button
              ref={toggleBtnRef}
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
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
        </div>
      </header>

      {/* Non-blocking flat notice for upcoming routes/anchors */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[76px] right-4 left-4 z-50 mx-auto flex max-w-[520px] items-center justify-between gap-3 rounded-lg border border-[rgba(243,242,238,0.20)] bg-[#111111] px-4 py-3 text-[13px] leading-5 text-[#F3F2EE]"
        >
          <span className="flex items-center gap-2.5">
            <InfoIcon className="h-4 w-4 shrink-0 text-[#4384F3]" />
            <span>{notice}</span>
          </span>
          <button
            type="button"
            aria-label="Dismiss notice"
            onClick={() => setNotice(null)}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[rgba(243,242,238,0.62)] transition-colors hover:text-[#F3F2EE]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Tablet & Mobile Full-Screen Drawer Overlay (flat opaque #090909) */}
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#090909] px-5 pt-4 pb-8 antialiased transition-[opacity,transform] duration-300 md:px-8 lg:hidden ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        style={{
          fontFamily: '"Google Sans", system-ui, sans-serif',
          borderTop: "1px solid rgba(243, 242, 238, 0.08)",
          transitionTimingFunction: MASTER_EASE,
        }}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {navItems.map((item) => {
            const isActive = isItemActive(item);
            const isComingSoon = item.status === "coming-soon";

            return (
              <Link
                key={item.label}
                href={item.href}
                prefetch={!isComingSoon}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                onClick={(event) => handleNavClick(event, item)}
                className={`flex min-h-[60px] items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.10)] text-[26px] font-medium tracking-[-0.025em] transition-colors duration-[180ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] ${
                  isActive
                    ? "text-[#F3F2EE]"
                    : isComingSoon
                      ? "text-[rgba(243,242,238,0.48)]"
                      : "text-[rgba(243,242,238,0.78)] hover:text-[#F3F2EE]"
                }`}
                style={{ transitionTimingFunction: MASTER_EASE }}
              >
                <span className="flex items-center gap-3">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#4384F3]"
                    />
                  )}
                  <span>{item.label}</span>
                </span>
                {isComingSoon && (
                  <span className="rounded-full border border-[rgba(243,242,238,0.10)] bg-[#111111] px-2.5 py-0.5 text-[11px] font-normal tracking-[0.02em] text-[rgba(243,242,238,0.56)]">
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-4 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[rgba(243,242,238,0.62)]">
            <span className="tabular-nums">{SITE_CONFIG.event.datesLabel}</span>
            <span>{SITE_CONFIG.event.venueShort}</span>
          </div>
          <Link
            href={cta.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#F3F2EE] text-[16px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
            style={{ transitionTimingFunction: MASTER_EASE }}
          >
            {cta.label}
          </Link>
        </div>
      </div>
    </>
  );
}
