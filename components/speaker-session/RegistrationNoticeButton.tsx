"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import { CloseIcon, InfoIcon } from "@/components/ui/Icons";

interface RegistrationNoticeButtonProps {
  label: string;
  sessionTitle?: string;
  futureHref?: string;
  variant?: "primary" | "secondary" | "inline";
  className?: string;
}

/**
 * Accessible temporary trigger for Phase 10 session registration.
 * Portals its dialog to document.body so parent transforms never clip it.
 */
export function RegistrationNoticeButton({
  label,
  sessionTitle,
  futureHref,
  variant = "primary",
  className = "",
}: RegistrationNoticeButtonProps) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { registrationNotice } = SPEAKER_SESSION_CONFIG;
  const targetRoute = futureHref ?? registrationNotice.futureRoutePrefix;

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const variantClasses =
    variant === "primary"
      ? "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors duration-[180ms] hover:bg-[rgba(243,242,238,0.88)]"
      : variant === "secondary"
        ? "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors duration-[180ms] hover:border-[rgba(243,242,238,0.34)] hover:bg-[#111111]"
        : "inline-flex items-center gap-1.5 text-[13px] font-medium text-[rgba(243,242,238,0.78)] transition-colors duration-[180ms] hover:text-[#4384F3]";

  const modal = open ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ss-reg-notice-title"
      aria-describedby="ss-reg-notice-body"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/85 p-4"
      onClick={() => {
        setOpen(false);
        triggerRef.current?.focus();
      }}
    >
      <div
        className="ss-panel-enter w-full max-w-[460px] rounded-2xl border border-[rgba(243,242,238,0.22)] bg-[#111111] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#4384F3]" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.06em] text-[#4384F3]">
                UPCOMING · PHASE 10
              </p>
              <h2
                id="ss-reg-notice-title"
                className="mt-1 text-[19px] font-medium leading-6 tracking-[-0.015em] text-[#F3F2EE]"
              >
                {registrationNotice.title}
              </h2>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close registration notice"
            onClick={() => {
              setOpen(false);
              triggerRef.current?.focus();
            }}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,238,0.14)] text-[rgba(243,242,238,0.68)] hover:text-[#F3F2EE]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <p
          id="ss-reg-notice-body"
          className="mt-4 text-[14px] leading-6 text-[rgba(243,242,238,0.7)]"
        >
          {registrationNotice.body}
        </p>

        {sessionTitle && (
          <div className="mt-4 rounded-xl border border-[rgba(243,242,238,0.1)] bg-[#090909] p-3.5 text-[13px]">
            <p className="font-mono text-[10px] tracking-[0.06em] text-[rgba(243,242,238,0.48)]">
              PRESELECTION TARGET
            </p>
            <p className="mt-1 font-medium text-[#F3F2EE]">{sessionTitle}</p>
            <p className="mt-1 break-all font-mono text-[11px] text-[#4384F3]">
              {targetRoute}
            </p>
          </div>
        )}

        <p className="mt-4 border-l-2 border-[#FABB05] pl-3 text-[12px] leading-5 text-[rgba(243,242,238,0.62)]">
          {registrationNotice.phaseNote}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              triggerRef.current?.focus();
            }}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#F3F2EE] px-5 text-[13px] font-medium text-[#090909] hover:bg-[rgba(243,242,238,0.88)]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={`${variantClasses} ${className}`}
      >
        {label}
      </button>

      {modal && typeof document !== "undefined"
        ? createPortal(modal, document.body)
        : null}
    </>
  );
}
