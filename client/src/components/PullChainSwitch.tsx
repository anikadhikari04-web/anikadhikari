import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { useTheme } from "@/context/ThemeContext";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

const IDLE_START_DELAY_MS = 3200; // Wait ~3.2s of no interaction before starting cue loop
const LOOP_REST_GAP_MS = 2000; // 2s all-normal rest between pull animations

/**
 * Tactile top-right brass pull-chain switch.
 * - Starts page in Dark Mode; user pull toggles Dark <-> Light smoothly.
 * - Plays mouse hover pendulum motion cleanly.
 * - After ~3.2s of page inactivity, plays the pull-click cue in a 2s loop until interaction/hover resumes.
 */
export function PullChainSwitch() {
  const { theme, toggleTheme } = useTheme();
  const cordGroupRef = useRef<HTMLDivElement>(null);
  const cordLineRef = useRef<HTMLDivElement>(null);
  const weightRef = useRef<HTMLSpanElement>(null);

  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const isUserPullingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const isLoopActiveRef = useRef(false);
  const idleTimerRef = useRef<number | null>(null);
  const loopTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    if (loopTimerRef.current !== null) {
      window.clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
  }, []);

  const playPullMotion = useCallback(
    (onDone?: () => void) => {
      const profile = getDeviceMotionProfile();
      if (profile.reducedMotion || !cordGroupRef.current) {
        onDone?.();
        return;
      }

      activeTlRef.current?.kill();
      gsap.killTweensOf([
        cordGroupRef.current,
        cordLineRef.current,
        weightRef.current,
      ]);

      const tl = gsap.timeline({
        onComplete: () => {
          if (activeTlRef.current === tl) {
            activeTlRef.current = null;
          }
          onDone?.();
        },
      });
      activeTlRef.current = tl;

      // 1. Anticipation wind-up
      tl.to(cordGroupRef.current, {
        y: -3,
        duration: 0.06,
        ease: "power1.out",
      })
        // 2. Snappy tug + stretch
        .to(cordGroupRef.current, {
          y: 26,
          rotation: 2.5,
          transformOrigin: "top center",
          duration: 0.13,
          ease: "power2.in",
        })
        .to(
          cordLineRef.current,
          {
            scaleY: 1.12,
            transformOrigin: "top center",
            duration: 0.13,
            ease: "power2.in",
          },
          "<"
        )
        // 3. Elastic release + arc pendulum follow-through
        .to(cordGroupRef.current, {
          y: 0,
          duration: 0.68,
          ease: "elastic.out(1.25, 0.36)",
        })
        .to(
          cordLineRef.current,
          {
            scaleY: 1,
            duration: 0.45,
            ease: "elastic.out(1.1, 0.4)",
          },
          "<"
        )
        .to(
          cordGroupRef.current,
          {
            rotation: -3.2,
            duration: 0.18,
            ease: "sine.inOut",
          },
          "-=0.58"
        )
        .to(cordGroupRef.current, {
          rotation: 1.4,
          duration: 0.18,
          ease: "sine.inOut",
        })
        .to(cordGroupRef.current, {
          rotation: 0,
          duration: 0.2,
          ease: "sine.out",
          clearProps: "transform",
        });
    },
    []
  );

  const scheduleNextIdleCycle = useCallback(
    function runNextCycle() {
      if (!isLoopActiveRef.current || isHoveringRef.current || isUserPullingRef.current || document.hidden) {
        return;
      }
      playPullMotion(() => {
        if (!isLoopActiveRef.current || isHoveringRef.current || isUserPullingRef.current || document.hidden) {
          return;
        }
        // 2 seconds all-normal pause between idle click animations
        loopTimerRef.current = window.setTimeout(runNextCycle, LOOP_REST_GAP_MS);
      });
    },
    [playPullMotion]
  );

  const resetIdleWatch = useCallback(
    (stopCurrentAnim: boolean) => {
      isLoopActiveRef.current = false;
      clearTimers();

      if (stopCurrentAnim && !isUserPullingRef.current && activeTlRef.current) {
        activeTlRef.current.kill();
        activeTlRef.current = null;
        if (cordGroupRef.current) {
          gsap.to(cordGroupRef.current, {
            y: 0,
            rotation: 0,
            duration: 0.22,
            ease: "power2.out",
            clearProps: "transform",
          });
        }
        if (cordLineRef.current) {
          gsap.to(cordLineRef.current, {
            scaleY: 1,
            duration: 0.2,
            ease: "power2.out",
            clearProps: "transform",
          });
        }
      }

      const profile = getDeviceMotionProfile();
      if (profile.reducedMotion || document.hidden || isHoveringRef.current) {
        return;
      }

      idleTimerRef.current = window.setTimeout(() => {
        if (isHoveringRef.current || isUserPullingRef.current || document.hidden) {
          return;
        }
        isLoopActiveRef.current = true;
        scheduleNextIdleCycle();
      }, IDLE_START_DELAY_MS);
    },
    [clearTimers, scheduleNextIdleCycle]
  );

  useEffect(() => {
    resetIdleWatch(false);

    let lastMoveCheck = 0;
    const onUserActivity = () => {
      resetIdleWatch(true);
    };

    const onPointerMove = () => {
      const now = performance.now();
      if (now - lastMoveCheck < 140) return;
      lastMoveCheck = now;
      resetIdleWatch(true);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        isLoopActiveRef.current = false;
        clearTimers();
        if (!isUserPullingRef.current && activeTlRef.current) {
          activeTlRef.current.kill();
          activeTlRef.current = null;
        }
      } else {
        resetIdleWatch(false);
      }
    };

    window.addEventListener("scroll", onUserActivity, { passive: true });
    window.addEventListener("wheel", onUserActivity, { passive: true });
    window.addEventListener("touchstart", onUserActivity, { passive: true });
    window.addEventListener("touchmove", onUserActivity, { passive: true });
    window.addEventListener("pointerdown", onUserActivity, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("keydown", onUserActivity);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      isLoopActiveRef.current = false;
      clearTimers();
      activeTlRef.current?.kill();
      window.removeEventListener("scroll", onUserActivity);
      window.removeEventListener("wheel", onUserActivity);
      window.removeEventListener("touchstart", onUserActivity);
      window.removeEventListener("touchmove", onUserActivity);
      window.removeEventListener("pointerdown", onUserActivity);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onUserActivity);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [clearTimers, resetIdleWatch]);

  const handleHoverEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    isHoveringRef.current = true;
    // Stop idle loop immediately when hovering onto the button
    resetIdleWatch(true);

    const profile = getDeviceMotionProfile();
    if (
      profile.reducedMotion ||
      profile.isTouch ||
      isUserPullingRef.current ||
      !cordGroupRef.current
    ) {
      return;
    }

    gsap.killTweensOf([
      cordGroupRef.current,
      cordLineRef.current,
      weightRef.current,
    ]);
    const tl = gsap.timeline();
    tl.to(cordGroupRef.current, {
      y: 6,
      rotation: -2.6,
      transformOrigin: "top center",
      duration: 0.22,
      ease: "power2.out",
    })
      .to(
        cordLineRef.current,
        {
          scaleY: 1.035,
          transformOrigin: "top center",
          duration: 0.22,
          ease: "power2.out",
        },
        "<"
      )
      .to(
        weightRef.current,
        {
          scale: 1.12,
          duration: 0.22,
          ease: "back.out(2)",
        },
        "<"
      )
      .to(cordGroupRef.current, {
        rotation: 1.1,
        duration: 0.26,
        ease: "sine.inOut",
      })
      .to(cordGroupRef.current, {
        rotation: 0,
        duration: 0.28,
        ease: "sine.out",
      });
  };

  const handleHoverLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    isHoveringRef.current = false;
    resetIdleWatch(false);

    if (isUserPullingRef.current || !cordGroupRef.current) return;
    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || profile.isTouch) return;

    gsap.killTweensOf([
      cordGroupRef.current,
      cordLineRef.current,
      weightRef.current,
    ]);
    gsap.to(cordGroupRef.current, {
      y: 0,
      rotation: 0,
      duration: 0.42,
      ease: "elastic.out(1, 0.45)",
      clearProps: "transform",
    });
    gsap.to(cordLineRef.current, {
      scaleY: 1,
      duration: 0.35,
      ease: "elastic.out(1, 0.5)",
      clearProps: "transform",
    });
    if (weightRef.current) {
      gsap.to(weightRef.current, {
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
        clearProps: "transform",
      });
    }
  };

  const handlePull = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    // Stop idle loop cleanly, toggle theme immediately, and run full user pull bounce
    isLoopActiveRef.current = false;
    clearTimers();
    isUserPullingRef.current = true;
    toggleTheme();

    playPullMotion(() => {
      isUserPullingRef.current = false;
      resetIdleWatch(false);
    });
  };

  return (
    <div className="fixed top-0 right-3 sm:right-7 z-50 pointer-events-none select-none">
      <div
        ref={cordGroupRef}
        data-pull-cord="true"
        className="flex flex-col items-center"
      >
        {/* Metallic Cord */}
        <div
          ref={cordLineRef}
          className="w-[2px] h-14 sm:h-20 md:h-24 transition-colors duration-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(160,160,170,0.4) 0%, #c8b273 100%)",
          }}
        />

        {/* Brass Teardrop Pull Weight */}
        <button
          type="button"
          onClick={handlePull}
          onPointerEnter={handleHoverEnter}
          onPointerLeave={handleHoverLeave}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          aria-pressed={theme === "dark"}
          title={theme === "dark" ? "Pull for light mode" : "Pull for dark mode"}
          className="pointer-events-auto group relative -mt-0.5 flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-full p-1 cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full border border-[#d4af37] bg-[#1b2226]" />
          <span
            ref={weightRef}
            className="w-3.5 h-6 -mt-0.5 rounded-b-full rounded-t-sm shadow-[0_6px_14px_rgba(0,0,0,0.35)] transition-shadow duration-200 group-hover:shadow-[0_8px_20px_rgba(212,175,55,0.55)]"
            style={{
              background:
                "radial-gradient(circle at 32% 30%, #fff0a8 0%, #c89d32 55%, #755812 100%)",
            }}
          />
          <span className="sr-only">Toggle theme</span>
        </button>
      </div>
    </div>
  );
}
