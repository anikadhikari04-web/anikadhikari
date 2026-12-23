import { Link, useLocation } from "wouter";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronDown, Maximize2, Minimize2, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE, SKILLS_DROPDOWN_ITEMS } from "@/data/site";
import { getDeviceMotionProfile } from "@/lib/devicePerf";
import { SnowCap } from "@/components/WinterDecor";

function formatLocalClock(now: Date): string {
  const timeStr = now
    .toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .toLowerCase()
    .replace(" ", "");

  const dateStr = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return `Local time  ${timeStr}  ·  ${dateStr}`;
}

export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [clockLabel, setClockLabel] = useState(() => formatLocalClock(new Date()));
  const [overDarkSection, setOverDarkSection] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const skillsMenuWrapRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setClockLabel(formatLocalClock(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const checkScrollContrast = () => {
      if (location !== "/") {
        setOverDarkSection(false);
        return;
      }
      const doorsEl = document.getElementById("doors-stage");
      if (!doorsEl) {
        setOverDarkSection(false);
        return;
      }
      const rect = doorsEl.getBoundingClientRect();
      setOverDarkSection(rect.top <= 64);
    };

    checkScrollContrast();
    window.addEventListener("scroll", checkScrollContrast, { passive: true });
    return () => window.removeEventListener("scroll", checkScrollContrast);
  }, [location]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!skillsOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        skillsMenuWrapRef.current &&
        !skillsMenuWrapRef.current.contains(e.target as Node)
      ) {
        setSkillsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSkillsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [skillsOpen]);

  // Animate Skills dropdown open + staggered item follow-through
  useEffect(() => {
    const profile = getDeviceMotionProfile();
    if (!skillsOpen || profile.reducedMotion || !dropdownRef.current) return;
    const container = dropdownRef.current;
    const items = container.querySelectorAll("[data-skill-item]");

    const tl = gsap.timeline();
    tl.fromTo(
      container,
      { y: -10, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.22,
        ease: "back.out(1.6)",
        clearProps: "transform,opacity",
      }
    );
    if (items.length > 0 && profile.tier !== "low") {
      tl.fromTo(
        items,
        { x: -10, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.24,
          stagger: 0.042,
          ease: "back.out(1.5)",
          clearProps: "transform,opacity",
        },
        "-=0.14"
      );
    }

    return () => {
      tl.kill();
    };
  }, [skillsOpen]);

  const handleReloadHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    setSkillsOpen(false);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("scrollToSection");
      window.location.assign("/");
    }
  };

  // Tactile follow-through pulse on navbar / skill clicks
  const pulseNavClick = (el: HTMLElement | null) => {
    const profile = getDeviceMotionProfile();
    if (!el || profile.reducedMotion) return;
    gsap.fromTo(
      el,
      { scale: 0.92 },
      { scale: 1, duration: 0.26, ease: "elastic.out(1.2, 0.5)", clearProps: "transform" }
    );
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setSkillsOpen(false);
  }, [location]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if browser blocks fullscreen
    }
  };

  const skillRoutes = [
    "/web-development",
    "/video-editing",
    "/thumbnail-design",
    "/portfolio",
    "/editing",
  ];
  const isSkillActive = skillRoutes.includes(location);

  const isDarkRoute =
    overDarkSection ||
    [
      "/web-development",
      "/video-editing",
      "/thumbnail-design",
      "/colabs",
      "/editing",
    ].includes(location);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${
          isDarkRoute
            ? "bg-[#151b1f]/95 border-white/15 text-[#f7f9fb]"
            : "bg-[#f4f1ea]/95 dark:bg-[#181f23]/95 border-[var(--border-subtle)] text-[var(--ink-primary)]"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="container mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 sm:px-6 lg:pl-10 pr-16 sm:pr-24 lg:pr-24 h-16 flex items-center justify-between gap-4"
        >
          {/* Mobile & Tablet Brand (logo + name reloads homepage) */}
          <a
            href="/"
            onClick={(e) => {
              pulseNavClick(e.currentTarget);
              handleReloadHome(e);
            }}
            className="lg:hidden nav-btn-animate inline-flex items-center gap-2 text-sm font-heading font-bold tracking-tight cursor-pointer"
          >
            <img
              src={SITE.logoPath}
              alt="Glistic Works"
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            <span>{SITE.owner}</span>
          </a>

          {/* Desktop Navigation with Skills Dropdown */}
          <ul className="hidden lg:flex items-center gap-7">
            <li>
              <a
                href="/"
                aria-current={location === "/" ? "page" : undefined}
                onClick={(e) => {
                  pulseNavClick(e.currentTarget);
                  handleReloadHome(e);
                }}
                className={`nav-btn-animate relative inline-block py-1.5 text-[13px] cursor-pointer ${
                  isDarkRoute
                    ? location === "/"
                      ? "text-white font-semibold"
                      : "text-[#cfd7e0] hover:text-white font-medium"
                    : location === "/"
                    ? "text-[var(--ink-primary)] font-semibold"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-medium"
                }`}
              >
                Home
                {location === "/" && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${
                      isDarkRoute ? "bg-white" : "bg-[var(--ink-primary)]"
                    }`}
                  />
                )}
              </a>
            </li>

            {/* Skills Dropdown replacing crowded individual skill links */}
            <li
              ref={skillsMenuWrapRef}
              className="relative"
              onMouseEnter={() => setSkillsOpen(true)}
              onMouseLeave={() => setSkillsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={skillsOpen}
                aria-haspopup="true"
                onClick={(e) => {
                  pulseNavClick(e.currentTarget);
                  setSkillsOpen((v) => !v);
                }}
                className={`nav-btn-animate relative inline-flex items-center gap-1 py-1.5 text-[13px] cursor-pointer ${
                  isDarkRoute
                    ? isSkillActive
                      ? "text-white font-semibold"
                      : "text-[#cfd7e0] hover:text-white font-medium"
                    : isSkillActive
                    ? "text-[var(--ink-primary)] font-semibold"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-medium"
                }`}
              >
                <span>Skills</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    skillsOpen ? "rotate-180" : ""
                  }`}
                />
                {isSkillActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${
                      isDarkRoute ? "bg-white" : "bg-[var(--ink-primary)]"
                    }`}
                  />
                )}
              </button>

              {skillsOpen && (
                <div
                  ref={dropdownRef}
                  role="menu"
                  aria-label="Skills and services"
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="rounded-2xl p-2 bg-[#181f23]/95 backdrop-blur-xl border border-white/15 shadow-[0_24px_50px_rgba(0,0,0,0.45)] text-[#f7f9fb]">
                    {SKILLS_DROPDOWN_ITEMS.map((item) => {
                      const active = location === item.href;
                      return (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          role="menuitem"
                          data-skill-item
                          onClick={(e) => {
                            pulseNavClick(e.currentTarget);
                            setSkillsOpen(false);
                          }}
                          className={`group/skill flex items-start gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 ease-out hover:translate-x-1 active:scale-[0.97] ${
                            active
                              ? "bg-white/12 text-white"
                              : "hover:bg-white/8 text-[#e5ebf1]"
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 transition-transform duration-200 ease-out group-hover/skill:scale-125"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          <span>
                            <span className="block text-xs font-semibold text-white">
                              {item.label}
                            </span>
                            <span className="block text-[11px] text-[#aeb9c4]">
                              {item.subtitle}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </li>

            {NAV_LINKS.filter((l) => l.href !== "/").map((link) => {
              const isActive = location === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => pulseNavClick(e.currentTarget)}
                    className={`nav-btn-animate relative inline-block py-1.5 text-[13px] ${
                      isDarkRoute
                        ? isActive
                          ? "text-white font-semibold"
                          : "text-[#cfd7e0] hover:text-white font-medium"
                        : isActive
                        ? "text-[var(--ink-primary)] font-semibold"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-medium"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${
                          isDarkRoute ? "bg-white" : "bg-[var(--ink-primary)]"
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Live Clock Pill + Fullscreen Toggle with Winter Frosting */}
          <div className="hidden sm:flex items-center gap-2">
            <span
              className={`relative inline-flex items-center px-3.5 py-1.5 rounded-full border text-[11px] font-mono tabular-nums whitespace-nowrap ${
                isDarkRoute
                  ? "border-white/20 text-[#e2e8f0] bg-white/[0.04]"
                  : "border-[var(--border-subtle)] text-[var(--ink-secondary)]"
              }`}
            >
              <SnowCap variant="navpill" />
              {clockLabel}
            </span>

            <button
              type="button"
              onClick={(e) => {
                pulseNavClick(e.currentTarget);
                toggleFullscreen();
              }}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen mode"}
              className={`btn-tactile-desktop relative hidden md:inline-flex items-center justify-center w-8 h-8 rounded-full border cursor-pointer ${
                isDarkRoute
                  ? "border-white/20 text-[#e2e8f0] hover:bg-white/10"
                  : "border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-black/5 dark:hover:bg-white/10"
              }`}
            >
              <SnowCap variant="navcircle" />
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className={`lg:hidden p-2 rounded-lg border transition-colors ${
              isDarkRoute
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-black/5 dark:hover:bg-white/5"
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </header>

      {/* Native top-layer <dialog> mobile drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        className="m-0 mr-auto h-full max-h-none w-[min(21rem,86vw)] max-w-none bg-[var(--bg-page)] text-[var(--ink-primary)] border-r border-[var(--border-subtle)] p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col h-full overflow-y-auto">
          <div className="flex items-center justify-between px-6 h-16 border-b border-[var(--border-subtle)] shrink-0">
            <span className="font-heading font-bold text-base">{SITE.brand}</span>
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 rounded-lg border border-[var(--border-subtle)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-6 flex-1">
            <ul className="space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = location === link.href;
                const itemCls = `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-black/5 dark:hover:bg-white/5"
                }`;
                return (
                  <li key={link.href}>
                    {link.href === "/" ? (
                      <a href="/" onClick={handleReloadHome} className={itemCls}>
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={itemCls}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div>
              <p className="px-4 text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-2">
                Skills &amp; Doors
              </p>
              <ul className="space-y-1.5">
                {SKILLS_DROPDOWN_ITEMS.map((item) => (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-5 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--ink-muted)]">
            {clockLabel}
          </div>
        </div>
      </dialog>
    </>
  );
}
