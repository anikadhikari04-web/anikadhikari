import { useLocation } from "wouter";
import { DOORS, type DoorId } from "@/data/site";
import { DisciplineView } from "@/components/DisciplineView";
import { ClosingCTA } from "@/components/ClosingCTA";
import { scrollToPosition } from "@/lib/smoothScroll";

export default function DisciplinePage({ doorId }: { doorId: DoorId }) {
  const [, setLocation] = useLocation();
  const spec = DOORS.find((d) => d.id === doorId) ?? DOORS[0];

  const handleBack = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("scrollToSection", "doors-stage");
    }
    setLocation("/");
  };

  const handleSwitch = (id: DoorId) => {
    const target = DOORS.find((d) => d.id === id);
    if (target) {
      setLocation(target.route);
      scrollToPosition(0, { immediate: true });
    }
  };

  return (
    <div className="studio-dark-section min-h-screen">
      <DisciplineView
        spec={spec}
        onBack={handleBack}
        onSwitchDoor={handleSwitch}
      />
      <ClosingCTA />
    </div>
  );
}
