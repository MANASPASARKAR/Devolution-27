import type { TrackArtworkKey } from "@/config/hackathon";

interface TrackArtworkProps {
  artworkKey: TrackArtworkKey;
  accentHex: string;
}

/**
 * Custom crisp SVG engineering schematics tailored for each Hackathon track.
 * Designed to sit cleanly inside #181818 dot-matrix cavities without neon glow.
 */
export function TrackArtwork({ artworkKey, accentHex }: TrackArtworkProps) {
  if (artworkKey === "ai-ml") {
    return (
      <svg
        viewBox="0 0 420 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        {/* Subtle horizontal alignment rails */}
        <line x1="28" y1="44" x2="392" y2="44" stroke="rgba(243,242,238,0.06)" />
        <line x1="28" y1="90" x2="392" y2="90" stroke="rgba(243,242,238,0.06)" />
        <line x1="28" y1="136" x2="392" y2="136" stroke="rgba(243,242,238,0.06)" />

        {/* Input -> Hidden -> Output neural lattice edges */}
        {[44, 90, 136].map((y1) =>
          [34, 72, 110, 148].map((y2) => (
            <line
              key={`l1-${y1}-${y2}`}
              x1="78"
              y1={y1}
              x2="182"
              y2={y2}
              stroke="rgba(243,242,238,0.18)"
              strokeWidth="1"
            />
          )),
        )}
        {[34, 72, 110, 148].map((y1) =>
          [60, 120].map((y2) => (
            <line
              key={`l2-${y1}-${y2}`}
              x1="182"
              y1={y1}
              x2="284"
              y2={y2}
              stroke={accentHex}
              strokeOpacity="0.48"
              strokeWidth="1.1"
            />
          )),
        )}
        {[60, 120].map((y1) => (
          <line
            key={`l3-${y1}`}
            x1="284"
            y1={y1}
            x2="354"
            y2="90"
            stroke="#F3F2EE"
            strokeOpacity="0.62"
            strokeWidth="1.2"
          />
        ))}

        {/* Highlighted inference path */}
        <path
          d="M78 90 L182 72 L284 60 L354 90"
          stroke={accentHex}
          strokeWidth="2"
          strokeLinecap="round"
          className="hk-track-path"
        />

        {/* Nodes */}
        {[44, 90, 136].map((y) => (
          <circle
            key={`in-${y}`}
            cx="78"
            cy={y}
            r="5"
            fill="#181818"
            stroke="#F3F2EE"
            strokeOpacity="0.58"
            strokeWidth="1.25"
          />
        ))}
        {[34, 72, 110, 148].map((y) => (
          <circle
            key={`h1-${y}`}
            cx="182"
            cy={y}
            r={y === 72 ? 6.5 : 4.5}
            fill={y === 72 ? accentHex : "#181818"}
            stroke={y === 72 ? "#F3F2EE" : "rgba(243,242,238,0.45)"}
            strokeWidth="1.25"
          />
        ))}
        {[60, 120].map((y) => (
          <rect
            key={`h2-${y}`}
            x="278"
            y={y - 6}
            width="12"
            height="12"
            rx="2"
            fill={y === 60 ? "#181818" : "#111111"}
            stroke={y === 60 ? accentHex : "rgba(243,242,238,0.5)"}
            strokeWidth="1.3"
          />
        ))}
        <circle
          cx="354"
          cy="90"
          r="9"
          fill="#090909"
          stroke={accentHex}
          strokeWidth="1.6"
        />
        <circle cx="354" cy="90" r="3" fill="#F3F2EE" />

        {/* Engineering labels */}
        <text x="58" y="168" fill="rgba(243,242,238,0.45)" fontSize="9" fontFamily="monospace">
          INPUT
        </text>
        <text x="160" y="168" fill="rgba(243,242,238,0.45)" fontSize="9" fontFamily="monospace">
          ENCODER
        </text>
        <text x="266" y="168" fill="rgba(243,242,238,0.45)" fontSize="9" fontFamily="monospace">
          EVAL
        </text>
        <text x="336" y="168" fill={accentHex} fontSize="9" fontFamily="monospace">
          OUT
        </text>
      </svg>
    );
  }

  if (artworkKey === "cloud-devops") {
    return (
      <svg
        viewBox="0 0 420 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        {/* Pipeline stages */}
        <path
          d="M54 90 H148 M192 90 H228 M272 52 H324 M272 90 H366 M272 128 H324"
          stroke="rgba(243,242,238,0.28)"
          strokeWidth="1.2"
        />
        <path
          d="M54 90 H228 L272 52 H356"
          stroke={accentHex}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="hk-track-path"
        />

        {/* Source node */}
        <rect x="34" y="68" width="44" height="44" rx="8" fill="#111111" stroke="rgba(243,242,238,0.36)" strokeWidth="1.2" />
        <text x="45" y="94" fill="#F3F2EE" fontSize="10" fontFamily="monospace">
          GIT
        </text>

        {/* Build container */}
        <rect x="130" y="62" width="66" height="56" rx="8" fill="#111111" stroke={accentHex} strokeWidth="1.35" />
        <rect x="142" y="74" width="18" height="12" rx="2" fill="rgba(243,242,238,0.12)" stroke="rgba(243,242,238,0.4)" />
        <rect x="166" y="74" width="18" height="12" rx="2" fill="rgba(243,242,238,0.12)" stroke="rgba(243,242,238,0.4)" />
        <rect x="142" y="92" width="42" height="14" rx="2" fill={accentHex} fillOpacity="0.22" stroke={accentHex} />

        {/* Load balancer diamond */}
        <polygon
          points="250,64 276,90 250,116 224,90"
          fill="#090909"
          stroke="#F3F2EE"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />
        <circle cx="250" cy="90" r="3" fill={accentHex} />

        {/* Cluster replica pods */}
        {[
          { y: 36, label: "POD-A", active: true },
          { y: 74, label: "POD-B", active: false },
          { y: 112, label: "POD-C", active: false },
        ].map((pod) => (
          <g key={pod.label}>
            <rect
              x="324"
              y={pod.y}
              width="66"
              height="32"
              rx="6"
              fill="#111111"
              stroke={pod.active ? accentHex : "rgba(243,242,238,0.28)"}
              strokeWidth="1.2"
            />
            <circle
              cx="336"
              cy={pod.y + 16}
              r="3"
              fill={pod.active ? accentHex : "#236232"}
            />
            <text
              x="345"
              y={pod.y + 19}
              fill="rgba(243,242,238,0.78)"
              fontSize="9"
              fontFamily="monospace"
            >
              {pod.label}
            </text>
          </g>
        ))}

        <text x="34" y="160" fill="rgba(243,242,238,0.45)" fontSize="9" fontFamily="monospace">
          COMMIT → BUILD → ROUTE → OBSERVE
        </text>
      </svg>
    );
  }

  if (artworkKey === "cybersecurity") {
    return (
      <svg
        viewBox="0 0 420 180"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        {/* Concentric perimeter rings */}
        <circle cx="210" cy="88" r="68" stroke="rgba(243,242,238,0.12)" strokeDasharray="4 6" />
        <circle cx="210" cy="88" r="46" stroke="rgba(243,242,238,0.22)" />

        {/* Verification rails */}
        <path d="M52 88 H160 M260 88 H368" stroke="rgba(243,242,238,0.28)" strokeWidth="1.2" />

        {/* Hexagonal shield core */}
        <path
          d="M210 38 L248 56 V94 C248 118 232 132 210 142 C188 132 172 118 172 94 V56 Z"
          fill="#111111"
          stroke={accentHex}
          strokeWidth="1.75"
          className="hk-track-path"
        />
        <path
          d="M210 54 L234 65 V92 C234 108 223 118 210 125 C197 118 186 108 186 92 V65 Z"
          fill="#181818"
          stroke="rgba(243,242,238,0.28)"
          strokeWidth="1.1"
        />
        <rect x="201" y="84" width="18" height="14" rx="2" stroke="#F3F2EE" strokeWidth="1.35" />
        <path d="M204 84 V78 A6 6 0 0 1 216 78 V84" stroke={accentHex} strokeWidth="1.4" />

        {/* Left & right endpoint blocks */}
        <rect x="34" y="70" width="54" height="36" rx="6" fill="#111111" stroke="rgba(243,242,238,0.3)" />
        <text x="45" y="91" fill="rgba(243,242,238,0.78)" fontSize="9" fontFamily="monospace">
          REQ
        </text>
        <rect x="332" y="70" width="54" height="36" rx="6" fill="#111111" stroke="rgba(243,242,238,0.3)" />
        <text x="341" y="91" fill={accentHex} fontSize="9" fontFamily="monospace">
          VERIFIED
        </text>

        <text x="150" y="168" fill="rgba(243,242,238,0.45)" fontSize="9" fontFamily="monospace">
          ZERO-TRUST · SIGNED PROOF
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Blueprint modular grid */}
      {[70, 140, 210, 280, 350].map((x) => (
        <line key={`vx-${x}`} x1={x} y1="24" x2={x} y2="152" stroke="rgba(243,242,238,0.08)" />
      ))}
      {[46, 90, 134].map((y) => (
        <line key={`hy-${y}`} x1="36" y1={y} x2="384" y2={y} stroke="rgba(243,242,238,0.08)" />
      ))}

      {/* Interconnected open modules */}
      <rect x="64" y="42" width="118" height="44" rx="6" fill="#111111" stroke="rgba(243,242,238,0.36)" strokeWidth="1.2" />
      <rect x="234" y="42" width="124" height="44" rx="6" fill="#111111" stroke={accentHex} strokeWidth="1.4" />
      <rect x="128" y="102" width="164" height="40" rx="6" fill="#111111" stroke="#F3F2EE" strokeOpacity="0.62" strokeWidth="1.2" />

      <path
        d="M182 64 H234 M123 86 V122 H128 M296 86 V122 H292"
        stroke={accentHex}
        strokeWidth="1.75"
        strokeLinecap="round"
        className="hk-track-path"
      />

      <text x="80" y="68" fill="rgba(243,242,238,0.78)" fontSize="10" fontFamily="monospace">
        CIVIC / WEB
      </text>
      <text x="252" y="68" fill="#F3F2EE" fontSize="10" fontFamily="monospace">
        MOBILE / IOT
      </text>
      <text x="158" y="126" fill={accentHex} fontSize="10" fontFamily="monospace">
        OPEN INTERFACE
      </text>

      {/* Corner registration crosses */}
      {[
        [44, 30],
        [376, 30],
        [44, 150],
        [376, 150],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`} stroke="rgba(243,242,238,0.36)" strokeWidth="1">
          <line x1={cx - 4} y1={cy} x2={cx + 4} y2={cy} />
          <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 4} />
        </g>
      ))}
    </svg>
  );
}
