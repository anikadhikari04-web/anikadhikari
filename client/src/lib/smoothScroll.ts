import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

let activeLenis: Lenis | null = null;

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function initLenisWithGSAP(): () => void {
  if (typeof window === "undefined") return () => {};

  const profile = getDeviceMotionProfile();

  if (!profile.enableLenis) {
    activeLenis = null;
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.35,
  });

  activeLenis = lenis;

  const onLenisScroll = () => {
    ScrollTrigger.update();
  };
  lenis.on("scroll", onLenisScroll);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.off("scroll", onLenisScroll);
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
  };
}

export function scrollToPosition(
  target: number | string | HTMLElement,
  options: { offset?: number; immediate?: boolean } = {}
) {
  const { offset = 0, immediate = false } = options;

  if (activeLenis) {
    activeLenis.scrollTo(target, { offset, immediate });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({
      top: Math.max(0, target + offset),
      behavior: immediate ? "auto" : "smooth",
    });
    return;
  }

  const el =
    typeof target === "string"
      ? document.querySelector<HTMLElement>(target)
      : target;
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: immediate ? "auto" : "smooth",
    });
  }
}
