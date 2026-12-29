import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import Starfield from "../ui/Starfield";
import { useMediaQuery, useReducedMotion } from "../../lib/hooks";
import { cosmos, motionOverride, MOTION_EVENT } from "../../lib/cosmos";

const Cosmos = lazy(() => import("./Cosmos"));

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
};

// Fixed background for the whole page. Starts with a cheap 2D starfield, then swaps in the
// WebGL galaxy once the browser is idle (so it never blocks the first paint).
const Universe = () => {
  const reduce = useReducedMotion();
  const large = useMediaQuery("(min-width: 768px)");
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);
  const [override, setOverride] = useState(() => (typeof window !== "undefined" ? motionOverride() : false));
  const animate = !reduce || override;
  const veil = useRef(null);

  // Play button / name button can turn the animation on even with reduced motion set.
  useEffect(() => {
    const on = () => setOverride(true);
    window.addEventListener(MOTION_EVENT, on);
    return () => window.removeEventListener(MOTION_EVENT, on);
  }, []);

  // One line in the console saying which mode the background is in (handy for troubleshooting).
  useEffect(() => {
    const id = setTimeout(() => {
      const why = {
        running: "animating",
        still: "showing a still nebula because the device asks for reduced motion (press Play in the hero to override)",
        "no-webgl": "WebGL is unavailable (hardware acceleration may be off), showing plain stars",
        loading: "still loading",
      };
      console.info(`[SAMIR.DEV] Universe background: ${why[cosmos.status] || cosmos.status}`);
    }, 5000);
    return () => clearTimeout(id);
  }, []);

  // Keep the universe quiet behind content: only the top of the home page shows it brightly.
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  useEffect(() => {
    cosmos.routePaused = !isHome; // only the home page has a moving background
  }, [isHome]);
  useEffect(() => {
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const t = isHome ? Math.min(window.scrollY / (window.innerHeight * 0.8), 1) : 1;
        if (veil.current) veil.current.style.opacity = String(0.22 + t * 0.53);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    const saveData = navigator.connection && navigator.connection.saveData;
    if (saveData || !hasWebGL()) {
      cosmos.status = "no-webgl";
      return;
    }
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 600));
    const id = idle(() => setReady(true));
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setShown(true), 250);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <div aria-hidden='true' className='pointer-events-none fixed inset-0 -z-10 bg-space'>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${shown ? "opacity-0" : "opacity-100"}`}>
        <Starfield />
      </div>
      {ready && (
        <div className={`absolute inset-0 transition-opacity duration-[1600ms] ${shown ? "opacity-100" : "opacity-0"}`}>
          <Suspense fallback={null}>
            <Cosmos key={animate ? "live" : "still"} dense={large} animate={animate} />
          </Suspense>
        </div>
      )}
      {/* legibility veils */}
      <div ref={veil} className='absolute inset-0 bg-space transition-opacity duration-700' style={{ opacity: 0.22 }} />
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(4,5,13,0.75)_100%)]' />
      <div className='absolute inset-0 bg-gradient-to-b from-space/10 via-transparent to-space/40' />
    </div>
  );
};

export default Universe;
