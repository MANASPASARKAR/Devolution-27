"use client";

import { useState } from "react";
import Image from "next/image";
import { GDG_ACCENTS, type AccentColor } from "@/config/site";

interface SpeakerPortraitProps {
  name: string;
  initials: string;
  imageUrl?: string;
  imageAlt: string;
  objectPosition?: string;
  accent: AccentColor;
  aspectClass?: string;
  sizeLabel?: string;
  compact?: boolean;
}

/**
 * Editorial portrait frame that renders an official 4:5 headshot when provided,
 * or a clean acoustic-ring placeholder monogram for provisional sample profiles
 * so real GDG member photos are never assigned to fictional identities.
 */
export function SpeakerPortrait({
  name,
  initials,
  imageUrl,
  imageAlt,
  objectPosition = "object-top",
  accent,
  aspectClass = "aspect-[4/5]",
  sizeLabel = "PORTRAIT TBA",
  compact = false,
}: SpeakerPortraitProps) {
  const [failed, setFailed] = useState(false);
  const accentHex = GDG_ACCENTS[accent].hex;
  const showImage = Boolean(imageUrl) && !failed;

  return (
    <div
      className={`ss-portrait-frame relative w-full overflow-hidden rounded-xl border border-[rgba(243,242,238,0.12)] bg-[#181818] ${aspectClass}`}
    >
      {showImage && imageUrl ? (
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
          onError={() => setFailed(true)}
          className={`ss-portrait-art object-cover brightness-[0.88] ${objectPosition}`}
        />
      ) : (
        <div
          className="ss-cavity-dots ss-portrait-art relative flex h-full w-full flex-col items-center justify-center p-4"
          role="img"
          aria-label={`Placeholder portrait frame for ${name}`}
        >
          {/* Minimalist concentric acoustic wave SVG */}
          <svg
            viewBox="0 0 220 260"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <circle
              cx="110"
              cy="122"
              r="92"
              stroke="rgba(243,242,238,0.06)"
              strokeWidth="1"
            />
            <circle
              cx="110"
              cy="122"
              r="68"
              stroke="rgba(243,242,238,0.1)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <circle
              cx="110"
              cy="122"
              r="46"
              stroke={accentHex}
              strokeOpacity="0.48"
              strokeWidth="1.2"
            />
            {/* Minimal horizon / shoulder arc */}
            <path
              d="M52 232 C58 192, 82 178, 110 178 C138 178, 162 192, 168 232"
              stroke="rgba(243,242,238,0.18)"
              strokeWidth="1.2"
            />
            <circle
              cx="110"
              cy="122"
              r="30"
              fill="#111111"
              stroke="rgba(243,242,238,0.22)"
              strokeWidth="1"
            />
          </svg>

          <span className={`relative z-10 font-medium tracking-[-0.03em] text-[#F3F2EE] ${compact ? "mt-0 text-[16px]" : "-mt-4 text-[clamp(1.35rem,2.4vw,1.9rem)]"}`}>
            {initials}
          </span>

          {!compact && (
            <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between font-mono text-[9px] tracking-[0.06em] text-[rgba(243,242,238,0.48)]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accentHex }}
                />
                {sizeLabel}
              </span>
              <span>4:5</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
