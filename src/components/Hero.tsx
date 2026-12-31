"use client";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Embers from "./Embers";
import HeroLife from "./HeroLife";
import HeroLogo from "./HeroLogo";

const ease = [0.22, 1, 0.36, 1] as const;
const HOLD_MS = 6500; // how long the logo and the words each stay up

export default function Hero({ c }: {
  c: { eyebrow: string; headline: string; sub: string; image: string; video?: string; cta: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const fade = useTransform(scrollYProgress, [0.1, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const lines = c.headline.split(/(?<=[.!?])\s+/).filter(Boolean);

  // The logo and the words take turns in the same spot.
  const [showLogo, setShowLogo] = useState(true);
  useEffect(() => {
    if (reduce) { setShowLogo(false); return; }
    const t = setTimeout(() => setShowLogo((v) => !v), HOLD_MS);
    return () => clearTimeout(t);
  }, [showLogo, reduce]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-forest-dark text-white">
      {/* Photograph — opening push-in, slow drift, scroll parallax */}
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-0">
        <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 3.4, ease }}>
          <motion.div className="absolute inset-0" animate={reduce ? undefined : { scale: [1, 1.05, 1] }} transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}>
            {c.video
              ? <video className="h-full w-full object-cover object-center max-sm:object-[82%_center]" src={c.video} poster={c.image} autoPlay muted loop playsInline aria-hidden />
              : <Image src={c.image} alt="Tent, lantern and yellow Mukkutti flowers overlooking misty hills and a natural rock arch at sunrise" fill priority quality={90} sizes="100vw" className="object-cover object-center max-sm:object-[82%_center]" />}
            {/* placed for this photo only, so a different hero image set in Admin gets none */}
            {!reduce && !c.video && c.image.endsWith("/hero-arch-camp.jpg") && <HeroLife />}
          </motion.div>
        </motion.div>
      </motion.div>

      {!reduce && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen" aria-hidden>
          <motion.div className="absolute -left-1/4 bottom-[12%] h-[24%] w-[150%] rounded-[50%] bg-white/10 blur-[90px]" animate={{ x: ["0%", "14%", "0%"] }} transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-transparent to-ink/20" />
      {/* soft shade behind the words only, so the sunset and camp stay bright */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_80%_76%,rgba(20,24,22,.6),transparent)] max-sm:bg-ink/35" />
      <Embers />

      <motion.div style={reduce ? undefined : { opacity: fade, y: lift }} className="container-x relative flex flex-1 flex-col items-center justify-center pb-24 pt-24 text-center lg:items-end lg:justify-end lg:pb-28 lg:text-right">
        {/* read by screen readers and search engines whichever layer is showing */}
        <h1 className="sr-only">{c.headline} {c.sub}</h1>
        <div className="grid w-full max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div key={showLogo ? "logo" : "words"} className="flex flex-col items-center justify-center [grid-area:1/1] lg:items-end lg:justify-end" aria-hidden
              exit={{ opacity: 0, y: -28, filter: "blur(8px)" }} transition={{ duration: 0.7, ease }}>
              {showLogo ? <HeroLogo className="w-72 sm:w-96 lg:w-[min(36vw,500px)]" /> : (
                <>
        <p className="h-display max-w-3xl text-[2.5rem] drop-shadow-[0_3px_18px_rgba(0,0,0,.55)] sm:text-5xl lg:text-[3.6rem]">
          {lines.map((l, i) => (
            <span key={i} className="block overflow-hidden pb-[0.12em]" aria-hidden>
              <motion.span className={`block ${i === lines.length - 1 && lines.length > 1 ? "font-accent !font-normal italic text-sand" : ""}`} initial={{ y: "110%", rotate: 3 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1.2, ease, delay: 0.45 + i * 0.18 }}>{l}</motion.span>
            </span>
          ))}
        </p>
        {/* hand-drawn trail that sketches itself under the headline */}
        <svg viewBox="0 0 320 24" className="mt-1 h-5 w-56 text-ember-light sm:w-80" fill="none" aria-hidden>
          <motion.path d="M4 17C52 5 96 22 150 13s96-9 166-2" stroke="currentColor" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.35, duration: 1.3, ease }} />
        </svg>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1, ease }}>
          <p className="mx-auto mt-3 max-w-xl lg:mr-0 text-base text-white drop-shadow-[0_1px_8px_rgba(0,0,0,.8)] sm:text-lg">{c.sub}</p>
        </motion.div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          {/* invisible copy of the words: holds the space so nothing jumps when they swap */}
          <div className="invisible [grid-area:1/1]" aria-hidden>
            <p className="h-display text-[2.5rem] sm:text-5xl lg:text-[3.6rem]">{lines.map((l, i) => <span key={i} className="block pb-[0.12em]">{l}</span>)}</p>
            <div className="mt-1 h-5" />
            <p className="mx-auto mt-3 max-w-xl text-base sm:text-lg lg:mr-0">{c.sub}</p>
          </div>
        </div>
      </motion.div>

      {/* Layered ridgelines that carry the night scene into the white page */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-px" aria-hidden>
        <motion.svg viewBox="0 0 1440 190" preserveAspectRatio="none" className="block h-12 w-full sm:h-16" initial={{ y: 60 }} animate={{ y: 0 }} transition={{ duration: 1.6, ease }}>
          <path d="M0 120 150 62l120 44 170-86 150 92 130-48 180 66 160-100 170 88 210-58v130H0Z" fill="#fff" opacity=".22" />
          <path d="M0 150 180 96l160 52 190-70 170 76 200-56 150 48 190-62 200 58v48H0Z" fill="#fff" opacity=".5" />
          <path d="M0 178c140-26 250-6 380-18s210-42 350-26 230 34 370 16 220-30 340-6v46H0Z" fill="#fff" />
        </motion.svg>
      </div>
    </section>
  );
}
