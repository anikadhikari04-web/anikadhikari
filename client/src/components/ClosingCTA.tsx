import { useEffect, useRef } from "react";
import { Link } from "wouter";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { getDeviceMotionProfile } from "@/lib/devicePerf";
import { SnowCap } from "@/components/WinterDecor";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ClosingCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".cta-reveal", {
        y: profile.tier === "low" ? 12 : 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="studio-dark-section py-24 md:py-32 px-4 sm:px-6 lg:px-10 border-b border-white/12"
    >
      <div className="container mx-auto max-w-6xl 2xl:max-w-[1440px]">
        <div className="cta-reveal inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#cfd7e0] mb-5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>AVAILABLE FOR NEW WORK</span>
        </div>

        <h2 className="cta-reveal text-4xl sm:text-6xl md:text-[4.35rem] font-heading font-bold leading-[1.05] tracking-tight text-white max-w-4xl mb-6">
          Got a project?
          <span className="block text-[#d5dde6]">Let&apos;s build it together.</span>
        </h2>

        <p className="cta-reveal text-sm sm:text-base text-[#cbd5e1] max-w-lg leading-relaxed mb-10">
          I&apos;m taking on new freelance work: websites, video edits, high-CTR thumbnails,
          and interactive creator setups. Tell me what you&apos;re building and I&apos;ll get
          back to you within a day.
        </p>

        <div className="cta-reveal flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="btn-tactile-desktop relative inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#f4f1ea] text-[#14161b] font-bold text-sm cursor-pointer"
          >
            <SnowCap variant="pill" />
            <span>Start a project</span>
            <span className="w-8 h-8 rounded-full bg-[#14161b] text-[#f4f1ea] inline-flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            href="/portfolio"
            className="btn-tactile-desktop relative inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
          >
            <SnowCap variant="pill" />
            See my work
          </Link>
        </div>
      </div>
    </section>
  );
}
