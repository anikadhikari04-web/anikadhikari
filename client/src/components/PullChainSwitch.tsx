import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

const IDLE_START_DELAY_MS = 3200; // Wait ~3.2s of no interaction before starting cue loop
const LOOP_REST_GAP_MS = 2000; // 2s rest between gentle pull sway cues
const SANTA_AUDIO_SRC = "/assets/audio/santa-santa.mp3";
const BELL_AUDIO_SRC = "/assets/audio/bulb-bell.mp3";

/**
 * Tactile top-right snow-capped hanging vintage Edison bulb pendant.
 * - Unbroken vertical braided cord anchored cleanly to the top viewport edge.
 * - Controls looping background audio ("santa santa.mp3"):
 *   - Starts from 0:00 on every website load / reload and loops continuously.
 *   - Pull/click toggles Pause <-> Resume from the exact paused timestamp.
 *   - Glows warm gold while playing and dims smoothly when paused.
 */
export function PullChainSwitch() {
  const [isPlaying, setIsPlaying] = useState(false);

  const cordGroupRef = useRef<HTMLDivElement>(null);
  const cordLineRef = useRef<HTMLDivElement>(null);
  const weightRef = useRef<HTMLSpanElement>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bellAudioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const waitingForGestureRef = useRef(false);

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

  // Looping background audio: always starts from 0:00 on mount/reload; bulb pauses & resumes exact timestamp.
  useEffect(() => {
    const audio = new Audio(SANTA_AUDIO_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.65;
    audio.currentTime = 0;
    audioRef.current = audio;

    const bellAudio = new Audio(BELL_AUDIO_SRC);
    bellAudio.loop = false;
    bellAudio.preload = "auto";
    bellAudio.volume = 0.72;
    bellAudioRef.current = bellAudio;

    userPausedRef.current = false;
    waitingForGestureRef.current = false;

    let disposed = false;

    const handlePlay = () => {
      if (!disposed) setIsPlaying(true);
    };
    const handlePause = () => {
      if (!disposed) setIsPlaying(false);
    };

    const removeGestureListeners = () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("touchstart", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
      window.removeEventListener("click", onFirstGesture);
    };

    const tryAutoplay = () => {
      if (disposed || userPausedRef.current) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (disposed) {
              audio.pause();
              return;
            }
            waitingForGestureRef.current = false;
            removeGestureListeners();
            setIsPlaying(true);
          })
          .catch(() => {
            if (disposed || userPausedRef.current) return;
            // Browser blocked unmuted autoplay until first user gesture
            waitingForGestureRef.current = true;
            setIsPlaying(false);
          });
      }
    };

    const onFirstGesture = (ev: Event) => {
      const target = ev.target as Element | null;
      // Let the Edison bulb click handler directly handle play/pause when clicked first
      if (target && typeof target.closest === "function" && target.closest('[data-pull-bulb="true"]')) {
        return;
      }
      if (!waitingForGestureRef.current || userPausedRef.current || disposed) {
        removeGestureListeners();
        return;
      }
      tryAutoplay();
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("playing", handlePlay);
    audio.addEventListener("pause", handlePause);

    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("touchstart", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture);
    window.addEventListener("click", onFirstGesture);

    tryAutoplay();

    return () => {
      disposed = true;
      removeGestureListeners();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("playing", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
      bellAudio.pause();
      bellAudio.src = "";
      bellAudioRef.current = null;
    };
  }, []);

  const playBellChime = useCallback(() => {
    const bell = bellAudioRef.current;
    if (!bell) return;
    try {
      bell.currentTime = 0;
      const p = bell.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    } catch {
      // Ignore transient playback interruptions
    }
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      waitingForGestureRef.current = false;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      userPausedRef.current = true;
      waitingForGestureRef.current = false;
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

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
    isLoopActiveRef.current = false;
    clearTimers();
    isUserPullingRef.current = true;

    playBellChime();
    toggleAudio();

    playPullMotion(() => {
      isUserPullingRef.current = false;
      resetIdleWatch(false);
    });
  };

  return (
    <div className="fixed top-0 right-3 sm:right-7 z-[45] pointer-events-none select-none edison-bulb-sway">
      <div
        ref={cordGroupRef}
        data-pull-cord="true"
        className="flex flex-col items-center -mt-3"
      >
        {/* Continuous unbroken twisted cord overlapping cleanly into centered brass eyelet */}
        <div
          ref={cordLineRef}
          className="w-[3px] h-[72px] sm:h-[88px] md:h-[104px] -mb-1.5 relative z-0"
          style={{
            background:
              "repeating-linear-gradient(135deg, #3b3024 0px, #594938 2px, #231b14 4px)",
          }}
        />

        {/* Centered Snow-Capped Vintage Hanging Edison Bulb Pendant (Pause/Resume Music) */}
        <button
          type="button"
          data-pull-bulb="true"
          data-audio-state={isPlaying ? "playing" : "paused"}
          aria-pressed={isPlaying}
          onClick={handlePull}
          onPointerEnter={handleHoverEnter}
          onPointerLeave={handleHoverLeave}
          aria-label={isPlaying ? "Pause Santa Santa music" : "Resume Santa Santa music"}
          title={isPlaying ? "Pause music" : "Resume music"}
          className="pointer-events-auto group relative z-10 flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-full cursor-pointer"
        >
          {/* Warm ambient golden halo behind Edison glass (dims cleanly when music is paused) */}
          <span
            aria-hidden="true"
            className={`edison-aura pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-[radial-gradient(circle,rgba(255,214,116,0.72)_0%,rgba(245,158,11,0.26)_52%,transparent_74%)] transition-opacity duration-300 ${
              isPlaying ? "opacity-100" : "opacity-15"
            }`}
          />

          <span
            ref={weightRef}
            className="relative z-10 inline-flex flex-col items-center transition-transform duration-200"
          >
            <img
              src="/assets/winter/11-hanging-edison-bulb-snow.webp"
              alt=""
              draggable="false"
              className={`w-10 sm:w-11 md:w-12 h-auto max-w-none select-none transition-all duration-300 ${
                isPlaying
                  ? "brightness-100 saturate-100 drop-shadow-[0_6px_18px_rgba(255,186,73,0.68)]"
                  : "brightness-[0.52] saturate-[0.35] drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
              }`}
            />
          </span>
          <span className="sr-only">
            {isPlaying ? "Pause background music" : "Resume background music"}
          </span>
        </button>
      </div>
    </div>
  );
}
