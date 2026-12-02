import gsap from "gsap";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

/**
 * Shared GSAP motion helpers for anticipation (wind-up) and snappy follow-through.
 * Runs wind-up on pointer press and springs outward on release/click so native
 * navigation, downloads, and window.open calls execute synchronously without popup blocks.
 */
export function triggerAnticipationWindUp(el: HTMLElement | null) {
  const profile = getDeviceMotionProfile();
  if (!el || profile.reducedMotion) return;

  gsap.killTweensOf(el);
  gsap.to(el, {
    scaleX: 0.94,
    scaleY: 0.91,
    y: 2.5,
    duration: 0.08,
    ease: "power2.in",
    overwrite: "auto",
  });
}

export function triggerAnticipationRelease(el: HTMLElement | null) {
  const profile = getDeviceMotionProfile();
  if (!el || profile.reducedMotion) return;

  gsap.killTweensOf(el);
  const tl = gsap.timeline();
  tl.to(el, {
    scaleX: 1.04,
    scaleY: 0.97,
    y: -2,
    duration: 0.11,
    ease: "power2.out",
  }).to(el, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: 0.28,
    ease: "elastic.out(1.15, 0.45)",
    clearProps: "transform",
  });
}

export function triggerAnticipationHover(
  el: HTMLElement | null,
  entering: boolean
) {
  const profile = getDeviceMotionProfile();
  if (!el || profile.reducedMotion || profile.isTouch || profile.tier === "low") {
    return;
  }

  gsap.killTweensOf(el);
  if (entering) {
    const tl = gsap.timeline();
    // Subtle wind-up dip before lifting smoothly into hover stage
    tl.to(el, {
      y: 1.5,
      scale: 0.985,
      duration: 0.06,
      ease: "power1.in",
    }).to(el, {
      y: -2.5,
      scale: 1.025,
      duration: 0.2,
      ease: "back.out(2)",
    });
  } else {
    gsap.to(el, {
      y: 0,
      scale: 1,
      duration: 0.22,
      ease: "power2.out",
      clearProps: "transform",
    });
  }
}

export const anticipationMotionProps = {
  onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "touch") triggerAnticipationHover(e.currentTarget, true);
  },
  onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "touch") triggerAnticipationHover(e.currentTarget, false);
  },
  onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
    triggerAnticipationWindUp(e.currentTarget);
  },
  onPointerCancel: (e: React.PointerEvent<HTMLElement>) => {
    triggerAnticipationRelease(e.currentTarget);
  },
  onClick: (e: React.MouseEvent<HTMLElement>) => {
    triggerAnticipationRelease(e.currentTarget);
  },
};
