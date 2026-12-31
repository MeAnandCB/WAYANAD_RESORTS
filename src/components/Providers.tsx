"use client";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const smooth = useRef<Lenis | null>(null);

  useEffect(() => {
    // Stop the browser bringing back the old position on reload, Back and Forward.
    history.scrollRestoration = "manual";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    smooth.current = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); smooth.current = null; };
  }, []);

  // Every page opens at the top, unless the link points at a section (#...).
  useEffect(() => {
    if (location.hash) return;
    smooth.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [path]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
