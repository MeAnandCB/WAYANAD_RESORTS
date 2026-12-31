"use client";
import { motion } from "framer-motion";

/**
 * Small movements drawn over the hero photograph. Coordinates are pixels of hero-arch-camp.jpg (1697×927);
 * "slice" crops the drawing the same way object-cover crops the photo, so each effect stays on its spot.
 */
export default function HeroLife() {
  const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });
  return (
    <svg viewBox="0 0 1697 927" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="hl-glow"><stop offset="0" stopColor="#FFC55C" stopOpacity=".85" /><stop offset="1" stopColor="#FF9D3D" stopOpacity="0" /></radialGradient>
        <radialGradient id="hl-mist"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>

      {/* mist rolling through the valley */}
      {[[760, 650, 330, 55, 140], [1280, 520, 300, 48, -130], [1120, 770, 380, 62, 110], [620, 420, 260, 30, 90]].map(([cx, cy, rx, ry, dx], i) => (
        <motion.ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#hl-mist)" animate={{ x: [0, dx, 0], opacity: [0.35, 0.8, 0.35] }} transition={loop(14 + i * 3)} />
      ))}

      {/* sunrise and lantern light; hidden on phones, where the crop differs */}
      <g className="max-sm:hidden" style={{ mixBlendMode: "screen" }}>
        <motion.circle cx="1419" cy="446" r="120" fill="url(#hl-glow)" animate={{ opacity: [0.3, 0.75, 0.3], scale: [1, 1.18, 1] }} transition={loop(6)} />
        <motion.circle cx="340" cy="290" r="105" fill="url(#hl-glow)" animate={{ opacity: [0.45, 0.9, 0.55, 0.8, 0.45], scale: [1, 1.1, 0.95, 1.06, 1] }} transition={loop(1.8)} />
      </g>

      {/* birds crossing the sky */}
      {[[0, 205, 0], [-46, 232, 0.5], [-92, 196, 1.1]].map(([x, y, delay], i) => (
        <motion.g key={i} initial={{ x: 480, y: 0 }} animate={{ x: 1500, y: -70 }} transition={{ duration: 24, delay: 1.5 + delay, repeat: Infinity, repeatDelay: 3, ease: "linear" }}>
          <g transform={`translate(${x} ${y})`}>
            <motion.path fill="none" stroke="#1b2320" strokeWidth="3" strokeLinecap="round" opacity=".7" animate={{ d: ["M-13 -7Q-6 -2 0 0Q6 -2 13 -7", "M-13 4Q-6 -4 0 0Q6 -4 13 4", "M-13 -7Q-6 -2 0 0Q6 -2 13 -7"] }} transition={loop(0.8, delay / 3)} />
          </g>
        </motion.g>
      ))}
    </svg>
  );
}
