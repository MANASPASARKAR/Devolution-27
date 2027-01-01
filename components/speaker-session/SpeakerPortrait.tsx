"use client";

import { useState } from "react";
import Image from "next/image";

export interface SpeakerPortraitProps {
  imageUrl?: string;
  imageAlt: string;
  fallbackLabel: string;
  isPlaceholder?: boolean;
}

/**
 * Monochrome 3:4 portrait frame using the DESIGN.md #181818 dot-matrix cavity.
 * Renders an architectural silhouette + index fallback whenever imageUrl is
 * empty or fails to load — zero shimmer, gradients, or backdrop blur.
 */
export function SpeakerPortrait({
  imageUrl,
  imageAlt,
  fallbackLabel,
  isPlaceholder = false,
}: SpeakerPortraitProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(imageUrl && imageUrl.trim().length > 0 && !failed);

  return (
    <div className="dg-cavity-dots relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.08)]">
      {showImage ? (
        <Image
          src={imageUrl!}
          alt={imageAlt}
          fill
          sizes="(max-width: 767px) 82vw, (max-width: 1023px) 46vw, (max-width: 1279px) 30vw, 270px"
          onError={() => setFailed(true)}
          className="object-cover object-top grayscale brightness-[0.86] transition-[filter,transform] duration-[280ms]"
          style={{ transitionTimingFunction: "var(--ease-master)" }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-between p-4"
        >
          {/* Top hairline metadata bar inside cavity */}
          <div className="flex w-full items-center justify-between text-[11px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.48)]">
            <span className="tabular-nums font-mono">SLOT {fallbackLabel}</span>
            <span className="font-mono">
              {isPlaceholder ? "TBA" : "PORTRAIT"}
            </span>
          </div>

          {/* Restrained monochrome geometric portrait silhouette */}
          <div className="flex flex-col items-center gap-3">
            <svg
              viewBox="0 0 80 88"
              fill="none"
              className="h-20 w-20 text-[rgba(243,242,238,0.22)]"
            >
              <circle
                cx="40"
                cy="26"
                r="14"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M14 78c0-14.36 11.64-26 26-26s26 11.64 26 26"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
            <span className="tabular-nums text-[28px] font-medium leading-none tracking-[-0.03em] text-[rgba(243,242,238,0.28)]">
              {fallbackLabel}
            </span>
          </div>

          {/* Bottom quiet hairline cue */}
          <div className="w-full border-t border-[rgba(243,242,238,0.08)] pt-2.5 text-center text-[11px] leading-4 tracking-[0.02em] text-[rgba(243,242,238,0.48)]">
            Portrait pending confirmation
          </div>
        </div>
      )}
    </div>
  );
}
