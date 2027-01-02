"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import type { GalleryPhotoItem } from "@/config/gallery";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "@/components/ui/Icons";

export interface GalleryLightboxProps {
  items: GalleryPhotoItem[];
  activeIndex: number | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export default function GalleryLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  returnFocusRef,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  const goPrev = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  // Body scroll lock, keyboard arrows, Escape, focus trap, and focus return
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const prevFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const restoreEl = returnFocusRef?.current ?? null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 25);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (restoreEl) {
        restoreEl.focus();
      } else {
        prevFocus?.focus();
      }
    };
  }, [isOpen, goNext, goPrev, onClose, returnFocusRef]);

  if (!isOpen || !currentItem || activeIndex === null) return null;

  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    items.length,
  ).padStart(2, "0")}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      aria-describedby="lightbox-meta"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartXRef.current === null) return;
        const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
        const deltaX = endX - touchStartXRef.current;
        touchStartXRef.current = null;
        if (Math.abs(deltaX) >= 48) {
          if (deltaX > 0) goPrev();
          else goNext();
        }
      }}
      className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#090909] p-4 sm:p-6 md:p-8"
      style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
    >
      <div
        ref={dialogRef}
        className="exp-modal-enter mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between gap-4"
      >
        {/* Top Bar: Counter, Category, Close */}
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.12)] pb-3">
          <div className="flex min-w-0 items-center gap-3 text-[13px] text-[rgba(243,242,238,0.68)]">
            <span className="tabular-nums font-medium text-[#F3F2EE]">
              {counterLabel}
            </span>
            <span
              aria-hidden="true"
              className="h-3.5 w-[1px] bg-[rgba(243,242,238,0.18)]"
            />
            <span className="truncate">{currentItem.category}</span>
            {currentItem.isTemporaryAsset && (
              <span className="hidden rounded-full border border-[rgba(243,242,238,0.12)] bg-[#111111] px-2.5 py-0.5 text-[11px] text-[rgba(243,242,238,0.58)] sm:inline-flex">
                Temporary asset
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#111111] text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Center Image Viewport with Prev / Next Controls */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#111111] text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:left-2"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>

          <div
            key={currentItem.id}
            className="gal-lightbox-image relative mx-14 flex h-full max-h-[70vh] w-full max-w-[1040px] items-center justify-center sm:mx-16"
          >
            <Image
              src={currentItem.src}
              alt={currentItem.alt}
              width={currentItem.width}
              height={currentItem.height}
              sizes="(max-width: 1200px) 92vw, 1040px"
              loading="eager"
              className="max-h-[70vh] w-auto max-w-full rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#111111] object-contain"
            />
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#111111] text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3] sm:right-2"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Bottom Caption & Keyboard Hint */}
        <div className="flex flex-col gap-2 border-t border-[rgba(243,242,238,0.12)] pt-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p
              id="lightbox-caption"
              className="text-[15px] font-medium tracking-[-0.01em] text-[#F3F2EE] sm:text-[16px]"
            >
              {currentItem.caption}
            </p>
            <p
              id="lightbox-meta"
              className="text-[12px] text-[rgba(243,242,238,0.56)]"
            >
              {currentItem.detail} · {currentItem.year}
            </p>
          </div>
          <p className="font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.44)]">
            ← / → navigate · ESC close
          </p>
        </div>
      </div>
    </div>
  );
}
