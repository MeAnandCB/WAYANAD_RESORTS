"use client";
import { motion, useScroll, useTransform, useReducedMotion, useSpring, useInView, useMotionValue, animate, type Variants } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, y = 28, className }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.9, ease, delay }}>
      {children}
    </motion.div>
  );
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.11 } } };
const item: Variants = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } } };
export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>{children}</motion.div>;
}
export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={item}>{children}</motion.div>;
}

/** Word-by-word headline reveal. */
export function SplitWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden>
          <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: delay + i * 0.07 }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Image that unveils on scroll, drifts with subtle parallax, and zooms gently on hover. */
export function ParallaxImage({ src, alt, className, sizes = "(min-width:1024px) 50vw, 100vw", priority, strength = 8 }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <motion.div ref={ref} className={cn("group relative overflow-hidden bg-mist", className)}
      initial={{ clipPath: "inset(12% 8% 12% 8% round 40px)", opacity: 0.4 }} whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.2, ease }}>
      <motion.div style={reduce ? undefined : { y, scale: 1.18 }} className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={88} className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

function useIsDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => { const m = window.matchMedia("(min-width: 900px)"); const f = () => setD(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  return d;
}

function Pinned({ children, className }: { children: React.ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 120));
    measure(); const ro = new ResizeObserver(measure); track.current && ro.observe(track.current); window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  return (
    <div ref={outer} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className={cn("flex gap-10 pl-14 pr-[10vw]", className)}>{children}</motion.div>
        <div className="pointer-events-none absolute bottom-10 left-14 right-14 h-px bg-ink/10"><motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-forest" /></div>
      </div>
    </div>
  );
}

/** Scroll-pinned horizontal gallery on desktop; native swipe/scroll-snap on touch and small screens. */
export function HScroll({ children, className }: { children: React.ReactNode; className?: string }) {
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  if (desktop && !reduce) return <Pinned className={className}>{children}</Pinned>;
  return <div className={cn("no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8", className)}>{children}</div>;
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink/10 py-5" aria-hidden>
      <motion.div className="flex w-max gap-12 whitespace-nowrap font-display text-3xl font-light italic text-charcoal/70" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, ease: "linear", repeat: Infinity }}>
        {row.map((t, i) => <span key={i} className="flex items-center gap-12">{t}<span className="h-1.5 w-1.5 rounded-full bg-forest" /></span>)}
      </motion.div>
    </div>
  );
}

/** Thin forest-green reading progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-forest-light" aria-hidden />;
}

/** Number that counts up the first time it enters the viewport. */
export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const v = useMotionValue(0);
  const [n, setN] = useState(0);
  useEffect(() => { if (!inView) return; const c = animate(v, to, { duration: 2.2, ease, onUpdate: (x) => setN(Math.round(x)) }); return () => c.stop(); }, [inView, to, v]);
  return <span ref={ref} className={className}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

/** Element that gently leans toward the cursor — used on primary buttons. */
export function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 18 });
  const y = useSpring(0, { stiffness: 220, damping: 18 });
  return (
    <motion.div ref={ref} style={{ x, y }} className={cn("inline-block", className)}
      onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.22); y.set((e.clientY - r.top - r.height / 2) * 0.3); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

/** Big headline whose words slide up from a mask, one line at a time, on scroll. */
export function LineReveal({ lines, className }: { lines: React.ReactNode[]; className?: string }) {
  return (
    <div className={className}>
      {lines.map((l, i) => (
        <div key={i} className="overflow-hidden pb-[0.16em] -mb-[0.06em]">
          <motion.div initial={{ y: "105%", rotate: 2 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.1, ease, delay: i * 0.12 }}>{l}</motion.div>
        </div>
      ))}
    </div>
  );
}

/** Text that drifts sideways as you scroll past — large editorial backdrop type. */
export function DriftText({ children, dir = 1, className }: { children: React.ReactNode; dir?: 1 | -1; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [`${8 * dir}%`, `${-8 * dir}%`]);
  return <div ref={ref} className="overflow-hidden" aria-hidden><motion.div style={{ x }} className={cn("whitespace-nowrap", className)}>{children}</motion.div></div>;
}
