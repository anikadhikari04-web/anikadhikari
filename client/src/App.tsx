import { useEffect, useRef } from "react";
import { Switch, Route, useLocation } from "wouter";
import gsap from "gsap";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/context/ThemeContext";
import { PullChainSwitch } from "@/components/PullChainSwitch";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { WinterSnowfallOverlay } from "@/components/WinterDecor";
import { initLenisWithGSAP, scrollToPosition } from "@/lib/smoothScroll";
import { getDeviceMotionProfile } from "@/lib/devicePerf";

import Home from "@/pages/Home";
import DisciplinePage from "@/pages/DisciplinePage";
import Contact from "@/pages/Contact";
import Support from "@/pages/Support";
import About from "@/pages/About";
import Portfolio from "@/pages/Portfolio";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const hasHash = Boolean(window.location.hash);
    const hasSessionScroll = Boolean(
      typeof window !== "undefined" && sessionStorage.getItem("scrollToSection")
    );
    if (hasHash || hasSessionScroll) return;
    scrollToPosition(0, { immediate: true });
  }, [location]);
  return null;
}

function Router() {
  const [location] = useLocation();
  const stageRef = useRef<HTMLDivElement>(null);
  const firstMountRef = useRef(true);

  // Snappy timing transition when navigating between pages
  useEffect(() => {
    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }
    const profile = getDeviceMotionProfile();
    if (profile.reducedMotion || !stageRef.current) return;

    const anim = gsap.fromTo(
      stageRef.current,
      {
        y: profile.tier === "low" ? 8 : 14,
        opacity: 0,
        scale: profile.tier === "low" ? 1 : 0.992,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: profile.tier === "low" ? 0.18 : 0.24,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );

    return () => {
      anim.kill();
    };
  }, [location]);

  return (
    <div ref={stageRef} className="w-full">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/web-development">
          {() => <DisciplinePage doorId="web" />}
        </Route>
        <Route path="/video-editing">
          {() => <DisciplinePage doorId="editing" />}
        </Route>
        <Route path="/editing">
          {() => <DisciplinePage doorId="editing" />}
        </Route>
        <Route path="/thumbnail-design">
          {() => <DisciplinePage doorId="thumbnail" />}
        </Route>
        <Route path="/colabs">
          {() => <DisciplinePage doorId="colabs" />}
        </Route>
        <Route path="/about" component={About} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/contact" component={Contact} />
        <Route path="/support" component={Support} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    return initLenisWithGSAP();
  }, []);

  return (
    <ThemeProvider>
      <TooltipProvider>
        <ScrollToTop />

        <div className="flex flex-col min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] font-sans relative">
          <Navbar />
          <PullChainSwitch />
          <WinterSnowfallOverlay />

          <main className="flex-grow relative z-10 overflow-x-clip">
            <Router />
          </main>

          <Footer />
          <FloatingContact />
        </div>

        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}
