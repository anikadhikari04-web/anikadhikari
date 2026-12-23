import { getDeviceMotionProfile } from "@/lib/devicePerf";

export interface WinterSnowOptions {
  intensity?: number;
  wind?: number;
  mouseRepelRadius?: number;
  zIndex?: number;
}

interface SnowParticle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vxBase: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  blur: number;
  vxPush: number;
  vyPush: number;
}

/**
 * Optimized 60fps Multi-Layer Physics Snowfall Engine (based on kit snow-engine.js):
 * - 3 depth planes (far micro-flakes 52%, crisp mid flakes 36%, foreground bokeh 12%)
 * - Mass-proportional terminal fall speed + sinusoidal wind + 110px cursor deflection
 * - Pre-baked bokeh offscreen sprite (zero per-frame gradient allocations)
 * - Auto-pauses when tab is hidden, honors prefers-reduced-motion & low-tier mobile devices
 */
export function initWinterSnow(options: WinterSnowOptions = {}) {
  if (typeof window === "undefined") return { destroy() {} };

  const profile = getDeviceMotionProfile();
  if (profile.reducedMotion) return { destroy() {} };

  const config = {
    intensity: options.intensity ?? (profile.tier === "low" ? 0.55 : 1.0),
    wind: options.wind ?? 0.32,
    mouseRepelRadius: profile.tier === "low" ? 0 : options.mouseRepelRadius ?? 110,
    zIndex: options.zIndex ?? 50,
  };

  const canvas = document.createElement("canvas");
  canvas.id = "winter-snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: String(config.zIndex),
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return { destroy() {} };
  }

  // Pre-bake soft radial bokeh sprite once so foreground flakes draw with fast blit
  const bokehSprite = document.createElement("canvas");
  bokehSprite.width = 48;
  bokehSprite.height = 48;
  const bCtx = bokehSprite.getContext("2d");
  if (bCtx) {
    const grad = bCtx.createRadialGradient(24, 24, 0, 24, 24, 24);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.55, "rgba(218, 236, 255, 0.55)");
    grad.addColorStop(1, "rgba(200, 224, 255, 0)");
    bCtx.fillStyle = grad;
    bCtx.fillRect(0, 0, 48, 48);
  }

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, profile.tier === "low" ? 1.25 : 2);
  let particles: SnowParticle[] = [];
  let rafId: number | null = null;
  let time = 0;

  const mouse = { x: -9999, y: -9999, active: false };
  const onMove = (e: MouseEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  };
  const onLeave = () => {
    mouse.active = false;
  };
  if (config.mouseRepelRadius > 0) {
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });
  }

  const LAYERS = [
    { frac: 0.52, rMin: 0.9, rMax: 2.0, sMin: 0.35, sMax: 0.85, aMin: 0.25, aMax: 0.55, blur: 0 },
    { frac: 0.36, rMin: 2.1, rMax: 3.6, sMin: 0.95, sMax: 1.75, aMin: 0.55, aMax: 0.88, blur: 0 },
    { frac: 0.12, rMin: 4.8, rMax: 8.0, sMin: 1.85, sMax: 2.9, aMin: 0.16, aMax: 0.34, blur: 3 },
  ];

  function createParticle(layer: (typeof LAYERS)[number], randomY = true): SnowParticle {
    const r = layer.rMin + Math.random() * (layer.rMax - layer.rMin);
    const massRatio = (r - layer.rMin) / Math.max(0.01, layer.rMax - layer.rMin);
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -r * 2 - Math.random() * 40,
      r,
      vy: layer.sMin + massRatio * (layer.sMax - layer.sMin),
      vxBase: config.wind * (0.5 + massRatio * 0.7),
      swayAmp: (0.25 + Math.random() * 0.65) * (1.2 - massRatio * 0.35),
      swayFreq: 0.008 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      alpha: layer.aMin + Math.random() * (layer.aMax - layer.aMin),
      blur: layer.blur,
      vxPush: 0,
      vyPush: 0,
    };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 768;
    const baseCount = isMobile
      ? 58
      : Math.min(165, Math.floor((width * height) / 9800));
    const total = Math.max(28, Math.round(baseCount * config.intensity));

    particles = [];
    for (const layer of LAYERS) {
      const count = Math.round(total * layer.frac);
      for (let i = 0; i < count; i++) particles.push(createParticle(layer, true));
    }
  }

  function render() {
    if (document.hidden) {
      rafId = null;
      return;
    }

    time += 1;
    ctx!.clearRect(0, 0, width, height);
    const gust = Math.sin(time * 0.004) * 0.25;
    const rad = config.mouseRepelRadius;
    const radSq = rad * rad;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (rad > 0 && mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < radSq && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / rad) * 0.65;
          p.vxPush += (dx / dist) * force;
          p.vyPush += (dy / dist) * force * 0.4;
        }
      }

      p.vxPush *= 0.94;
      p.vyPush *= 0.94;
      p.x += p.vxBase + gust + Math.sin(time * p.swayFreq + p.phase) * p.swayAmp + p.vxPush;
      p.y += p.vy + p.vyPush;

      if (p.y > height + p.r * 2) {
        p.y = -p.r * 2;
        p.x = Math.random() * width;
      }
      if (p.x > width + p.r * 3) p.x = -p.r * 3;
      if (p.x < -p.r * 3) p.x = width + p.r * 3;

      if (p.blur > 0) {
        ctx!.save();
        ctx!.globalAlpha = p.alpha;
        ctx!.drawImage(bokehSprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        ctx!.restore();
      } else {
        ctx!.fillStyle = `rgba(238, 246, 255, ${p.alpha})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    rafId = requestAnimationFrame(render);
  }

  const onVisibility = () => {
    if (!document.hidden && rafId === null) {
      rafId = requestAnimationFrame(render);
    }
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  rafId = requestAnimationFrame(render);

  return {
    destroy() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (config.mouseRepelRadius > 0) {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseleave", onLeave);
      }
      canvas.remove();
    },
  };
}
