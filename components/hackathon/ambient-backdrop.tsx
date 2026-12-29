/**
 * Subtle decorative backdrop combining GDG-colored blurred ambient glows,
 * a faint architectural grid, and minimal curved geometric arcs.
 * Keeps #08090B dominant across the viewport.
 */
export function AmbientBackdrop({ variant = "hero" }: { variant?: "hero" | "subpage" }) {
  if (variant === "subpage") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] overflow-hidden"
      >
        <div className="hk-grid-overlay absolute inset-0 opacity-60" />
        <div className="hk-orb hk-orb-blue -left-32 -top-28 h-[380px] w-[380px] opacity-65" />
        <div className="hk-orb hk-orb-green -right-32 top-0 h-[340px] w-[340px] opacity-45" />
        <div className="hk-orb hk-orb-yellow left-1/3 -top-44 h-[280px] w-[280px] opacity-30" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#08090B]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-0 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="hk-grid-overlay absolute inset-0" />

      {/* Restrained Google-colored blurred ambient light sources */}
      <div className="hk-orb hk-orb-blue hk-animate-float -left-36 -top-24 h-[460px] w-[460px] sm:h-[560px] sm:w-[560px]" />
      <div className="hk-orb hk-orb-red hk-animate-float-delayed -right-28 top-8 h-[420px] w-[420px] sm:h-[500px] sm:w-[500px]" />
      <div className="hk-orb hk-orb-yellow left-1/2 top-[260px] h-[360px] w-[360px] -translate-x-1/2 opacity-60 sm:h-[440px] sm:w-[440px]" />
      <div className="hk-orb hk-orb-green right-[12%] top-[420px] h-[320px] w-[320px] opacity-55" />

      {/* Devolution-inspired curved colored arcs & minimal geometric shapes */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-0 h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id="hk-arc-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4285F4" stopOpacity="0" />
            <stop offset="40%" stopColor="#4285F4" stopOpacity="0.45" />
            <stop offset="85%" stopColor="#34A853" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hk-arc-warm" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EA4335" stopOpacity="0" />
            <stop offset="35%" stopColor="#EA4335" stopOpacity="0.34" />
            <stop offset="72%" stopColor="#FBBC05" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FBBC05" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sweeping orbital lines */}
        <path
          d="M-120 560C220 280 580 180 980 260C1190 302 1360 390 1560 510"
          stroke="url(#hk-arc-blue)"
          strokeWidth="1.25"
        />
        <path
          d="M-80 220C280 420 710 510 1120 390C1290 340 1420 260 1540 175"
          stroke="url(#hk-arc-warm)"
          strokeWidth="1.15"
        />

        {/* Subtle geometric hairline circle and nodes */}
        <circle
          cx="1135"
          cy="240"
          r="158"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          cx="1135"
          cy="240"
          r="98"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
        <circle cx="977" cy="240" r="3" fill="#4285F4" fillOpacity="0.8" />
        <circle cx="1293" cy="240" r="2.5" fill="#FBBC05" fillOpacity="0.75" />
        <rect
          x="182"
          y="214"
          width="10"
          height="10"
          rx="2"
          transform="rotate(45 182 214)"
          stroke="#34A853"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle
          cx="256"
          cy="516"
          r="4"
          stroke="#EA4335"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
      </svg>

      {/* Bottom fade into solid #08090B */}
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent to-[#08090B]" />
    </div>
  );
}
