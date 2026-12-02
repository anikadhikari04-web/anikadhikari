import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { DOORS, SITE, type DoorId, type DoorSpec } from "@/data/site";
import {
  EXAMPLE_VIDEOS,
  LIVE_WEB_PROJECTS,
  PORTFOLIO_ITEMS,
  type ExampleVideoItem,
} from "@/data/portfolio";
import { EDITING_PILLARS } from "@/data/services";
import { SKILL_CATEGORIES } from "@/data/skills";
import ScrollShowcase from "@/components/ScrollShowcase";
import { getDeviceMotionProfile } from "@/lib/devicePerf";
import { anticipationMotionProps } from "@/lib/buttonMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface DisciplineViewProps {
  spec: DoorSpec;
  onBack: () => void;
  onSwitchDoor: (id: DoorId) => void;
}

export function DisciplineView({
  spec,
  onBack,
  onSwitchDoor,
}: DisciplineViewProps) {
  const viewRef = useRef<HTMLDivElement>(null);

  // Smooth portal arrival entrance when stepping inside a door
  useEffect(() => {
    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || !viewRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".door-room-enter", {
        y: profile.tier === "low" ? 10 : 22,
        scale: profile.tier === "low" ? 1 : 0.985,
        opacity: 0,
        duration: profile.tier === "low" ? 0.32 : 0.52,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, viewRef);

    return () => ctx.revert();
  }, [spec.id]);

  return (
    <div
      ref={viewRef}
      className="relative bg-[#181f23] text-[#f7f9fb] pt-24 pb-28 min-h-screen"
    >
      <div className="container mx-auto max-w-6xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Switcher + Header */}
        <div className="door-room-enter flex flex-wrap items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile-desktop inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2a343b] hover:bg-[#36424a] text-xs font-semibold text-white border border-white/20 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to the doors
          </button>

          <div className="flex flex-wrap gap-2">
            {DOORS.map((d) => {
              const active = d.id === spec.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onSwitchDoor(d.id)}
                  className={`btn-tactile-desktop px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                    active
                      ? "bg-[#f4f1ea] text-[#14161b] border-[#f4f1ea]"
                      : "bg-transparent text-[#cfd7e0] border-white/15 hover:text-white hover:border-white/35"
                  }`}
                >
                  {d.heading}
                </button>
              );
            })}
          </div>
        </div>

        <header className="door-room-enter max-w-3xl mb-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#ffd86b] font-semibold mb-2">
            {spec.subtitle}
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold tracking-tight text-white mb-4">
            {spec.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#cfd7e0] leading-relaxed">
            {spec.intro}
          </p>
        </header>

        {/* Door-specific Case Study Content */}
        {spec.id === "web" && <WebRoomContent />}
        {spec.id === "editing" && <EditingRoomContent />}
        {spec.id === "thumbnail" && <ThumbnailRoomContent />}
        {spec.id === "colabs" && <ColabsRoomContent />}
      </div>

      {/* Persistent Floating Bottom-Left "Back to the doors" pill */}
      <button
        type="button"
        onClick={onBack}
        className="btn-tactile-desktop fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2b353c]/95 hover:bg-[#38444d] text-xs font-semibold text-white border border-white/20 shadow-2xl backdrop-blur-md cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to the doors
      </button>
    </div>
  );
}

function WebRoomContent() {
  const webShots = PORTFOLIO_ITEMS.filter((p) => p.category === "web");

  return (
    <div className="space-y-16">
      {/* Isolated Sticky Stack Container (Uniform Heights + Solid Surface = Zero Overlap!) */}
      <div className="relative space-y-8 pb-6">
        {LIVE_WEB_PROJECTS.map((proj, index) => (
          <article
            key={proj.id}
            style={{ top: `${84 + index * 18}px` }}
            className="lg:sticky rounded-3xl bg-[#222a30] border border-white/15 p-6 sm:p-8 lg:p-10 shadow-[0_26px_64px_rgba(0,0,0,0.52)] lg:min-h-[380px] flex items-center overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#181f23] border border-white/20 flex items-center justify-center text-xs font-mono font-bold text-[#ffd86b]">
                    0{index + 1}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#cbd5e1]">
                    {proj.kicker}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-heading font-bold text-white">
                  {proj.title}
                </h3>
                <p className="text-sm font-semibold text-[#e2e8f0]">{proj.subtitle}</p>
                <p className="text-sm text-[#cbd5e1] leading-relaxed">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-[#181f23] border border-white/15 text-xs text-[#f1f5f9]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3">
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f4f1ea] text-[#14161b] text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    Visit Live Site
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#12171b] shadow-xl">
                  <div className="h-7 px-3 bg-[#0e1215] border-b border-white/10 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="ml-2 text-[10px] font-mono text-[#9aa6b4] truncate">
                      {proj.url}
                    </span>
                  </div>
                  <div className="aspect-video overflow-hidden bg-black">
                    <img
                      src={proj.previewImage}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Separate Interface Showcase Grid Below (never covered by sticky stack) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {webShots.map((item) => (
          <div
            key={item.id}
            className="studio-dark-card rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="aspect-video bg-black overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#ffd86b]">
                Interface Design
              </p>
              <h4 className="text-base font-bold text-white mt-1">{item.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EditingRoomContent() {
  const [activeAudio, setActiveAudio] = useState<ExampleVideoItem["id"] | null>(null);
  const [paused, setPaused] = useState<Record<string, boolean>>({});
  const videoEls = useRef<Record<string, HTMLVideoElement | null>>({});

  const togglePlay = useCallback((id: ExampleVideoItem["id"]) => {
    const v = videoEls.current[id];
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused((p) => ({ ...p, [id]: false }));
    } else {
      v.pause();
      setPaused((p) => ({ ...p, [id]: true }));
    }
  }, []);

  const toggleMute = useCallback(
    (id: ExampleVideoItem["id"]) => {
      const target = videoEls.current[id];
      if (!target) return;
      if (activeAudio === id) {
        target.muted = true;
        setActiveAudio(null);
      } else {
        EXAMPLE_VIDEOS.forEach((item) => {
          const el = videoEls.current[item.id];
          if (!el) return;
          el.muted = item.id !== id;
          if (item.id === id && el.paused) {
            el.play().catch(() => {});
            setPaused((p) => ({ ...p, [id]: false }));
          }
        });
        setActiveAudio(id);
      }
    },
    [activeAudio]
  );

  const ytEdits = PORTFOLIO_ITEMS.filter(
    (p) => p.category === "editing" && Boolean(p.videoUrl)
  );

  return (
    <div className="space-y-16">
      {/* Isolated Sticky Video Reel Stack (Uniform lg:h-[400px] so Card 2 NEVER peeks under Card 3!) */}
      <div className="relative space-y-8 pb-8">
        {EXAMPLE_VIDEOS.map((vid, index) => {
          const isMuted = activeAudio !== vid.id;
          const isPaused = Boolean(paused[vid.id]);
          return (
            <article
              key={vid.id}
              style={{ top: `${84 + index * 18}px` }}
              className="lg:sticky rounded-3xl bg-[#222a30] border border-white/15 p-6 sm:p-8 lg:p-10 shadow-[0_26px_64px_rgba(0,0,0,0.52)] lg:h-[410px] flex items-center overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#ffd86b] font-semibold">
                    {vid.kicker}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                    {vid.label}
                  </h3>
                  <p className="text-sm text-[#cfd7e0] leading-relaxed">
                    {vid.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {vid.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-[#181f23] border border-white/15 text-xs text-[#f1f5f9]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center">
                  <div
                    onClick={() => togglePlay(vid.id)}
                    className={`relative overflow-hidden border border-white/20 bg-black cursor-pointer group ${
                      vid.aspect === "9/16"
                        ? "h-[320px] sm:h-[340px] aspect-[9/16] rounded-[24px]"
                        : "w-full max-w-[460px] aspect-video rounded-2xl"
                    }`}
                  >
                    <video
                      ref={(el) => {
                        videoEls.current[vid.id] = el;
                      }}
                      src={vid.src}
                      muted={isMuted}
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />

                    {isPaused && (
                      <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-[#f4f1ea] text-[#14161b] flex items-center justify-center">
                          <Play className="w-5 h-5 fill-current translate-x-0.5" />
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMute(vid.id);
                      }}
                      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                      className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-white/25 text-[11px] font-semibold text-white hover:bg-black"
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>Muted</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-[#ffd86b]" />
                          <span>Audio ON</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dedicated Section Below Sticky Stack (Zero Overlap Guaranteed) */}
      <div className="space-y-10 pt-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EDITING_PILLARS.map((pillar) => (
            <div key={pillar.id} className="studio-dark-card rounded-2xl p-5">
              <h4 className="font-bold text-sm text-white mb-1.5">{pillar.title}</h4>
              <p className="text-xs text-[#cfd7e0] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ytEdits.map((item) => (
            <div key={item.id} className="studio-dark-card rounded-2xl overflow-hidden">
              <div className="aspect-video bg-black">
                <iframe
                  src={item.videoUrl}
                  title={item.title}
                  loading="lazy"
                  className="w-full h-full border-none"
                  allowFullScreen
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <h4 className="font-bold text-white text-sm">{item.title}</h4>
                <span className="text-[11px] font-mono text-[#cfd7e0]">
                  {item.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center pt-4">
          <a
            href={SITE.googleDriveMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            {...anticipationMotionProps}
            style={{ backgroundColor: "#f4f1ea", color: "#14161b" }}
            className="group/drive pill-cta-primary relative overflow-hidden px-7 py-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_22px_50px_rgba(212,175,55,0.28)] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-black/15 to-transparent -skew-x-12 transition-transform duration-700 ease-out group-hover/drive:translate-x-[420%]"
            />
            <span className="relative font-bold text-xs sm:text-sm tracking-wide">
              View Full Drive Archive
            </span>
            <span
              style={{ backgroundColor: "#14161b", color: "#f4f1ea" }}
              className="relative cta-circle transition-transform duration-300 group-hover/drive:scale-105"
            >
              <ExternalLink className="w-3.5 h-3.5 transition-transform duration-300 group-hover/drive:translate-x-0.5 group-hover/drive:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

function ThumbnailRoomContent() {
  const designs = PORTFOLIO_ITEMS.filter(
    (p) => p.category === "thumbnail" || (p.category === "editing" && p.image)
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {designs.map((item) => (
          <article
            key={item.id}
            className="studio-dark-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="aspect-video bg-black overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#ffd86b] mb-1">
                {item.subtitle ?? "Creative Design"}
              </p>
              <h3 className="text-lg font-bold text-white mb-1.5">{item.title}</h3>
              {item.description && (
                <p className="text-xs text-[#cfd7e0] leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ColabsRoomContent() {
  const communityCats = SKILL_CATEGORIES.filter(
    (c) => c.group === "community" || c.id === "ai-automation"
  );

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {communityCats.map((cat) => (
          <div key={cat.id} className="studio-dark-card rounded-2xl p-6">
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#ffd86b] mb-1">
              {cat.subtitle}
            </p>
            <h3 className="text-lg font-bold text-white mb-3">{cat.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-full bg-[#181f23] border border-white/15 text-xs text-[#e2e8f0]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl overflow-hidden border border-white/15">
        <ScrollShowcase />
      </div>
    </div>
  );
}
