import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { DOORS, type DoorId } from "@/data/site";
import { DoorsScene3D } from "@/components/DoorsScene3D";
import { DisciplineView } from "@/components/DisciplineView";
import { ChristmasStringLights, SnowCap } from "@/components/WinterDecor";
import { scrollToPosition } from "@/lib/smoothScroll";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

interface DoorsSectionProps {
  selectedDoor: DoorId | null;
  onSelectDoor: (doorId: DoorId | null) => void;
}

export function DoorsSection({ selectedDoor, onSelectDoor }: DoorsSectionProps) {
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [enteringDoor, setEnteringDoor] = useState<DoorId | null>(null);
  const [portalFade, setPortalFade] = useState(false);

  const [isStackedTablet, setIsStackedTablet] = useState(false);

  const enterTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTabletGrid = () => {
      setIsStackedTablet(
        window.innerWidth <= 1180 && window.innerHeight >= window.innerWidth
      );
    };
    updateTabletGrid();
    window.addEventListener("resize", updateTabletGrid);
    return () => {
      window.removeEventListener("resize", updateTabletGrid);
      if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
      if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
    };
  }, []);

  // Smart side positioning: float card on the OPPOSITE outer side (aware of 2x2 tablet vs 4-across desktop)
  const isRightSideDoor = isStackedTablet
    ? hoveredDoor === "editing" || hoveredDoor === "colabs"
    : hoveredDoor === "thumbnail" || hoveredDoor === "colabs";
  const previewSidePositionClass = isRightSideDoor
    ? "left-4 lg:left-8 xl:left-12"
    : "right-4 lg:right-8 xl:right-12";

  // Smooth blurred card staging entrance beside the opening door
  useEffect(() => {
    const profile = getDeviceMotionProfile();
    if (!hoveredDoor || profile.reducedMotion || !previewCardRef.current) return;

    const fromX = isRightSideDoor ? -18 : 18;
    gsap.fromTo(
      previewCardRef.current,
      { x: fromX, y: 12, opacity: 0, scale: 0.95 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: "back.out(1.5)",
        clearProps: "transform,opacity",
      }
    );
  }, [hoveredDoor, isRightSideDoor]);

  const triggerDoorEnter = (doorId: DoorId) => {
    if (enteringDoor) return;

    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion) {
      onSelectDoor(doorId);
      scrollToPosition("#doors-stage", { offset: -64, immediate: true });
      return;
    }

    setEnteringDoor(doorId);
    // Begin seamless portal crossfade during the final 240ms of the 3D Bezier camera dolly
    fadeTimerRef.current = window.setTimeout(() => {
      setPortalFade(true);
    }, 540);

    enterTimerRef.current = window.setTimeout(() => {
      setEnteringDoor(null);
      setHoveredDoor(null);
      onSelectDoor(doorId);
      scrollToPosition("#doors-stage", { offset: -64, immediate: true });
      window.setTimeout(() => setPortalFade(false), 120);
    }, 780);
  };

  const handleBackToDoors = () => {
    onSelectDoor(null);
    setHoveredDoor(null);
    setPortalFade(false);
    scrollToPosition("#doors-stage", { offset: -64 });
  };

  const activeSpec = DOORS.find((d) => d.id === hoveredDoor) ?? null;
  const enteredSpec = DOORS.find((d) => d.id === selectedDoor) ?? null;

  return (
    <section
      id="doors-stage"
      className="studio-dark-section relative min-h-[100dvh] border-y border-white/10 transition-colors overflow-x-clip"
    >
      {/* Seamless Portal Transition Veil when camera dives through a door */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-[#181f23] pointer-events-none transition-opacity duration-300 ${
          portalFade ? "opacity-100" : "opacity-0"
        }`}
      />

      {enteredSpec ? (
        <DisciplineView
          spec={enteredSpec}
          onBack={handleBackToDoors}
          onSwitchDoor={(id) => onSelectDoor(id)}
        />
      ) : (
        <div className="relative flex flex-col justify-between min-h-[100dvh] pt-20 pb-8">
          {/* Full-section WebGL Doors Canvas (no cropped canvas box cutting through floor snowbanks) */}
          <DoorsScene3D
            activeDoorId={hoveredDoor}
            enteringDoorId={enteringDoor}
            onHoverDoor={setHoveredDoor}
            onEnterDoor={triggerDoorEnter}
          />

          {/* Heading */}
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 text-center relative z-20 pointer-events-none">
            <h2 className="text-3xl sm:text-5xl md:text-[3.4rem] font-heading font-bold tracking-tight text-white">
              Magic happens behind the doors
            </h2>
            <p className="text-xs sm:text-sm text-[#cfd7e0] mt-2">
              Hover any door to preview, or click to step inside.
            </p>
          </div>

          {/* Draped String Lights & Floating Frosted Card */}
          <div className="relative flex-1 min-h-[560px] md:min-h-[680px] lg:min-h-0 flex items-center justify-center my-1 pt-2 sm:pt-4 pointer-events-none">
            <ChristmasStringLights
              variant="garland"
              className="absolute top-0 left-0 right-0 z-40"
            />

            {activeSpec && !enteringDoor && (
              <div
                ref={previewCardRef}
                className={`hidden md:block pointer-events-none absolute top-1/2 -translate-y-1/2 z-30 w-[min(19.5rem,27vw)] p-5 rounded-3xl bg-[#0e1418]/70 backdrop-blur-2xl border border-white/25 shadow-[0_28px_70px_rgba(0,0,0,0.65)] ${previewSidePositionClass}`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: activeSpec.colorHex }}
                  />
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#ffd86b] font-semibold">
                    {activeSpec.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl lg:text-3xl font-heading font-bold text-white mb-4">
                  {activeSpec.heading}
                </h3>

                <ul className="space-y-2">
                  {activeSpec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#f1f5f9] leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#ffd86b] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-white/15 text-[11px] font-mono uppercase tracking-wider text-[#cfd7e0]">
                  Click door to enter &rarr;
                </p>
              </div>
            )}
          </div>

          {/* Quick-Enter Selector Pills */}
          <div className="container mx-auto max-w-5xl px-4 pb-12 xl:pb-0 relative z-20 pointer-events-none">
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-4 sm:gap-x-3.5 sm:gap-y-4">
              {DOORS.map((door) => {
                const isHovered = hoveredDoor === door.id;
                return (
                  <button
                    key={door.id}
                    type="button"
                    onMouseEnter={() => setHoveredDoor(door.id)}
                    onMouseLeave={() => setHoveredDoor(null)}
                    onFocus={() => setHoveredDoor(door.id)}
                    onClick={() => triggerDoorEnter(door.id)}
                    className={`pointer-events-auto btn-tactile-desktop relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer ${
                      isHovered
                        ? "bg-[#f4f1ea] text-[#14161b] border-[#f4f1ea] -translate-y-0.5 shadow-lg"
                        : "bg-[#222a30]/95 text-[#e2e8f0] border-white/15 hover:border-white/35"
                    }`}
                  >
                    <SnowCap variant="badge" />
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: door.colorHex }}
                    />
                    <span>{door.heading}</span>
                    <ArrowRight className="w-3 h-3 opacity-80" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
