import { Link } from "wouter";
import { CheckCircle2, Download, ExternalLink, ArrowRight } from "lucide-react";
import profileImg from "@/assets/assetsabout.jpg";
import { ABOUT_HIGHLIGHTS, EXPERTISE_CARDS, SITE, STATS } from "@/data/site";
import { StoryTimeline } from "@/components/StoryTimeline";
import { anticipationMotionProps } from "@/lib/buttonMotion";

export default function About() {
  return (
    <div className="min-h-screen pt-28">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pb-20">
        {/* Bio Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 relative group max-w-md mx-auto lg:mx-0 w-full">
            <div className="aspect-[4/4.5] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] shadow-xl relative">
              <img
                src={profileImg}
                alt={SITE.owner}
                {...({ fetchpriority: "high" } as Record<string, string>)}
                className="w-full h-full object-cover object-top"
              />
              <a
                href={profileImg}
                download="Anik Adhikari.jpg"
                {...anticipationMotionProps}
                className="btn-tactile-desktop absolute bottom-4 right-4 bg-[#181a1f]/90 hover:bg-[#181a1f] text-white p-3 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg cursor-pointer"
                title="Download Portrait"
                aria-label="Download profile image"
              >
                <Download className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Creator &amp; Builder</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--ink-primary)]">
              About {SITE.owner}
            </h1>

            <p className="text-[var(--ink-secondary)] text-base sm:text-lg mb-4 leading-relaxed">
              My name is{" "}
              <span className="text-[var(--ink-primary)] font-semibold">
                {SITE.owner}
              </span>
              . I run a gaming channel on YouTube (@GlisticGamer) and build modern,
              high-quality digital experiences for creators and businesses under{" "}
              <span className="text-[var(--ink-primary)] font-semibold">
                {SITE.brand}
              </span>
              .
            </p>

            <p className="text-[var(--ink-secondary)] text-base sm:text-lg mb-7 leading-relaxed">
              I help clients with Video Editing, Thumbnail Designing, and Website Building —
              combining technical precision with visual storytelling.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#b58d24] shrink-0" />
                  <span className="font-medium text-[var(--ink-primary)]">{item}</span>
                </div>
              ))}
            </div>

            <Link href="/contact" {...anticipationMotionProps} className="pill-cta-primary cursor-pointer">
              <span>Work With Me</span>
              <span className="cta-circle">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* YouTube Intro Section */}
        <section className="mb-24">
          <div className="mb-8">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-2">
              Studio Introduction
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--ink-primary)]">
              About Glistic Works
            </h2>
          </div>

          <div className="max-w-4xl rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-black shadow-2xl">
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src={SITE.youtubeAboutEmbed}
                title="About Glistic Works"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* Expertise & Stats */}
        <section className="mb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPERTISE_CARDS.map((card) => (
            <div
              key={card.title}
              className="p-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
            >
              <h3 className="text-xl font-heading font-bold mb-3 text-[var(--ink-primary)]">
                {card.title}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-5">
                {card.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full bg-[var(--bg-surface-alt)] text-[var(--ink-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-2xl p-8 md:p-10 bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <h3 className="text-3xl md:text-5xl font-heading font-bold text-[var(--ink-primary)] mb-1">
                  {stat.value}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-8 text-[var(--ink-primary)]">
            Resume
          </h2>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-10">
            <div className="w-full max-w-md rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-lg bg-white">
              <img
                src={SITE.resumePath}
                alt="Anik Adhikari Resume"
                loading="lazy"
                className="w-full select-none"
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
              />
            </div>

            <div className="flex flex-col gap-3 w-full max-w-xs">
              <a
                href={SITE.resumePath}
                download="Anik_Adhikari_Resume.jpg"
                {...anticipationMotionProps}
                className="pill-cta-primary justify-between cursor-pointer"
              >
                <span>Download Resume</span>
                <span className="cta-circle">
                  <Download className="w-4 h-4" />
                </span>
              </a>
              <a
                href={SITE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                {...anticipationMotionProps}
                className="pill-cta-secondary cursor-pointer"
              >
                <span>View Full Size</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Scroll-scrubbed Timeline */}
      <StoryTimeline />
    </div>
  );
}
