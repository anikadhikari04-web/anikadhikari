import { useEffect, useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { DoorsSection } from "@/components/DoorsSection";
import { StoryTimeline } from "@/components/StoryTimeline";
import { ClosingCTA } from "@/components/ClosingCTA";
import type { DoorId } from "@/data/site";
import { scrollToPosition } from "@/lib/smoothScroll";

export default function Home() {
  const [selectedDoor, setSelectedDoor] = useState<DoorId | null>(null);

  // Support #colabs or #doors-stage deep links smoothly with Lenis
  useEffect(() => {
    const targetSection =
      (typeof window !== "undefined" && sessionStorage.getItem("scrollToSection")) ||
      (window.location.hash ? window.location.hash.replace("#", "") : null);

    if (targetSection === "colabs" || targetSection === "scroll-showcase") {
      sessionStorage.removeItem("scrollToSection");
      setSelectedDoor("colabs");
      requestAnimationFrame(() => {
        const el = document.getElementById("doors-stage");
        el?.scrollIntoView({ behavior: "auto" });
        scrollToPosition("#doors-stage", { offset: -64, immediate: true });
      });
    } else if (targetSection === "doors-stage") {
      sessionStorage.removeItem("scrollToSection");
      requestAnimationFrame(() => {
        const el = document.getElementById("doors-stage");
        el?.scrollIntoView({ behavior: "auto" });
        scrollToPosition("#doors-stage", { offset: -64, immediate: true });
      });
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection onSelectDoor={setSelectedDoor} />
      <DoorsSection selectedDoor={selectedDoor} onSelectDoor={setSelectedDoor} />
      <StoryTimeline />
      <ClosingCTA />
    </div>
  );
}
