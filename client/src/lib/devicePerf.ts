export type PerfTier = "high" | "balanced" | "low";

export interface DeviceMotionProfile {
  tier: PerfTier;
  reducedMotion: boolean;
  isTouch: boolean;
  isMobileViewport: boolean;
  maxPixelRatio: number;
  enableShadows: boolean;
  enableLenis: boolean;
  curveSegments: number;
}

/**
 * Evaluates hardware concurrency, device memory, data-saver, touch capability,
 * and `prefers-reduced-motion` so Three.js & GSAP scale smoothly on phones
 * and low-end devices without draining battery or dropping frames.
 */
export function getDeviceMotionProfile(): DeviceMotionProfile {
  if (typeof window === "undefined") {
    return {
      tier: "high",
      reducedMotion: false,
      isTouch: false,
      isMobileViewport: false,
      maxPixelRatio: 2,
      enableShadows: true,
      enableLenis: true,
      curveSegments: 28,
    };
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const isMobileViewport = window.innerWidth < 768;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const cores = navigator.hardwareConcurrency || 4;
  const memory = nav.deviceMemory || 4;
  const saveData = Boolean(nav.connection?.saveData);

  const isLowEnd = reducedMotion || saveData || cores <= 2 || memory <= 2;
  const isBalanced = !isLowEnd && (isMobileViewport || isTouch || cores <= 4 || memory <= 4);

  const tier: PerfTier = isLowEnd ? "low" : isBalanced ? "balanced" : "high";

  return {
    tier,
    reducedMotion,
    isTouch,
    isMobileViewport,
    maxPixelRatio: tier === "low" ? 1 : tier === "balanced" ? 1.35 : Math.min(window.devicePixelRatio || 1, 2),
    enableShadows: tier === "high",
    // Native momentum scroll is already optimal on coarse touch screens
    enableLenis: !reducedMotion && !isTouch && tier !== "low",
    curveSegments: tier === "low" ? 14 : tier === "balanced" ? 20 : 28,
  };
}
