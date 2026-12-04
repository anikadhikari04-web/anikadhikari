import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { X, Download, ExternalLink, ArrowRight } from "lucide-react";
import { SKILL_CATEGORIES, SKILL_GROUPS, type SkillGroup } from "@/data/skills";
import { SITE, STATS } from "@/data/site";

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Interactive "My ability card" modal opened from the Hero portrait badge.
 * Houses Anik's filterable 10 skill categories, stats, and resume actions cleanly
 * without cluttering the editorial landing layout.
 */
export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [group, setGroup] = useState<SkillGroup>("all");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const categories =
    group === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.group === group);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Anik Adhikari Ability Card"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[min(94vw,58rem)] max-h-[88dvh] rounded-2xl bg-[#1b2226] text-[#f2f4f7] border border-white/15 p-0 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm overflow-hidden"
    >
      <div className="flex flex-col max-h-[88dvh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#a8b2bc]">
              Ability Card &amp; Resume
            </p>
            <h2 className="text-xl font-heading font-bold text-white">
              {SITE.owner} — {SITE.brand}
            </h2>
          </div>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close ability card"
            className="p-2 rounded-full border border-white/15 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6" data-lenis-prevent>
          {/* Proof Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 rounded-xl bg-[#232b30] border border-white/10"
              >
                <p className="text-2xl font-heading font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-[#a8b2bc] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {SKILL_GROUPS.map((g) => {
              const active = group === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGroup(g.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? "bg-[#f4f1ea] text-[#181a1f] border-[#f4f1ea]"
                      : "bg-transparent text-[#a8b2bc] border-white/15 hover:text-white"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-4 rounded-xl bg-[#232b30] border border-white/10"
              >
                <div className="flex items-baseline justify-between mb-2.5">
                  <h3 className="text-sm font-bold text-white">{cat.title}</h3>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c969e]">
                    {cat.subtitle}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full bg-[#1b2226] border border-white/10 text-[11px] text-[#d1d5db]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-white/10 bg-[#151a1e] shrink-0">
          <div className="flex flex-wrap gap-2.5">
            <a
              href={SITE.resumePath}
              download="Anik_Adhikari_Resume.jpg"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f4f1ea] text-[#181a1f] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume
            </a>
            <a
              href={SITE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 text-xs font-medium text-white hover:bg-white/5 transition-colors"
            >
              View Resume
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <Link
            href="/about"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d4af37] hover:underline"
          >
            Full Story &amp; Video Intro
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
