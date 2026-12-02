import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { LIVE_WEB_PROJECTS, PORTFOLIO_ITEMS } from "@/data/portfolio";
import { SITE } from "@/data/site";

const FILTER_TABS = [
  { id: "all", label: "All Work" },
  { id: "editing", label: "Video Editing" },
  { id: "thumbnail", label: "Thumbnails" },
  { id: "web", label: "Web Design" },
] as const;

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]["id"]>("all");
  const [, setLocation] = useLocation();

  const handleColabsClick = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("scrollToSection", "colabs");
    }
    setLocation("/");
    window.location.hash = "colabs";
  };

  const filteredProjects =
    filter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <header className="max-w-3xl mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-2">
            Archive
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--ink-primary)] mb-4">
            Selected Work
          </h1>
          <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
            A curated archive of live websites, video edits, and high-CTR thumbnails.
          </p>
        </header>

        {/* Live Web Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {LIVE_WEB_PROJECTS.map((proj) => (
            <a
              key={proj.id}
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-1">
                  {proj.label}
                </p>
                <h2 className="text-lg font-heading font-bold text-[var(--ink-primary)]">
                  {proj.title}
                </h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  {proj.subtitle}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] shrink-0" />
            </a>
          ))}
        </div>

        {/* Filter Bar + Colabs / Drive links */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--pill-bg)] text-[var(--pill-ink)] border-[var(--pill-bg)]"
                      : "bg-transparent text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5 text-xs font-medium">
            <button
              type="button"
              onClick={handleColabsClick}
              className="text-[var(--ink-primary)] hover:underline cursor-pointer"
            >
              Colabs &rarr;
            </button>
            <a
              href={SITE.googleDriveMoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:underline"
            >
              More on Google Drive
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all"
            >
              <div className="aspect-video overflow-hidden bg-black">
                {project.videoUrl ? (
                  <iframe
                    src={project.videoUrl}
                    title={project.title}
                    loading="lazy"
                    className="w-full h-full border-none"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="p-5">
                <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--ink-muted)] mb-1">
                  {project.category === "web"
                    ? "Web Design"
                    : project.category === "editing"
                    ? "Video Editing"
                    : "Thumbnail"}
                </p>
                <h3 className="text-lg font-heading font-bold text-[var(--ink-primary)]">
                  {project.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
