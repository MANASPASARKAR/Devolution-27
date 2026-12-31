import type { AccentColor } from "@/config/site";
import { GDG_ACCENTS } from "@/config/site";

export interface StatusBadgeProps {
  label: string;
  accent?: AccentColor;
  /** Render a subtle muted dot when no brand accent is needed. */
  muted?: boolean;
  className?: string;
}

/**
 * Minimal DESIGN.md v2.2 status chip with a single 6px indicator dot.
 */
export function StatusBadge({
  label,
  accent,
  muted = false,
  className = "",
}: StatusBadgeProps) {
  const dotClass = muted
    ? "bg-[rgba(243,242,238,0.38)]"
    : accent
      ? GDG_ACCENTS[accent].dot
      : "bg-[#FABB05]";

  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(243,242,238,0.08)] bg-[#111111] px-2.5 py-1 text-[12px] leading-4 text-[rgba(243,242,238,0.78)] ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
      />
      <span>{label}</span>
    </span>
  );
}
