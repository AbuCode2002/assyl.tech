"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { setJumping } from "@/lib/jump";

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

/** Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ lerp: 0.09, wheelMultiplier: 1, touchMultiplier: 1.4 });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- exposes the external Lenis instance to consumers
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Scroll to a hash target through Lenis when available. */
export function useScrollTo() {
  const lenis = useLenis();
  return (target: string | number) => {
    if (lenis) {
      // Flag the jump so heavy work can stand down while the page sweeps past it. The timer is a
      // fallback: onComplete does not fire when the visitor grabs the scroll mid-flight.
      setJumping(true);
      const clear = window.setTimeout(() => setJumping(false), 1900);
      lenis.scrollTo(target, {
        duration: 1.6,
        offset: 0,
        onComplete: () => {
          window.clearTimeout(clear);
          setJumping(false);
        },
      });
    } else if (typeof target === "string") document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };
}
