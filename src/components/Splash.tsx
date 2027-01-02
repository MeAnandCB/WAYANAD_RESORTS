"use client";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const KEY = "ww-splash"; // once per browser session; open /?splash=1 to replay
const ease = [0.22, 1, 0.36, 1] as const;
const art = (f: string) => `/images/splash/${f}.jpg`;
let played = false; // survives client-side navigation

// Growth stages from the asset sheet, all rooted at the same spot in the soil (scene coordinates).
const stages = [
  { f: "grow-1", w: 120, h: 76, at: 0.45, out: 1.0 },
  { f: "grow-2", w: 130, h: 116, at: 0.9, out: 1.45 },
  { f: "grow-3", w: 135, h: 180, at: 1.35, out: 1.95 },
  { f: "grow-4", w: 250, h: 286, at: 1.85, out: 2.9 },
];

/** Home page only, and not on phones, where it delayed the first view. Mounted in the site layout so it sits above the header and outside the page transition. */
export default function Splash() {
  return usePathname() === "/" ? <Intro /> : null;
}

function Intro() {
  const [show, setShow] = useState(!played);
  const [ready, setReady] = useState(false);
  const skip = useRef<HTMLButtonElement>(null);

  const leave = useCallback(() => {
    played = true;
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setShow(false);
    window.dispatchEvent(new Event("splash:done")); // lets the hero play its entrance now
  }, []);

  // Decide whether to play, and wait for the artwork so no frame draws blank.
  useEffect(() => {
    if (!show) return;
    const replay = new URLSearchParams(location.search).has("splash");
    let seen = false;
    try { seen = !!sessionStorage.getItem(KEY); } catch {}
    if (!replay && (seen || matchMedia("(prefers-reduced-motion: reduce), (max-width: 639px)").matches)) { played = true; setShow(false); return; }
    document.documentElement.classList.remove("splash-seen");
    let live = true;
    const go = () => live && setReady(true);
    Promise.all(["scene", "mountains", ...stages.map((s) => s.f)].map((f) => { const i = new window.Image(); i.src = art(f); return i.decode().catch(() => {}); })).then(go);
    const fallback = setTimeout(go, 2500);
    return () => { live = false; clearTimeout(fallback); };
  }, [show]);

  useEffect(() => {
    if (!show) return;
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && leave();
    window.addEventListener("keydown", key);
    skip.current?.focus({ preventScroll: true }); // the autoFocus attribute scrolls the page behind
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [show, leave]);

  useEffect(() => { if (!show || !ready) return; const t = setTimeout(leave, 5600); return () => clearTimeout(t); }, [show, ready, leave]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div id="splash" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Welcome" onClick={leave}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-white max-sm:hidden"
          initial={{ clipPath: "circle(150% at 50% 50%)" }} exit={{ clipPath: "circle(0% at 50% 50%)" }} transition={{ duration: 0.9, ease }}>
          {ready && <Scene />}
          <button ref={skip} onClick={leave} className="btn btn-line absolute bottom-6 right-6 !px-5 !py-2">Skip intro</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Scene() {
  return (
    <>
      <div className="relative w-[min(100vw,960px,calc((100svh-230px)*1.847))] max-sm:w-[106vw] max-sm:shrink-0">
        <svg viewBox="0 0 903 489" className="splash-feather block w-full" aria-hidden>
          <defs>
            <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16" /></filter>
            <radialGradient id="glow"><stop offset="0" stopColor="#FF9D3D" stopOpacity=".75" /><stop offset="1" stopColor="#FF9D3D" stopOpacity="0" /></radialGradient>
            <radialGradient id="fog"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
            {/* what of the finished drawing is visible, and when */}
            <mask id="reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="903" height="489">
              <g filter="url(#soft)" fill="#fff">
                <motion.path d="M70 500V365L120 270 175 185 280 115 390 135 440 250 450 355 520 500Z" style={{ originX: 0.45, originY: 1 }}
                  initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2.5, duration: 0.9, ease }} />
                <motion.ellipse cx="690" cy="300" initial={{ rx: 0, ry: 0 }} animate={{ rx: 250, ry: 185 }} transition={{ delay: 2.95, duration: 1, ease }} />
                <motion.path d="M-30-30H540V50L260 120 120 260 70 520H-30Z" initial={{ x: -300, y: -200 }} animate={{ x: 0, y: 0 }} transition={{ delay: 3.3, duration: 0.9, ease }} />
              </g>
              <motion.rect width="903" height="489" fill="#fff" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.7, duration: 0.9 }} />
            </mask>
          </defs>

          {/* 1 · mountains fade in and drift in parallax */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 4.6, times: [0, 0.2, 0.8, 1] }}>
            <motion.image href={art("mountains")} x="-60" y="70" width="1040" height="201" opacity=".45" initial={{ x: -30 }} animate={{ x: 20 }} transition={{ duration: 4.6, ease: "linear" }} />
            <motion.image href={art("mountains")} x="-40" y="190" width="990" height="191" style={{ mixBlendMode: "multiply" }} initial={{ x: 25 }} animate={{ x: -30 }} transition={{ duration: 4.6, ease: "linear" }} />
          </motion.g>

          {/* 2–4 · sprout, buds, bloom */}
          {stages.map((s) => (
            <motion.image key={s.f} href={art(s.f)} x={270 - s.w / 2} y={412 - s.h} width={s.w} height={s.h} style={{ originX: 0.5, originY: 1, mixBlendMode: "multiply" }}
              initial={{ opacity: 0, scale: 0.55 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.55, 1, 1.05, 1.08] }}
              transition={{ delay: s.at, duration: s.out - s.at + 0.25, times: [0, 0.35, 0.75, 1], ease: "easeOut" }} />
          ))}

          {/* 5–6 · the finished drawing: flower, then camp, then the tree */}
          <image href={art("scene")} width="903" height="489" mask="url(#reveal)" />

          {/* living loop: mist, firelight, lantern glow, falling leaves */}
          {[[120, 190, 260, 34, 70], [620, 150, 300, 30, -80], [430, 270, 220, 24, 60]].map(([cx, cy, rx, ry, dx], i) => (
            <motion.ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#fog)" opacity=".55" animate={{ x: [0, dx, 0] }} transition={{ duration: 9 + i * 2, repeat: Infinity, ease: "easeInOut" }} />
          ))}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 0.6 }} style={{ mixBlendMode: "multiply" }}>
            <motion.circle cx="549" cy="340" r="68" fill="url(#glow)" animate={{ opacity: [0.55, 1, 0.65, 0.9, 0.55], scale: [1, 1.12, 0.96, 1.07, 1] }} transition={{ duration: 1.1, repeat: Infinity }} />
            <motion.circle cx="785" cy="213" r="40" fill="url(#glow)" animate={{ opacity: [0.55, 0.95, 0.55] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />
          </motion.g>
          {[[230, 90, 3.6], [120, 120, 4.3], [400, 50, 5]].map(([x, y, delay], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <motion.path d="M0 0c8-9 19-8 24-2-7 8-17 9-24 2Zm2 0h17" fill="#b9bcb9" stroke="#55595a" strokeWidth="1"
                initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 45, 20, 70], y: [0, 90, 180, 280], rotate: [0, 110, 60, 200] }} transition={{ delay, duration: 4.5, repeat: Infinity, ease: "linear" }} />
            </g>
          ))}
        </svg>
      </div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.9, duration: 0.8, ease }} className="mt-2 flex flex-col items-center px-6 text-center text-ink">
        <Logo className="h-16 sm:h-20" />
        <p className="mt-2 font-accent text-lg italic text-forest sm:text-2xl">Find your people. Explore new places.</p>
      </motion.div>
    </>
  );
}
