import { useEffect, type CSSProperties } from "react";
import { initWinterSnow } from "@/lib/winterSnowEngine";

/**
 * Global 60fps 3-Plane Physics Snowfall Canvas (`z-index: 50`, `pointer-events: none`).
 * Mounts once at root; clean teardown on unmount; throttles mobile & low-tier devices.
 */
export function WinterSnowfallOverlay() {
  useEffect(() => {
    const snow = initWinterSnow({
      intensity: 1.0,
      wind: 0.32,
      mouseRepelRadius: 110,
      zIndex: 50,
    });
    return () => {
      snow.destroy();
    };
  }, []);

  return null;
}

interface TwinkleSpot {
  leftPct: number;
  topPct: number;
  color: string;
  delay: string;
  dur: string;
}

// Staggered warm gold, ruby red, and emerald green glow blooms synchronized over the 3D fairy lights
const FAIRY_TWINKLE_SPOTS: TwinkleSpot[] = [
  { leftPct: 5.5, topPct: 46, color: "rgba(239, 68, 68, 0.72)", delay: "0s", dur: "2.4s" },
  { leftPct: 16.5, topPct: 42, color: "rgba(251, 191, 36, 0.78)", delay: "0.7s", dur: "2.8s" },
  { leftPct: 24.5, topPct: 54, color: "rgba(34, 197, 94, 0.68)", delay: "1.3s", dur: "3.1s" },
  { leftPct: 37.5, topPct: 50, color: "rgba(251, 191, 36, 0.76)", delay: "0.4s", dur: "2.6s" },
  { leftPct: 49.5, topPct: 62, color: "rgba(239, 68, 68, 0.74)", delay: "1.1s", dur: "2.5s" },
  { leftPct: 61.5, topPct: 52, color: "rgba(34, 197, 94, 0.68)", delay: "0.2s", dur: "3.0s" },
  { leftPct: 72.5, topPct: 54, color: "rgba(251, 191, 36, 0.78)", delay: "1.5s", dur: "2.4s" },
  { leftPct: 83.5, topPct: 40, color: "rgba(239, 68, 68, 0.72)", delay: "0.8s", dur: "2.9s" },
  { leftPct: 94.5, topPct: 50, color: "rgba(251, 191, 36, 0.75)", delay: "1.7s", dur: "2.7s" },
];

/**
 * Festive Christmas fairy string lights:
 * - `variant="hero"`: Exact Target dual-garland blinking SVG (`hero-christmas-lights.svg`) with central facet gap.
 * - `variant="garland"`: Photorealistic 3D twisted fairy light garland (`10-christmas-lights-3d.webp`) for Doors & Footer.
 */
export function ChristmasStringLights({
  variant = "garland",
  className = "",
}: {
  variant?: "hero" | "garland";
  className?: string;
}) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-hidden w-full h-14 sm:h-24 lg:h-[9.5vw] max-h-40 ${className}`}
      >
        <img
          src="/assets/winter/hero-christmas-lights.svg"
          alt=""
          draggable="false"
          className="w-full h-full object-fill block select-none"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden w-full h-14 sm:h-16 lg:h-20 ${className}`}
    >
      <div className="relative w-full h-full">
        <div
          className="christmas-lights-bar--pulse w-full h-full select-none"
          style={{
            backgroundImage: 'url("/assets/winter/10-christmas-lights-3d.webp")',
            backgroundRepeat: "repeat-x",
            backgroundPosition: "top center",
            backgroundSize: "auto 100%",
          }}
        />

        {FAIRY_TWINKLE_SPOTS.map((spot, idx) => (
          <span
            key={idx}
            style={
              {
                left: `${spot.leftPct}%`,
                top: `${spot.topPct}%`,
                background: `radial-gradient(circle, ${spot.color} 0%, transparent 68%)`,
                "--blink-delay": spot.delay,
                "--blink-dur": spot.dur,
              } as CSSProperties
            }
            className="bulb-twinkle hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full mix-blend-screen"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Photorealistic 3D accumulated snow caps mapped to exact kit assets (`01..04`, `09`) + Target spiral gift box.
 * Every overlay stays pointer-events: none and user-select: none.
 */
export function SnowCap({
  variant = "pill",
  className = "",
}: {
  variant?:
    | "notepad"
    | "wide"
    | "pill"
    | "badge"
    | "navpill"
    | "navcircle"
    | "text-bar"
    | "text-icicles";
  className?: string;
}) {
  if (variant === "notepad") {
    return (
      <>
        {/* Miniature festive red-and-gold Christmas gift sitting IN / behind the front snow crest */}
        <img
          src="/assets/winter/hero-gift-red-single.webp"
          alt=""
          aria-hidden="true"
          draggable="false"
          className="snow-overlay -top-[22px] sm:-top-[28px] right-4 sm:right-7 w-11 sm:w-14 h-auto max-w-none z-[18]"
        />
        {/* Sculpted snow ridge hugging directly down onto the spiral notepad top rim (zero floating gap) */}
        <img
          src="/assets/winter/01-snow-spiral-card-top.webp"
          alt=""
          aria-hidden="true"
          draggable="false"
          className={`snow-overlay top-[2px] sm:top-[3px] -left-[1.5%] w-[103%] max-w-none h-[26px] sm:h-[32px] object-fill z-[24] ${className}`}
        />
      </>
    );
  }

  if (variant === "wide") {
    return (
      <img
        src="/assets/winter/02-snow-btn-wide-pill.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className={`snow-overlay -top-[10px] left-[4%] w-[92%] max-w-none h-[15px] sm:h-[17px] object-fill z-25 ${className}`}
      />
    );
  }

  if (variant === "navpill") {
    return (
      <img
        src="/assets/winter/02-snow-btn-wide-pill.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className={`snow-overlay -top-[6px] left-[6%] w-[88%] max-w-none h-[9px] object-fill z-25 ${className}`}
      />
    );
  }

  if (variant === "badge") {
    return (
      <img
        src="/assets/winter/04-snow-badge-small.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className={`snow-overlay -top-[7px] left-[12%] w-[76%] max-w-none h-[10px] object-fill z-25 ${className}`}
      />
    );
  }

  if (variant === "navcircle") {
    return (
      <img
        src="/assets/winter/04-snow-badge-small.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className={`snow-overlay -top-[5px] left-[10%] w-[80%] max-w-none h-[7px] object-fill z-25 ${className}`}
      />
    );
  }

  if (variant === "text-bar") {
    return (
      <img
        src="/assets/winter/09-snow-text-bar.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className={`snow-overlay h-[10px] sm:h-[12px] object-fill max-w-none z-25 ${className}`}
      />
    );
  }

  if (variant === "text-icicles") {
    return (
      <img
        src="/assets/winter/09-snow-text-icicles.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
        className={`snow-overlay h-[12px] sm:h-[15px] object-fill max-w-none z-25 ${className}`}
      />
    );
  }

  // Default medium CTA pill snow cap (03-snow-btn-cta-medium.webp, 11-13px rim height)
  return (
    <img
      src="/assets/winter/03-snow-btn-cta-medium.webp"
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`snow-overlay -top-[8px] left-[8%] w-[84%] max-w-none h-[12px] sm:h-[13px] object-fill z-25 ${className}`}
    />
  );
}

/**
 * Wind-sculpted ground snowdrift banks:
 * - `variant="hero-gifts"`: Target #1 corner snowdrifts with left red+green gifts and right green+beige+red gifts.
 * - `variant="corners"` / `"edge"`: Continuous ground snowdrift rim for Hero/Footer boundaries.
 */
export function SnowdriftBank({
  position = "bottom",
  variant = "edge",
  className = "",
}: {
  position?: "bottom" | "top";
  variant?: "hero-gifts" | "corners" | "edge";
  className?: string;
}) {
  if (variant === "hero-gifts") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none w-full overflow-hidden h-24 sm:h-28 md:h-32 flex items-end ${className}`}
      >
        <img
          src="/assets/winter/05-snow-floating-ground-drifts.svg"
          alt=""
          draggable="false"
          className="w-full h-14 sm:h-20 md:h-[92px] object-fill select-none"
        />
        <img
          src="/assets/winter/hero-floor-left-gifts.webp"
          alt=""
          draggable="false"
          className="absolute bottom-0 left-0 w-[190px] sm:w-[295px] lg:w-[400px] h-auto max-w-none select-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
        />
        <img
          src="/assets/winter/hero-floor-right-gifts.webp"
          alt=""
          draggable="false"
          className="absolute bottom-0 right-0 w-[200px] sm:w-[310px] lg:w-[420px] h-auto max-w-none select-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden ${
        variant === "corners"
          ? "h-14 sm:h-16 md:h-20"
          : position === "top"
          ? "h-6 sm:h-8"
          : "h-10 sm:h-12"
      } ${className}`}
    >
      <img
        src="/assets/winter/05-snow-floating-ground-drifts.svg"
        alt=""
        draggable="false"
        className="w-full h-full object-fill select-none"
      />
    </div>
  );
}
