"use client";

import { useState } from "react";
import Image from "next/image";
import type { EventArtworkVariant } from "@/config/home";
import { GDG_ACCENTS, type AccentColor } from "@/config/site";

export interface SafeMediaFrameProps {
  src?: string;
  alt?: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  children: React.ReactNode;
}

/**
 * Displays a configurable photograph when present and valid; automatically
 * falls back to intentional custom SVG artwork when empty or unavailable.
 */
export function SafeMediaFrame({
  src,
  alt = "",
  sizes,
  className = "",
  imgClassName = "",
  priority = false,
  children,
}: SafeMediaFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasValidSrc = Boolean(src && src.trim().length > 0 && failedSrc !== src);

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {hasValidSrc && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailedSrc(src)}
          className={`exp-media-img object-cover brightness-[0.76] ${imgClassName}`}
        />
      ) : (
        children
      )}
    </div>
  );
}

/**
 * Custom Swiss-editorial technical drafting artwork for Hackathon.
 * Two depth layers (`data-parallax-layer`) respond subtly to desktop cursor movement,
 * while `[data-draw-path]` strokes draw progressively on scroll.
 */
export function HackathonBlueprintArtwork({ accent = "red" }: { accent?: AccentColor }) {
  const accentHex = GDG_ACCENTS[accent].hex;

  return (
    <svg
      viewBox="0 0 640 380"
      fill="none"
      aria-hidden="true"
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Subtle architectural coordinate rules (outer plane) */}
      <g data-parallax-layer="outer">
        {/* Horizontal hairlines */}
        <line x1="0" y1="68" x2="640" y2="68" stroke="rgba(243,242,238,0.06)" strokeWidth="1" />
        <line x1="0" y1="190" x2="640" y2="190" stroke="rgba(243,242,238,0.08)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="0" y1="312" x2="640" y2="312" stroke="rgba(243,242,238,0.06)" strokeWidth="1" />

        {/* Vertical hairlines */}
        <line x1="112" y1="0" x2="112" y2="380" stroke="rgba(243,242,238,0.06)" strokeWidth="1" />
        <line x1="320" y1="0" x2="320" y2="380" stroke="rgba(243,242,238,0.08)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="528" y1="0" x2="528" y2="380" stroke="rgba(243,242,238,0.06)" strokeWidth="1" />

        {/* Framing corner ticks */}
        <path d="M28 52 V32 H48" stroke="rgba(243,242,238,0.22)" strokeWidth="1.2" />
        <path d="M592 32 H612 V52" stroke="rgba(243,242,238,0.22)" strokeWidth="1.2" />
        <path d="M28 328 V348 H48" stroke="rgba(243,242,238,0.22)" strokeWidth="1.2" />
        <path d="M592 348 H612 V328" stroke="rgba(243,242,238,0.22)" strokeWidth="1.2" />

        {/* Background blueprint module boxes */}
        <rect
          x="136"
          y="90"
          width="112"
          height="64"
          rx="4"
          fill="#141414"
          stroke="rgba(243,242,238,0.12)"
          strokeWidth="1"
        />
        <line x1="152" y1="112" x2="210" y2="112" stroke="rgba(243,242,238,0.28)" strokeWidth="1.4" />
        <line x1="152" y1="126" x2="188" y2="126" stroke="rgba(243,242,238,0.14)" strokeWidth="1.2" />
        <line x1="152" y1="138" x2="226" y2="138" stroke="rgba(243,242,238,0.14)" strokeWidth="1.2" />

        <rect
          x="396"
          y="224"
          width="112"
          height="64"
          rx="4"
          fill="#141414"
          stroke="rgba(243,242,238,0.12)"
          strokeWidth="1"
        />
        <line x1="412" y1="246" x2="478" y2="246" stroke="rgba(243,242,238,0.28)" strokeWidth="1.4" />
        <line x1="412" y1="260" x2="452" y2="260" stroke="rgba(243,242,238,0.14)" strokeWidth="1.2" />
        <line x1="412" y1="272" x2="486" y2="272" stroke="rgba(243,242,238,0.14)" strokeWidth="1.2" />
      </g>

      {/* Scroll-drawn branching architecture / git-sprint tracks */}
      <g data-parallax-layer="mid">
        {/* Main horizontal spine */}
        <path
          data-draw-path
          d="M64 190 H212 C236 190 246 122 270 122 H396 C420 122 434 190 458 190 H576"
          stroke="rgba(243,242,238,0.48)"
          strokeWidth="1.6"
        />
        {/* Lower sprint branch */}
        <path
          data-draw-path
          d="M174 190 C206 190 218 256 248 256 H396"
          stroke={accentHex}
          strokeWidth="1.6"
        />
        {/* Upper fast-iteration branch */}
        <path
          data-draw-path
          d="M248 122 H320 V190"
          stroke="rgba(243,242,238,0.26)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        {/* Verification merge arc */}
        <path
          data-draw-path
          d="M508 256 C538 256 544 190 576 190"
          stroke={accentHex}
          strokeWidth="1.6"
        />

        {/* Branch Junction Nodes */}
        <circle cx="64" cy="190" r="5" fill="#181818" stroke="rgba(243,242,238,0.65)" strokeWidth="1.5" />
        <circle cx="174" cy="190" r="5.5" fill="#181818" stroke={accentHex} strokeWidth="1.8" />
        <circle cx="396" cy="122" r="4.5" fill="#F3F2EE" />
        <circle cx="576" cy="190" r="6" fill={accentHex} />
        <circle cx="576" cy="190" r="11" stroke={accentHex} strokeOpacity="0.4" strokeWidth="1" />
      </g>

      {/* Foreground rectilinear code-bracket monolith (inner plane) */}
      <g data-parallax-layer="inner">
        <rect
          x="266"
          y="142"
          width="108"
          height="96"
          rx="8"
          fill="#111111"
          stroke="rgba(243,242,238,0.28)"
          strokeWidth="1.2"
        />
        {/* Inner header tick inside terminal frame */}
        <line x1="266" y1="164" x2="374" y2="164" stroke="rgba(243,242,238,0.12)" strokeWidth="1" />
        <circle cx="282" cy="153" r="2.2" fill={accentHex} />
        <circle cx="292" cy="153" r="2.2" fill="rgba(243,242,238,0.22)" />
        <circle cx="302" cy="153" r="2.2" fill="rgba(243,242,238,0.22)" />

        {/* Architectural geometric code mark </> */}
        <path
          d="M302 184 L288 199 L302 214"
          stroke="#F3F2EE"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M338 184 L352 199 L338 214"
          stroke="#F3F2EE"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M326 179 L314 219"
          stroke={accentHex}
          strokeWidth="2.2"
          strokeLinecap="square"
        />

        {/* Minimal drafting labels (tabular geometric mono) */}
        <text
          x="64"
          y="174"
          fill="rgba(243,242,238,0.52)"
          fontSize="10.5"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="0.06em"
        >
          INIT
        </text>
        <text
          x="320"
          y="104"
          textAnchor="middle"
          fill="rgba(243,242,238,0.62)"
          fontSize="10.5"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="0.06em"
        >
          BUILD.27
        </text>
        <text
          x="576"
          y="168"
          textAnchor="end"
          fill="rgba(243,242,238,0.72)"
          fontSize="10.5"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="0.06em"
        >
          DEMO
        </text>
        <text
          x="320"
          y="279"
          textAnchor="middle"
          fill="rgba(243,242,238,0.48)"
          fontSize="9.5"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="0.05em"
        >
          ITERATE / REVIEW
        </text>
      </g>
    </svg>
  );
}

/**
 * Custom editorial acoustic-stage artwork for Speakers & Sessions.
 * Layered semicircular auditorium rings radiating from a focal blue stage node.
 */
export function SpeakersAcousticArtwork({ accent = "blue" }: { accent?: AccentColor }) {
  const accentHex = GDG_ACCENTS[accent].hex;

  return (
    <svg
      viewBox="0 0 640 360"
      fill="none"
      aria-hidden="true"
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Subtle architectural baseline & stage axis */}
      <line x1="48" y1="304" x2="592" y2="304" stroke="rgba(243,242,238,0.18)" strokeWidth="1.2" />
      <line x1="320" y1="36" x2="320" y2="328" stroke="rgba(243,242,238,0.08)" strokeWidth="1" strokeDasharray="3 5" />

      {/* Concentric auditorium seating / acoustic resonance arcs */}
      <g data-acoustic-rings>
        <path
          data-draw-path
          d="M254 304 A66 66 0 0 1 386 304"
          stroke={accentHex}
          strokeWidth="1.6"
        />
        <path
          data-draw-path
          d="M204 304 A116 116 0 0 1 436 304"
          stroke="rgba(243,242,238,0.34)"
          strokeWidth="1.2"
        />
        <path
          data-draw-path
          d="M150 304 A170 170 0 0 1 490 304"
          stroke="rgba(243,242,238,0.22)"
          strokeWidth="1.1"
        />
        <path
          data-draw-path
          d="M96 304 A224 224 0 0 1 544 304"
          stroke="rgba(243,242,238,0.12)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </g>

      {/* Soundwave vertical register ticks on upper flanks */}
      <g stroke="rgba(243,242,238,0.18)" strokeWidth="1.2">
        <line x1="88" y1="74" x2="88" y2="96" />
        <line x1="98" y1="62" x2="98" y2="108" />
        <line x1="108" y1="78" x2="108" y2="92" />
        <line x1="118" y1="68" x2="118" y2="102" />
        <line x1="128" y1="80" x2="128" y2="90" />

        <line x1="512" y1="78" x2="512" y2="92" />
        <line x1="522" y1="66" x2="522" y2="104" />
        <line x1="532" y1="74" x2="532" y2="96" />
        <line x1="542" y1="62" x2="542" y2="108" />
        <line x1="552" y1="78" x2="552" y2="92" />
      </g>

      {/* Minimal podium / microphone focal geometry */}
      <rect
        x="298"
        y="252"
        width="44"
        height="52"
        rx="22"
        fill="#111111"
        stroke="rgba(243,242,238,0.28)"
        strokeWidth="1.2"
      />
      <circle cx="320" cy="274" r="7" fill={accentHex} />
      <circle cx="320" cy="274" r="13" stroke={accentHex} strokeOpacity="0.4" strokeWidth="1" />

      {/* Quiet seat/conversation node markers on the arc */}
      <circle cx="238" cy="222" r="3.5" fill="#F3F2EE" />
      <circle cx="402" cy="222" r="3.5" fill="#F3F2EE" />
      <circle cx="320" cy="134" r="3.5" fill="rgba(243,242,238,0.62)" />
      <circle cx="176" cy="212" r="3" fill="rgba(243,242,238,0.36)" />
      <circle cx="464" cy="212" r="3" fill="rgba(243,242,238,0.36)" />

      {/* Editorial axis labels */}
      <text
        x="48"
        y="328"
        fill="rgba(243,242,238,0.5)"
        fontSize="11"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.06em"
      >
        MAIN STAGE
      </text>
      <text
        x="592"
        y="328"
        textAnchor="end"
        fill="rgba(243,242,238,0.5)"
        fontSize="11"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.06em"
      >
        TALKS + Q&amp;A
      </text>
    </svg>
  );
}

/**
 * Custom architectural networking / pathway diagram for Job Fair.
 * Connects student talent coordinates to hiring team booths via crisp orthogonal paths.
 */
export function JobFairNetworkArtwork({ accent = "green" }: { accent?: AccentColor }) {
  const accentHex = GDG_ACCENTS[accent].hex;

  return (
    <svg
      viewBox="0 0 440 160"
      fill="none"
      aria-hidden="true"
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Orthogonal connection grid lines */}
      <path
        data-draw-path
        d="M52 44 H164 V80 H276 V44 H388"
        stroke="rgba(243,242,238,0.34)"
        strokeWidth="1.2"
      />
      <path
        data-draw-path
        d="M52 116 H120 V80 H320 V116 H388"
        stroke={accentHex}
        strokeWidth="2"
      />
      <line x1="220" y1="20" x2="220" y2="140" stroke="rgba(243,242,238,0.08)" strokeWidth="1" strokeDasharray="3 4" />

      {/* Candidate / Talent nodes (left column) */}
      <rect x="28" y="30" width="24" height="28" rx="4" fill="#111111" stroke="rgba(243,242,238,0.34)" strokeWidth="1.2" />
      <rect x="28" y="102" width="24" height="28" rx="4" fill="#111111" stroke="rgba(243,242,238,0.34)" strokeWidth="1.2" />
      <circle cx="40" cy="44" r="3" fill="#F3F2EE" />
      <circle cx="40" cy="116" r="3" fill="#F3F2EE" />

      {/* Center meeting hub */}
      <rect
        x="184"
        y="56"
        width="72"
        height="48"
        rx="8"
        fill="#111111"
        stroke="rgba(243,242,238,0.32)"
        strokeWidth="1.2"
      />
      <circle cx="220" cy="80" r="6.5" fill={accentHex} />
      <circle cx="220" cy="80" r="12.5" stroke="rgba(243,242,238,0.38)" strokeWidth="1" />

      {/* Partner team nodes (right column) */}
      <rect x="388" y="30" width="24" height="28" rx="4" fill="#111111" stroke={accentHex} strokeWidth="1.6" />
      <rect x="388" y="102" width="24" height="28" rx="4" fill="#111111" stroke={accentHex} strokeWidth="1.6" />
      <circle cx="400" cy="44" r="3.2" fill="#F3F2EE" stroke={accentHex} strokeWidth="1.4" />
      <circle cx="400" cy="116" r="3.2" fill="#F3F2EE" stroke={accentHex} strokeWidth="1.4" />

      <text
        x="40"
        y="148"
        textAnchor="middle"
        fill="rgba(243,242,238,0.44)"
        fontSize="8.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.05em"
      >
        BUILDERS
      </text>
      <text
        x="220"
        y="148"
        textAnchor="middle"
        fill="rgba(243,242,238,0.56)"
        fontSize="8.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.05em"
      >
        1:1 CONNECT
      </text>
      <text
        x="400"
        y="148"
        textAnchor="middle"
        fill="rgba(243,242,238,0.44)"
        fontSize="8.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.05em"
      >
        TEAMS
      </text>
    </svg>
  );
}

/**
 * Resolves the configured custom SVG artwork component for an event experience.
 */
export function EventExperienceArtwork({
  variant,
  accent,
}: {
  variant: EventArtworkVariant;
  accent: AccentColor;
}) {
  switch (variant) {
    case "hackathon-blueprint":
      return <HackathonBlueprintArtwork accent={accent} />;
    case "speakers-acoustic":
      return <SpeakersAcousticArtwork accent={accent} />;
    case "jobfair-network":
      return <JobFairNetworkArtwork accent={accent} />;
  }
}

/**
 * Architectural bust frame fallback for unconfirmed speaker portrait slots.
 */
export function SpeakerPortraitFallback({ label }: { label: string }) {
  return (
    <div className="dg-cavity-dots flex h-full w-full flex-col items-center justify-center gap-1.5 text-[rgba(243,242,238,0.32)]">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="h-8 w-8"
      >
        <circle cx="24" cy="18" r="6.5" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M11 39 C11 31.8 16.8 28 24 28 C31.2 28 37 31.8 37 39"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span className="tabular-nums text-[10px] tracking-[0.04em] text-[rgba(243,242,238,0.4)]">
        {label}
      </span>
    </div>
  );
}
