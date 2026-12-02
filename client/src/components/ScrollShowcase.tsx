import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Lock, RotateCcw, ArrowDown, ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const browserWindowRef = useRef<HTMLDivElement>(null);
  const webpageImgRef = useRef<HTMLImageElement>(null);
  const dpIndicatorRef = useRef<HTMLDivElement>(null);

  const heroPortraitRef = useRef<HTMLDivElement>(null);
  const heroEmblemRef = useRef<HTMLDivElement>(null);

  const caption1Ref = useRef<HTMLDivElement>(null);
  const caption2Ref = useRef<HTMLDivElement>(null);
  const caption3Ref = useRef<HTMLDivElement>(null);
  const caption4Ref = useRef<HTMLDivElement>(null);

  const linkContainerRef = useRef<HTMLDivElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(browserWindowRef.current, { display: "none" });
        gsap.set(heroPortraitRef.current, { x: -110, scale: 0.9, opacity: 1 });
        gsap.set(heroEmblemRef.current, { x: 110, scale: 0.9, opacity: 1 });
        gsap.set(caption4Ref.current, { autoAlpha: 1 });
        gsap.set(linkContainerRef.current, { autoAlpha: 1, pointerEvents: "auto" });
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        gsap.set(browserWindowRef.current, { x: 0, y: 0, scale: 1, opacity: 1 });
        gsap.set(webpageImgRef.current, { y: 0 });

        const initialDpX = 113;
        const initialDpY = 12;
        const initialDpScale = 0.16;

        gsap.set(dpIndicatorRef.current, {
          x: initialDpX,
          y: initialDpY,
          scale: 1,
          opacity: 0,
        });
        gsap.set(heroPortraitRef.current, {
          x: initialDpX,
          y: initialDpY,
          scale: initialDpScale,
          opacity: 0,
          zIndex: 35,
        });
        gsap.set(heroEmblemRef.current, {
          x: 0,
          y: 0,
          scale: 0.6,
          rotation: -20,
          opacity: 0,
          zIndex: 15,
        });

        gsap.set(caption1Ref.current, { autoAlpha: 1, y: 0 });
        gsap.set([caption2Ref.current, caption3Ref.current, caption4Ref.current], {
          autoAlpha: 0,
          y: 10,
        });
        gsap.set(linkContainerRef.current, {
          autoAlpha: 0,
          y: 15,
          pointerEvents: "none",
        });
        gsap.set(ambientGlowRef.current, { opacity: 0.15 });
        gsap.set(progressBarRef.current, { scaleX: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=2600",
            pin: stageRef.current,
            scrub: 1,
            anticipatePin: 0,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          progressBarRef.current,
          { scaleX: 1, ease: "none", transformOrigin: "left center" },
          0
        );

        tl.addLabel("phase1", 0)
          .to(
            webpageImgRef.current,
            { y: -370, ease: "power1.inOut", duration: 0.28 },
            "phase1"
          )
          .to(
            dpIndicatorRef.current,
            { opacity: 1, duration: 0.08, ease: "power2.out" },
            "phase1+=0.2"
          );

        tl.addLabel("phase2", 0.28)
          .to(heroPortraitRef.current, { opacity: 1, duration: 0.04, ease: "none" }, "phase2")
          .to(dpIndicatorRef.current, { opacity: 0, duration: 0.05 }, "phase2")
          .to(
            heroPortraitRef.current,
            { x: 0, y: 0, scale: 1.15, ease: "power2.out", duration: 0.25 },
            "phase2+=0.02"
          )
          .to(
            browserWindowRef.current,
            { scale: 0.72, opacity: 0, y: -25, ease: "power2.inOut", duration: 0.24 },
            "phase2+=0.02"
          )
          .to(caption1Ref.current, { autoAlpha: 0, y: -10, duration: 0.08 }, "phase2")
          .to(caption2Ref.current, { autoAlpha: 1, y: 0, duration: 0.12 }, "phase2+=0.1");

        tl.addLabel("phase3", 0.54)
          .to(
            heroPortraitRef.current,
            { x: -85, scale: 1.05, ease: "power2.inOut", duration: 0.22 },
            "phase3"
          )
          .to(
            heroEmblemRef.current,
            {
              x: 75,
              y: 0,
              scale: 0.95,
              rotation: 0,
              opacity: 0.95,
              ease: "power2.inOut",
              duration: 0.22,
            },
            "phase3"
          )
          .to(ambientGlowRef.current, { opacity: 0.55, duration: 0.22 }, "phase3")
          .to(caption2Ref.current, { autoAlpha: 0, y: -10, duration: 0.08 }, "phase3")
          .to(caption3Ref.current, { autoAlpha: 1, y: 0, duration: 0.12 }, "phase3+=0.1");

        tl.addLabel("phase4", 0.76)
          .to(
            heroPortraitRef.current,
            { x: -160, scale: 0.92, ease: "power2.out", duration: 0.22 },
            "phase4"
          )
          .to(
            heroEmblemRef.current,
            { x: 160, scale: 0.92, opacity: 1, ease: "power2.out", duration: 0.22 },
            "phase4"
          )
          .to(
            linkContainerRef.current,
            { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: 0.18, ease: "power2.out" },
            "phase4+=0.06"
          )
          .to(ambientGlowRef.current, { opacity: 0.85, duration: 0.22 }, "phase4")
          .to(caption3Ref.current, { autoAlpha: 0, y: -10, duration: 0.08 }, "phase4")
          .to(caption4Ref.current, { autoAlpha: 1, y: 0, duration: 0.12 }, "phase4+=0.1")
          .to({}, { duration: 0.1 });
      });

      // Tablet (641px - 1023px)
      mm.add("(min-width: 641px) and (max-width: 1023px)", () => {
        gsap.set(browserWindowRef.current, { scale: 0.88, opacity: 1, y: 0 });
        gsap.set(webpageImgRef.current, { y: 0 });

        const initialDpX = 88;
        const initialDpY = 10;
        const initialDpScale = 0.18;

        gsap.set(dpIndicatorRef.current, { x: initialDpX, y: initialDpY, opacity: 0 });
        gsap.set(heroPortraitRef.current, {
          x: initialDpX,
          y: initialDpY,
          scale: initialDpScale,
          opacity: 0,
          zIndex: 35,
        });
        gsap.set(heroEmblemRef.current, {
          x: 0,
          y: 0,
          scale: 0.55,
          rotation: -20,
          opacity: 0,
          zIndex: 15,
        });
        gsap.set(caption1Ref.current, { autoAlpha: 1, y: 0 });
        gsap.set([caption2Ref.current, caption3Ref.current, caption4Ref.current], {
          autoAlpha: 0,
          y: 10,
        });
        gsap.set(linkContainerRef.current, {
          autoAlpha: 0,
          y: 15,
          pointerEvents: "none",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=2400",
            pin: stageRef.current,
            scrub: 1,
            anticipatePin: 0,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressBarRef.current, { scaleX: 1, ease: "none" }, 0)
          .to(webpageImgRef.current, { y: -290, duration: 0.28, ease: "power1.inOut" }, 0)
          .to(dpIndicatorRef.current, { opacity: 1, duration: 0.08 }, 0.2)
          .to(heroPortraitRef.current, { opacity: 1, duration: 0.04 }, 0.28)
          .to(dpIndicatorRef.current, { opacity: 0, duration: 0.05 }, 0.28)
          .to(
            heroPortraitRef.current,
            { x: 0, y: 0, scale: 1.05, ease: "power2.out", duration: 0.25 },
            0.3
          )
          .to(browserWindowRef.current, { scale: 0.65, opacity: 0, duration: 0.24 }, 0.3)
          .to(caption1Ref.current, { autoAlpha: 0, duration: 0.08 }, 0.28)
          .to(caption2Ref.current, { autoAlpha: 1, duration: 0.12 }, 0.38)
          .to(heroPortraitRef.current, { x: -65, scale: 0.95, duration: 0.22 }, 0.54)
          .to(
            heroEmblemRef.current,
            { x: 55, scale: 0.85, rotation: 0, opacity: 0.95, duration: 0.22 },
            0.54
          )
          .to(ambientGlowRef.current, { opacity: 0.55, duration: 0.22 }, 0.54)
          .to(caption2Ref.current, { autoAlpha: 0, duration: 0.08 }, 0.54)
          .to(caption3Ref.current, { autoAlpha: 1, duration: 0.12 }, 0.64)
          .to(heroPortraitRef.current, { x: -115, scale: 0.85, duration: 0.22 }, 0.76)
          .to(heroEmblemRef.current, { x: 115, scale: 0.85, opacity: 1, duration: 0.22 }, 0.76)
          .to(
            linkContainerRef.current,
            { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: 0.18 },
            0.82
          )
          .to(ambientGlowRef.current, { opacity: 0.85, duration: 0.22 }, 0.76)
          .to(caption3Ref.current, { autoAlpha: 0, duration: 0.08 }, 0.76)
          .to(caption4Ref.current, { autoAlpha: 1, duration: 0.12 }, 0.88)
          .to({}, { duration: 0.1 });
      });

      // Mobile (<= 640px)
      mm.add("(max-width: 640px)", () => {
        gsap.set(browserWindowRef.current, { scale: 0.88, opacity: 1, y: 0 });
        gsap.set(webpageImgRef.current, { y: 0 });

        const initialDpX = 52;
        const initialDpY = 8;
        const initialDpScale = 0.22;

        gsap.set(dpIndicatorRef.current, { x: initialDpX, y: initialDpY, opacity: 0 });
        gsap.set(heroPortraitRef.current, {
          x: initialDpX,
          y: initialDpY,
          scale: initialDpScale,
          opacity: 0,
          zIndex: 35,
        });
        gsap.set(heroEmblemRef.current, { x: 0, y: 0, scale: 0.45, opacity: 0, zIndex: 15 });
        gsap.set(caption1Ref.current, { autoAlpha: 1, y: 0 });
        gsap.set([caption2Ref.current, caption3Ref.current, caption4Ref.current], {
          autoAlpha: 0,
          y: 8,
        });
        gsap.set(linkContainerRef.current, {
          autoAlpha: 0,
          y: 10,
          pointerEvents: "none",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=2000",
            pin: stageRef.current,
            scrub: 1,
            anticipatePin: 0,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressBarRef.current, { scaleX: 1, ease: "none" }, 0)
          .to(webpageImgRef.current, { y: -190, duration: 0.28, ease: "power1.inOut" }, 0)
          .to(dpIndicatorRef.current, { opacity: 1, duration: 0.08 }, 0.2)
          .to(heroPortraitRef.current, { opacity: 1, duration: 0.04 }, 0.28)
          .to(dpIndicatorRef.current, { opacity: 0, duration: 0.05 }, 0.28)
          .to(
            heroPortraitRef.current,
            { x: 0, y: 0, scale: 0.95, ease: "power2.out", duration: 0.25 },
            0.3
          )
          .to(browserWindowRef.current, { scale: 0.6, opacity: 0, duration: 0.24 }, 0.3)
          .to(caption1Ref.current, { autoAlpha: 0, duration: 0.08 }, 0.28)
          .to(caption2Ref.current, { autoAlpha: 1, duration: 0.12 }, 0.38)
          .to(heroPortraitRef.current, { x: -35, scale: 0.85, duration: 0.22 }, 0.54)
          .to(heroEmblemRef.current, { x: 32, scale: 0.78, opacity: 0.9, duration: 0.22 }, 0.54)
          .to(ambientGlowRef.current, { opacity: 0.55, duration: 0.22 }, 0.54)
          .to(caption2Ref.current, { autoAlpha: 0, duration: 0.08 }, 0.54)
          .to(caption3Ref.current, { autoAlpha: 1, duration: 0.12 }, 0.64)
          .to(heroPortraitRef.current, { x: -70, scale: 0.8, duration: 0.22 }, 0.76)
          .to(heroEmblemRef.current, { x: 70, scale: 0.8, opacity: 1, duration: 0.22 }, 0.76)
          .to(
            linkContainerRef.current,
            { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: 0.18 },
            0.82
          )
          .to(ambientGlowRef.current, { opacity: 0.85, duration: 0.22 }, 0.76)
          .to(caption3Ref.current, { autoAlpha: 0, duration: 0.08 }, 0.76)
          .to(caption4Ref.current, { autoAlpha: 1, duration: 0.12 }, 0.88)
          .to({}, { duration: 0.1 });
      });

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", handleLoad);
      const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        window.removeEventListener("load", handleLoad);
        clearTimeout(refreshTimer);
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="colabs"
      className="relative z-20 w-full bg-[#1b2226] text-white overflow-hidden border-t border-b border-white/10 scroll-mt-20"
      aria-label="Serververse to Glistic Works Interactive Journey"
    >
      <div id="scroll-showcase" className="absolute -top-20 opacity-0 pointer-events-none" />
      <div
        ref={stageRef}
        className="h-screen w-full relative z-20 flex flex-col items-center justify-between pt-24 md:pt-28 pb-5 px-4 overflow-hidden select-none"
      >
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_70%)] rounded-full pointer-events-none" />
          <div
            ref={ambientGlowRef}
            className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,transparent_70%)] rounded-full opacity-15 pointer-events-none transition-opacity duration-300"
          />
        </div>

        {/* Heading & Storyboard Captions */}
        <div className="relative z-30 flex flex-col items-center text-center max-w-2xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-center mb-1">
            <span className="text-white">CO</span>
            <span className="text-[#d4af37]">LABS</span>
          </h2>

          <div className="relative h-12 sm:h-14 w-full flex items-center justify-center">
            <div ref={caption1Ref} className="absolute inset-0 flex flex-col items-center justify-center" />
            <div
              ref={caption2Ref}
              className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-bold tracking-tight text-white">
                ANIK <span className="text-[#d4af37]">ADHIKARI</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-white/60 font-medium mt-0.5">
                Video Editor, Thumbnail Designer &amp; Modern Web Creator
              </p>
            </div>
            <div
              ref={caption3Ref}
              className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-bold tracking-tight text-white">
                BRAND <span className="text-[#d4af37]">AWAKENING</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-white/60 font-medium mt-0.5">
                The GLISTIC WORKS lightning emblem enters the composition
              </p>
            </div>
            <div
              ref={caption4Ref}
              className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-bold tracking-tight text-white">
                <span className="text-white">GLISTIC</span>{" "}
                <span className="text-[#d4af37]">WORKS</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-white/60 font-medium mt-0.5">
                United identity — Transforming visionary ideas into reality
              </p>
            </div>
          </div>
        </div>

        {/* Center Stage */}
        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto my-auto min-h-[360px] sm:min-h-[440px]">
          <div className="relative w-full flex items-center justify-center">
            {/* Browser Mockup */}
            <div
              ref={browserWindowRef}
              className="w-full max-w-[680px] lg:max-w-[760px] h-[350px] sm:h-[410px] md:h-[450px] lg:h-[490px] rounded-2xl overflow-hidden border border-white/15 bg-[#121619] shadow-[0_25px_70px_rgba(0,0,0,0.75)] flex flex-col will-change-transform z-10 relative"
            >
              <div className="h-9 bg-[#0c0c0e] border-b border-white/10 px-4 flex items-center justify-between shrink-0 select-none z-20">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                </div>
                <div className="flex items-center gap-2 px-3 py-0.5 rounded-full bg-black/60 border border-white/10 text-[11px] font-mono text-white/60 max-w-xs w-full justify-center">
                  <Lock className="w-2.5 h-2.5 text-emerald-400" />
                  <span className="text-white/80">serververse.com</span>
                  <span className="text-white/40">/team</span>
                  <RotateCcw className="w-2.5 h-2.5 text-white/30 ml-1.5" />
                </div>
                <div className="w-8" />
              </div>

              <div className="relative flex-1 overflow-hidden bg-black">
                <img
                  ref={webpageImgRef}
                  src={SITE.colabsAssets.webpageScreenshot}
                  alt="Serververse Team Webpage"
                  className="w-full h-auto object-cover object-top will-change-transform select-none pointer-events-none"
                  loading="eager"
                />
              </div>
            </div>

            <div
              ref={dpIndicatorRef}
              className="absolute rounded-full w-12 h-12 border-2 border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.65)] pointer-events-none z-25 opacity-0 will-change-transform"
            />

            <div
              ref={heroPortraitRef}
              className="absolute rounded-full aspect-square w-48 sm:w-64 md:w-72 lg:w-[320px] will-change-transform z-35"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden border-[3px] border-[#555560] shadow-[0_25px_60px_rgba(0,0,0,0.85)] bg-black">
                <img
                  src={SITE.colabsAssets.portraitCircle}
                  alt={SITE.owner}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="eager"
                />
              </div>
            </div>

            <div
              ref={heroEmblemRef}
              className="absolute rounded-full aspect-square w-48 sm:w-64 md:w-72 lg:w-[320px] will-change-transform z-20"
            >
              <div className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.32)_0%,transparent_70%)] opacity-90 pointer-events-none" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-[3px] border-[#666670] shadow-[0_25px_60px_rgba(0,0,0,0.85)] bg-black">
                <img
                  src={SITE.colabsAssets.lightningEmblem}
                  alt="GLISTIC Works Lightning Emblem"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          <div
            ref={linkContainerRef}
            className="relative z-40 mt-6 sm:mt-8 flex flex-col items-center justify-center opacity-0 will-change-transform"
          >
            <a
              href={SITE.serververseTeamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto group inline-flex items-center gap-2.5 text-sm sm:text-base font-bold text-amber-400 hover:text-amber-300 transition-all duration-300 px-6 py-2.5 rounded-full border border-amber-400/40 bg-black/60 hover:bg-black/80 backdrop-blur-md shadow-[0_0_30px_rgba(245,158,11,0.25)]"
            >
              <span className="tracking-wide">{SITE.serververseTeamUrl}</span>
              <ExternalLink className="w-4 h-4 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Scroll Scrub Progress Bar */}
        <div className="relative z-30 flex flex-col items-center gap-2 pb-1">
          <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-white/50">
            <span>Scroll to advance experience</span>
            <ArrowDown className="w-3 h-3 text-amber-400 animate-bounce" />
          </div>
          <div className="w-40 sm:w-56 h-1 bg-white/10 rounded-full overflow-hidden relative">
            <div
              ref={progressBarRef}
              className="absolute left-0 top-0 bottom-0 w-full bg-gradient-to-r from-[#f4f1ea] to-[#d4af37] origin-left scale-x-0 rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
