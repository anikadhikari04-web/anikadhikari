import { useRef, useState } from "react";
import gsap from "gsap";
import { MessageCircle, Mail, X } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { SITE } from "@/data/site";
import { getDeviceMotionProfile } from "@/lib/devicePerf";
import { SnowCap } from "@/components/WinterDecor";

/**
 * Refined architectural studio quick-connect dock (replaces generic bright
 * template chatbot bubbles while keeping WhatsApp, Discord & Email one click away).
 */
export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const toggleMenu = () => {
    const next = !open;
    setOpen(next);

    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || !triggerRef.current) return;

    // Snappy squash-and-stretch feedback on trigger
    gsap.fromTo(
      triggerRef.current,
      { scale: 0.9 },
      { scale: 1, duration: 0.32, ease: "back.out(2.2)", clearProps: "transform" }
    );

    if (next && menuRef.current) {
      gsap.fromTo(
        menuRef.current.children,
        { y: 10, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
        }
      );
    }
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2.5"
      aria-label="Quick chat shortcuts"
    >
      {open && (
        <div
          ref={menuRef}
          className="flex flex-col items-end gap-2 mb-1"
        >
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#181a1f] text-[#f4f1ea] border border-white/15 text-xs font-medium shadow-xl hover:-translate-x-0.5 transition-transform"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>WhatsApp</span>
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
          </a>

          <a
            href={SITE.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#181a1f] text-[#f4f1ea] border border-white/15 text-xs font-medium shadow-xl hover:-translate-x-0.5 transition-transform"
          >
            <span>Discord</span>
            <FaDiscord className="w-3.5 h-3.5 text-[#8ea1e1]" />
          </a>

          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#181a1f] text-[#f4f1ea] border border-white/15 text-xs font-medium shadow-xl hover:-translate-x-0.5 transition-transform"
          >
            <span>Email</span>
            <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
          </a>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={toggleMenu}
        aria-expanded={open}
        aria-label={open ? "Close quick chat menu" : "Open quick chat menu"}
        className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#181a1f]/95 hover:bg-[#181a1f] text-[#f4f1ea] border border-white/20 shadow-[0_12px_32px_rgba(0,0,0,0.32)] backdrop-blur-md text-xs font-medium cursor-pointer transition-colors"
      >
        <SnowCap variant="badge" className="-top-[9px] left-[8%] w-[84%]" />
        {open ? (
          <>
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </>
        ) : (
          <>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Direct Chat</span>
          </>
        )}
      </button>
    </div>
  );
}
