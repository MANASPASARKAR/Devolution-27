"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { RecapVideoConfig } from "@/config/gallery";
import { CloseIcon, InfoIcon } from "@/components/ui/Icons";

export interface RecapVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: RecapVideoConfig;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

function getEmbedUrl(rawUrl: string): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace("/", "");
      return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
    }
    if (url.hostname.includes("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v) return `https://www.youtube-nocookie.com/embed/${v}?rel=0`;
      if (url.pathname.startsWith("/embed/")) {
        return `https://www.youtube-nocookie.com${url.pathname}?rel=0`;
      }
    }
    if (url.hostname.includes("vimeo.com")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
    return rawUrl;
  } catch {
    return null;
  }
}

export default function RecapVideoModal({
  isOpen,
  onClose,
  config,
  triggerRef,
}: RecapVideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [videoError, setVideoError] = useState(false);

  // Reset error state whenever modal re-opens for a fresh attempt
  useEffect(() => {
    if (!isOpen) return;
    const raf = window.requestAnimationFrame(() => setVideoError(false));
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen]);

  // Body scroll lock, initial focus, focus trap, Escape close, and focus restoration
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const prevFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const triggerEl = triggerRef?.current ?? null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], video, iframe, [tabindex]:not([tabindex="-1"])',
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
      if (triggerEl) {
        triggerEl.focus();
      } else {
        prevFocus?.focus();
      }
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const hasLocalVideo =
    config.sourceType === "local" && Boolean(config.localVideoPath.trim()) && !videoError;
  const embedUrl =
    config.sourceType === "external" ? getEmbedUrl(config.externalVideoUrl) : null;
  const hasExternalVideo = Boolean(embedUrl) && !videoError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recap-modal-title"
      aria-describedby="recap-modal-caption"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090909]/95 p-4 backdrop-blur-none sm:p-6 md:p-10"
      style={{ fontFamily: '"Google Sans", system-ui, sans-serif' }}
    >
      <div
        ref={dialogRef}
        className="exp-modal-enter relative flex w-full max-w-[1040px] flex-col overflow-hidden rounded-2xl border border-[rgba(243,242,238,0.18)] bg-[#111111]"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(243,242,238,0.10)] bg-[#111111] px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <h3
              id="recap-modal-title"
              className="truncate text-[15px] font-medium tracking-[-0.01em] text-[#F3F2EE] sm:text-[16px]"
            >
              {config.title}
            </h3>
            {config.isTemporaryVideo && hasLocalVideo && (
              <span className="hidden shrink-0 rounded-full border border-[rgba(243,242,238,0.14)] bg-[#181818] px-2.5 py-0.5 text-[11px] text-[rgba(243,242,238,0.68)] sm:inline-flex">
                Temporary preview
              </span>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close recap video modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.16)] bg-[#090909] text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.32)] hover:bg-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4384F3]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* 16:9 Lazy Media Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090909]">
          {hasLocalVideo ? (
            <video
              controls
              playsInline
              preload="metadata"
              poster={config.posterUrl}
              onError={() => setVideoError(true)}
              className="h-full w-full bg-[#090909] object-contain"
            >
              {config.localWebmPath && (
                <source src={config.localWebmPath} type="video/webm" />
              )}
              <source src={config.localVideoPath} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          ) : hasExternalVideo && embedUrl ? (
            <iframe
              src={embedUrl}
              title={config.title}
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              onError={() => setVideoError(true)}
              className="h-full w-full border-0 bg-[#090909]"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center p-6 sm:p-10">
              {config.posterUrl && (
                <Image
                  src={config.posterUrl}
                  alt={config.posterAlt}
                  fill
                  sizes="(max-width: 1040px) 100vw, 1040px"
                  className="object-cover opacity-[0.22] brightness-[0.7]"
                />
              )}
              <div className="relative z-10 flex max-w-[460px] flex-col items-center gap-4 rounded-xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-6 text-center sm:p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(243,242,238,0.16)] bg-[#181818] text-[#FABB05]">
                  <InfoIcon className="h-5 w-5" />
                </span>
                <div className="space-y-2">
                  <h4 className="text-[18px] font-medium tracking-[-0.02em] text-[#F3F2EE]">
                    {videoError
                      ? "Video source could not be loaded"
                      : config.fallbackHeading}
                  </h4>
                  <p className="text-[14px] leading-5 text-[rgba(243,242,238,0.68)]">
                    {videoError
                      ? "Your browser could not decode or fetch the configured video source. Verify the codec (H.264/AAC MP4 or WebM) and file path in config/gallery.ts."
                      : config.fallbackMessage}
                  </p>
                </div>
                <p className="font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.48)]">
                  config/gallery.ts → GALLERY_CONFIG.recap
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Caption Row */}
        <div className="flex flex-col gap-2 border-t border-[rgba(243,242,238,0.08)] bg-[#111111] px-4 py-3 text-[12px] leading-5 text-[rgba(243,242,238,0.62)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p id="recap-modal-caption" className="max-w-[68ch]">
            {config.caption}
          </p>
          <span className="shrink-0 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.48)]">
            ESC to close
          </span>
        </div>
      </div>
    </div>
  );
}
