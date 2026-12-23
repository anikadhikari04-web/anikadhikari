import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock } from "lucide-react";
import { STORY_TIMELINE } from "@/data/site";
import { getDeviceMotionProfile } from "@/lib/devicePerf";
import { SnowCap } from "@/components/WinterDecor";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll-scrubbed "My story · Let's go back in time." section
 * featuring Pose-to-Pose year slot transitions with Squash & Stretch settle.
 */
export function StoryTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = sectionRef.current;
    const rail = railRef.current;
    if (!root || !rail) return;

    const syncActiveFromViewport = () => {
      const items = Array.from(
        rail.querySelectorAll<HTMLElement>(".story-milestone-item")
      );
      if (items.length === 0) return;

      const focusY = window.innerHeight * 0.42;
      let bestIdx = 0;
      let bestDist = Infinity;

      items.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const dist =
          rect.top <= focusY && rect.bottom >= focusY
            ? 0
            : Math.min(Math.abs(rect.top - focusY), Math.abs(rect.bottom - focusY));
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rail,
        start: "top 85%",
        end: "bottom 15%",
        onUpdate: syncActiveFromViewport,
        onRefresh: syncActiveFromViewport,
      });
    }, root);

    // Refresh ScrollTrigger whenever document height changes (e.g., entering/exiting a Door room above)
    let refreshTimer: number | null = null;
    let lastBodyHeight = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const currentH = document.body.scrollHeight;
      if (Math.abs(currentH - lastBodyHeight) < 8) return;
      lastBodyHeight = currentH;
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        syncActiveFromViewport();
      }, 60);
    });
    ro.observe(document.body);

    window.addEventListener("scroll", syncActiveFromViewport, { passive: true });
    syncActiveFromViewport();

    return () => {
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      ro.disconnect();
      window.removeEventListener("scroll", syncActiveFromViewport);
      ctx.revert();
    };
  }, []);

  // Snappy Pose-to-Pose + Squash & Stretch settle when active year changes
  useEffect(() => {
    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || !yearRef.current) return;

    if (profile.tier === "low") {
      gsap.fromTo(
        yearRef.current,
        { opacity: 0.4, y: 8 },
        { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", clearProps: "transform,opacity" }
      );
      return;
    }

    gsap.fromTo(
      yearRef.current,
      { y: 18, scaleY: 1.08, scaleX: 0.96, opacity: 0.25 },
      {
        y: 0,
        scaleY: 1,
        scaleX: 1,
        opacity: 1,
        duration: 0.36,
        ease: "back.out(1.7)",
        clearProps: "transform,opacity",
      }
    );
  }, [activeIndex]);

  const current = STORY_TIMELINE[activeIndex] ?? STORY_TIMELINE[0];
  const progressPct = ((activeIndex + 1) / STORY_TIMELINE.length) * 100;

  return (
    <section
      ref={sectionRef}
      id="my-story"
      className="studio-dark-section relative py-24 md:py-32 px-4 sm:px-6 lg:px-10 border-b border-white/10 overflow-x-clip"
    >
      {/* Subtle warm radial glow behind the giant year */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.13)_0%,transparent_70%)] pointer-events-none"
      />

      <div className="container mx-auto max-w-6xl 2xl:max-w-[1440px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Sticky Left Column: Heading + Giant Scrubbed Year */}
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#cfd7e0] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#ffd86b]" />
              <span>My story</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              Let&apos;s go back in time.
            </h2>

            <div className="relative inline-block">
              <SnowCap
                variant="text-bar"
                className="-top-[6px] left-[2px] w-[124px] sm:w-[155px] opacity-90"
              />
              <div
                ref={yearRef}
                className="text-[clamp(4rem,10vw,6.8rem)] font-heading font-extrabold leading-none tracking-tight text-white tabular-nums my-4"
              >
                {current.year}
              </div>
            </div>

            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#cfd7e0] mb-4">
              {current.period}
            </p>

            {/* Counter + Progress Line */}
            <div className="flex items-center gap-4 max-w-xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#cfd7e0] shrink-0">
                <Clock className="w-3.5 h-3.5" />
                {current.index}
              </span>
              <div className="flex-1 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#ffd86b] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Timeline Rail */}
          <div
            ref={railRef}
            className="lg:col-span-7 min-w-0 relative pl-7 sm:pl-10 border-l border-white/20 space-y-14"
          >
            {STORY_TIMELINE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={item.year + item.role}
                  className={`story-milestone-item relative transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-65 hover:opacity-90"
                  }`}
                >
                  {/* Festive Glowing Lantern Timeline Node */}
                  <span
                    className={`absolute -left-[35px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? "timeline-node--winter bg-[#ffe699] border-[#fff8d6] scale-125"
                        : "bg-[#222a30] border-[#ffd86b]/55 shadow-[0_0_10px_rgba(255,190,70,0.45)]"
                    }`}
                  >
                    {isActive && (
                      <img
                        src="/assets/winter/14-timeline-node-glow.svg"
                        alt=""
                        aria-hidden="true"
                        draggable="false"
                        className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 max-w-none"
                      />
                    )}
                  </span>

                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#aeb9c4] mb-1.5">
                    {item.period}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-semibold text-[#cfd7e0] mt-1 mb-4">
                    {item.company}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#e2e8f0] leading-relaxed">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="text-[#ffd86b] mt-0.5">–</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
