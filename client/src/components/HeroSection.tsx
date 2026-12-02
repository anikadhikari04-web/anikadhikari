import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import gsap from "gsap";
import { ArrowRight, ArrowDown } from "lucide-react";
import portraitLight from "@/assets/anik-light.png";
import portraitDark from "@/assets/anik-dark.png";
import heroBgLight from "@/assets/hero-bg-light.jpg";
import heroBgDark from "@/assets/hero-bg-dark.jpg";
import { HERO_ROLES, SITE, type DoorId } from "@/data/site";
import { AbilityCardModal } from "@/components/AbilityCardModal";
import { scrollToPosition } from "@/lib/smoothScroll";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

interface HeroSectionProps {
  onSelectDoor?: (doorId: DoorId) => void;
}

export function HeroSection({ onSelectDoor }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const padWrapRef = useRef<HTMLButtonElement>(null);
  const flippingPageRef = useRef<HTMLDivElement>(null);
  const restingPageRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLButtonElement>(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [prevRoleIndex, setPrevRoleIndex] = useState<number | null>(null);
  const [abilityOpen, setAbilityOpen] = useState(false);

  // Staggered hero entrance
  useEffect(() => {
    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: profile.tier === "low" ? 12 : 24,
        opacity: 0,
        duration: profile.tier === "low" ? 0.45 : 0.65,
        stagger: profile.tier === "low" ? 0.05 : 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Periodic role cycle triggering real page-fold turnover
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => {
        setPrevRoleIndex(current);
        return (current + 1) % HERO_ROLES.length;
      });
    }, 3400);

    return () => clearInterval(interval);
  }, []);

  // Physical Page Float & Fold-Up Animation (fixed notepad dimensions, zero size jump)
  useEffect(() => {
    if (prevRoleIndex === null) return;
    const profile = getDeviceMotionProfile();

    if (profile.reducedMotion || !flippingPageRef.current) {
      setPrevRoleIndex(null);
      return;
    }

    const foldEl = flippingPageRef.current;
    const restEl = restingPageRef.current;
    const padEl = padWrapRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        setPrevRoleIndex(null);
      },
    });

    if (profile.tier === "low") {
      tl.fromTo(
        foldEl,
        { y: 0, opacity: 1 },
        { y: -22, opacity: 0, duration: 0.28, ease: "power2.in" }
      );
      return () => {
        tl.kill();
      };
    }

    // 1. Anticipation: pad lifts slightly and page curl starts at bottom edge
    if (padEl) {
      tl.to(padEl, {
        y: -2,
        duration: 0.08,
        ease: "power1.out",
      });
    }

    // 2. Real Page Float & 3D Fold-Up around top spiral rings
    tl.fromTo(
      foldEl,
      {
        rotateX: 0,
        y: 0,
        scaleY: 1,
        opacity: 1,
      },
      {
        rotateX: 98,
        y: -10,
        scaleY: 0.92,
        opacity: 0,
        duration: 0.48,
        ease: "power2.inOut",
        transformOrigin: "top center",
      },
      0.04
    );

    // 3. Underlying fresh sheet settles with subtle Squash & Stretch follow-through
    if (restEl) {
      tl.fromTo(
        restEl,
        { scaleY: 0.97, y: 2 },
        {
          scaleY: 1,
          y: 0,
          duration: 0.32,
          ease: "back.out(1.8)",
          clearProps: "transform",
        },
        0.26
      );
    }

    if (padEl) {
      tl.to(
        padEl,
        {
          y: 0,
          duration: 0.28,
          ease: "back.out(1.6)",
          clearProps: "transform",
        },
        0.34
      );
    }

    return () => {
      tl.kill();
    };
  }, [roleIndex, prevRoleIndex]);

  // Secondary action follow-through between cutout portrait & badge
  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || profile.isTouch || profile.tier === "low") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (portraitWrapRef.current) {
      gsap.to(portraitWrapRef.current, {
        x: nx * 8,
        y: ny * 5,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
    if (badgeRef.current) {
      gsap.to(badgeRef.current, {
        x: -nx * 12,
        y: -ny * 8,
        duration: 0.48,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handlePortraitLeave = () => {
    if (portraitWrapRef.current) {
      gsap.to(portraitWrapRef.current, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });
    }
    if (badgeRef.current) {
      gsap.to(badgeRef.current, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
        overwrite: "auto",
      });
    }
  };

  const activeRole = HERO_ROLES[roleIndex];
  const foldingRole = prevRoleIndex !== null ? HERO_ROLES[prevRoleIndex] : null;

  const handleFlipOrEnter = () => {
    if (onSelectDoor) {
      onSelectDoor(activeRole.doorId);
      scrollToPosition("#doors-stage", { offset: -64 });
    }
  };

  return (
    <>
      <section
        ref={heroRef}
        className="relative min-h-[100dvh] pt-20 sm:pt-24 pb-6 px-4 sm:px-6 lg:px-10 flex flex-col justify-between overflow-hidden"
      >
        {/* Polygonal Geometric Background Layer (Light & Dark themes, Home section only) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none select-none"
        >
          <img
            src={heroBgLight}
            alt=""
            draggable="false"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-100 dark:opacity-0 transition-opacity duration-500"
          />
          <img
            src={heroBgDark}
            alt=""
            draggable="false"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 dark:opacity-100 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/[0.04] dark:from-black/25 dark:via-transparent dark:to-black/35" />
        </div>

        <div className="relative z-10 container mx-auto max-w-7xl 2xl:max-w-[1520px] my-auto w-full pb-3 sm:pb-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Column (Scaled larger across screens cleanly) */}
            <div className="lg:col-span-7 min-w-0 w-full flex flex-col items-start">
              <div className="hero-stagger inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--ink-secondary)] mb-4 sm:mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{SITE.availability}</span>
              </div>

              <h1 className="hero-stagger text-[clamp(2.75rem,5.9vw,5.25rem)] font-heading font-bold leading-[1.01] tracking-tight text-[var(--ink-primary)]">
                Hi, I&apos;m {SITE.shortName}.
                <span className="block text-[var(--ink-muted)] dark:text-[#b4c0ce] font-semibold mt-1">
                  I am a
                </span>
              </h1>

              {/* Fixed-Size Tactile Spiral Flip Notepad (only folds pages, never jumps size) */}
              <div className="hero-stagger relative mt-6 sm:mt-7 mb-8 sm:mb-9 w-full max-w-[560px]">
                {/* Angled background sheets */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-1.5 top-3 bottom-0 rounded-[16px] bg-[#e6e0d4] border border-black/10 -rotate-[1.1deg] translate-y-2 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0.5 top-2.5 bottom-0 rounded-[16px] bg-[#efebe0] border border-black/10 rotate-[0.7deg] translate-y-1 pointer-events-none"
                />

                {/* Metal Spiral Wire Rings */}
                <div
                  aria-hidden="true"
                  className="flex justify-between px-4 sm:px-7 -mb-2.5 relative z-30 pointer-events-none"
                >
                  {Array.from({ length: 12 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-2 sm:w-2.5 h-4 sm:h-5 rounded-full border-2 border-[#6e747d] bg-gradient-to-b from-[#eef1f5] via-[#a7aeb8] to-[#5a6068] shadow-sm ${
                        idx >= 10 ? "hidden sm:inline-block" : ""
                      }`}
                    />
                  ))}
                </div>

                {/* Fixed-height container so notepad NEVER changes height */}
                <button
                  ref={padWrapRef}
                  type="button"
                  onClick={handleFlipOrEnter}
                  title={`Explore ${activeRole.title}`}
                  className="notepad-stack relative z-10 w-full h-[108px] sm:h-[128px] lg:h-[144px] text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                  style={{ perspective: "1000px" }}
                >
                  {/* Resting Page Underneath */}
                  <div
                    ref={restingPageRef}
                    className="notepad-page-layer absolute inset-0 px-5 sm:px-8 pt-6 sm:pt-7 pb-5 flex flex-col justify-between"
                  >
                    {/* Punched paper holes */}
                    <div
                      aria-hidden="true"
                      className="flex justify-between -mx-1 pointer-events-none"
                    >
                      {Array.from({ length: 12 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-2 sm:w-2.5 h-1.5 rounded-full bg-[#d3cdc0] ${
                            idx >= 10 ? "hidden sm:inline-block" : ""
                          }`}
                        />
                      ))}
                    </div>

                    <div className="w-full h-px bg-[#e2ddd0]" />

                    <div className="flex items-end justify-between gap-3">
                      <span className="text-[clamp(1.32rem,2.9vw,2.65rem)] font-heading font-bold tracking-tight text-[#14161b] leading-none whitespace-nowrap group-hover:translate-x-0.5 transition-transform">
                        {activeRole.title}
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono text-[#525a66] shrink-0">
                        {activeRole.index}
                      </span>
                    </div>
                  </div>

                  {/* Outgoing Folding Top Page */}
                  {foldingRole && (
                    <div
                      ref={flippingPageRef}
                      aria-hidden="true"
                      className="notepad-page-layer absolute inset-0 z-20 px-5 sm:px-8 pt-6 sm:pt-7 pb-5 flex flex-col justify-between shadow-[0_14px_28px_rgba(0,0,0,0.18)] border-b border-black/15"
                    >
                      <div className="flex justify-between -mx-1">
                        {Array.from({ length: 12 }).map((_, idx) => (
                          <span
                            key={idx}
                            className={`w-2 sm:w-2.5 h-1.5 rounded-full bg-[#d3cdc0] ${
                              idx >= 10 ? "hidden sm:inline-block" : ""
                            }`}
                          />
                        ))}
                      </div>

                      <div className="w-full h-px bg-[#e2ddd0]" />

                      <div className="flex items-end justify-between gap-3">
                        <span className="text-[clamp(1.32rem,2.9vw,2.65rem)] font-heading font-bold tracking-tight text-[#14161b] leading-none whitespace-nowrap">
                          {foldingRole.title}
                        </span>
                        <span className="text-[11px] sm:text-xs font-mono text-[#525a66] shrink-0">
                          {foldingRole.index}
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              </div>

              {/* Dual Pill CTAs */}
              <div className="hero-stagger flex flex-wrap items-center gap-3.5 sm:gap-4">
                <Link href="/contact" className="pill-cta-primary">
                  <span>Start a project</span>
                  <span className="cta-circle">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => scrollToPosition("#doors-stage", { offset: -64 })}
                  className="pill-cta-secondary"
                >
                  See my work
                </button>
              </div>
            </div>

            {/* Right Transparent Cutout Portrait with Studio Contour Shadows */}
            <div className="lg:col-span-5 min-w-0 w-full flex justify-center lg:justify-end self-end">
              <div
                onPointerMove={handlePortraitMove}
                onPointerLeave={handlePortraitLeave}
                className="hero-stagger relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[430px] 2xl:max-w-[490px] mx-auto lg:mx-0 flex justify-center"
              >
                {/* Feathered 360deg black blending studio shadow behind portrait (Light mode only) */}
                <div
                  aria-hidden="true"
                  className="dark:hidden absolute -inset-x-6 top-2 bottom-2 rounded-full pointer-events-none blur-2xl"
                  style={{
                    background:
                      "radial-gradient(ellipse 58% 64% at 50% 54%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.12) 48%, transparent 76%)",
                  }}
                />

                {/* Grounded studio floor shadow ellipse */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 inset-x-8 h-7 rounded-full bg-black/35 blur-xl pointer-events-none"
                />

                <div ref={portraitWrapRef} className="relative z-10 w-full">
                  <img
                    src={portraitLight}
                    alt={SITE.owner}
                    {...({ fetchpriority: "high" } as Record<string, string>)}
                    width={520}
                    height={630}
                    className="w-full h-auto max-h-[56vh] sm:max-h-[62vh] lg:max-h-[70vh] object-contain object-bottom portrait-cutout-shadow select-none opacity-100 dark:opacity-0 transition-opacity duration-500"
                    draggable="false"
                  />
                  <img
                    src={portraitDark}
                    alt=""
                    aria-hidden="true"
                    width={520}
                    height={630}
                    className="absolute inset-0 w-full h-full max-h-[56vh] sm:max-h-[62vh] lg:max-h-[70vh] object-contain object-bottom portrait-cutout-shadow select-none opacity-0 dark:opacity-100 transition-opacity duration-500 pointer-events-none"
                    draggable="false"
                  />
                </div>

                {/* Floating "My ability card" pill positioned above nameplate */}
                <button
                  ref={badgeRef}
                  type="button"
                  onClick={() => setAbilityOpen(true)}
                  className="btn-tactile-desktop absolute bottom-[3.1rem] sm:bottom-[3.65rem] left-3 sm:left-4 z-20 px-4 py-2 rounded-full bg-[#14161b]/90 hover:bg-[#14161b] text-[#f4f1ea] text-xs font-semibold border border-white/20 shadow-2xl backdrop-blur-md cursor-pointer"
                >
                  My ability card
                </button>

                {/* Studio Editorial "Anik Adhikari" Nameplate Pill seated neatly lower */}
                <Link
                  href="/about"
                  aria-label="Learn more about Anik Adhikari"
                  className="group/plate hero-nameplate-pill absolute -bottom-4 sm:-bottom-5 inset-x-2 sm:inset-x-4 z-20 flex items-center justify-between gap-3 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#12161a]/90 dark:bg-[#1c2329]/95 text-[#f7f9fb] border border-white/20 shadow-[0_20px_44px_rgba(0,0,0,0.45)] backdrop-blur-xl overflow-hidden cursor-pointer"
                >
                  {/* Sweeping diagonal light sheen on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transition-transform duration-700 ease-out group-hover/plate:translate-x-[420%]"
                  />

                  <span className="relative flex items-center gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37] shrink-0 shadow-[0_0_8px_rgba(212,175,55,0.75)] transition-transform duration-300 group-hover/plate:scale-125" />
                    <span className="font-heading font-bold text-base sm:text-xl tracking-tight text-white truncate">
                      {SITE.owner}
                    </span>
                  </span>

                  <span className="relative inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-[#ffd86b] shrink-0">
                    <span className="hidden sm:inline">{SITE.brand}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover/plate:translate-x-1" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Micro-Status Bar with clearance for Direct Chat dock */}
        <div className="relative z-10 container mx-auto max-w-7xl 2xl:max-w-[1520px] pt-5 pr-28 sm:pr-36 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 sm:gap-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--ink-muted)] dark:text-[#c5cfd9]">
          <span>{SITE.bottomLeftStatus}</span>
          <span className="hidden sm:inline">{SITE.bottomCenterStatus}</span>
          <button
            type="button"
            onClick={() => scrollToPosition("#doors-stage", { offset: -64 })}
            className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] transition-colors cursor-pointer group font-semibold"
          >
            <span>{SITE.bottomRightStatus}</span>
            <ArrowDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </section>

      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
    </>
  );
}
