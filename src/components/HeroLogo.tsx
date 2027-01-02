"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

const LOGO = "/images/logo.png"; // 800×453: everything below is in its pixel coordinates
const ease = [0.22, 1, 0.36, 1] as const;

// Where the hiker sits, so it can be animated apart from the lettering.
const HIKER = { x: 136, y: 0, width: 96, height: 106 };

// Brush strokes traced over the lettering, in writing order: [path, brush width, starts at (s), lasts (s)].
const strokes: [string, number, number, number][] = [
  ["M6 284C16 345 66 398 138 416C170 422 200 422 228 413", 30, 0.2, 0.5],
  ["M68 245C60 170 112 128 180 128C238 130 256 170 236 212C208 268 130 285 62 325", 92, 0.35, 0.5],
  ["M62 325C130 292 200 280 262 288C312 298 312 368 262 370C220 370 214 320 246 296", 84, 0.75, 0.4],
  ["M238 300C272 262 298 220 296 150", 70, 1.05, 0.2],
  ["M336 290C320 230 320 170 372 152C425 138 440 200 418 250C400 292 352 300 345 262C350 220 420 176 470 196C520 220 530 290 478 292C435 290 430 240 452 220", 76, 1.1, 0.6],
  ["M440 118C505 108 566 140 574 215C582 262 560 290 530 310C492 340 505 388 545 380C592 368 588 312 540 318", 80, 1.5, 0.5],
  ["M470 84C510 86 550 110 577 145", 26, 1.95, 0.25],
  ["M640 430C712 420 745 372 730 325C712 290 652 292 645 338C645 355 655 366 665 372", 80, 1.7, 0.45],
  ["M615 262C596 190 620 142 668 140C722 142 736 215 694 266", 72, 1.9, 0.35],
  ["M660 128C665 62 742 42 768 105C790 165 770 235 750 298", 92, 2.05, 0.45],
];

// Mukkutti blooms: [x, y, size, starts at (s)].
const blooms: [number, number, number, number][] = [[240, 410, 1, 2.6], [590, 160, 0.75, 2.8], [622, 434, 0.6, 2.95]];

/** The wordmark is handwritten stroke by stroke, the hiker climbs onto it, mukkutti flowers open, light sweeps across, then the mark floats gently. */
export default function HeroLogo({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const [ink, write, figure, gleam] = ["ink", "write", "figure", "gleam"].map((n) => `${n}-${id}`);

  return (
    <div className={className}>
      <motion.div className="drop-shadow-[0_6px_22px_rgba(0,0,0,.55)]" animate={reduce ? undefined : { y: [0, -9, 0] }} transition={{ duration: 6, delay: 3.8, repeat: Infinity, ease: "easeInOut" }}>
        <svg viewBox="0 0 800 453" className="block w-full overflow-visible text-white" role="img" aria-label="മുക്കുറ്റി">
          <defs>
            {/* the logo file's shape, used to paint it in any colour */}
            <mask id={ink} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="453" style={{ maskType: "alpha" }}>
              <image href={LOGO} width="800" height="453" />
            </mask>
            <clipPath id={figure}><rect {...HIKER} /></clipPath>
            {/* which part of the lettering has been written so far */}
            <mask id={write} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="453">
              {strokes.map(([d, width, delay, duration]) => (
                <motion.path key={d} d={d} fill="none" stroke="#fff" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ pathLength: { delay, duration, ease: "easeInOut" }, opacity: { delay, duration: 0.01 } }} />
              ))}
              {/* fills any slivers the brush missed */}
              <motion.rect width="800" height="453" fill="#fff" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.4 }} />
              <rect {...HIKER} fill="#000" />
            </mask>
            <linearGradient id={gleam}>
              <stop offset="0" stopColor="#FFC94D" stopOpacity="0" />
              <stop offset=".5" stopColor="#FFC94D" />
              <stop offset="1" stopColor="#FFC94D" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g mask={`url(#${write})`}>
            <g mask={`url(#${ink})`}>
              <rect width="800" height="453" fill="currentColor" />
              {!reduce && (
                <motion.g initial={{ x: -320 }} animate={{ x: 960 }} transition={{ delay: 3.2, duration: 1.3, ease: "easeInOut" }}>
                  <rect y="-100" width="170" height="653" fill={`url(#${gleam})`} transform="skewX(-18)" />
                </motion.g>
              )}
            </g>
          </g>

          {/* the hiker steps up the first letter and stops at the top */}
          <motion.g initial={reduce ? false : { x: -60, y: 30, opacity: 0 }}
            animate={reduce ? undefined : { x: [-60, -48, -36, -24, -12, 0], y: [30, 10, 13, 0, -3, 0], opacity: [0, 1, 1, 1, 1, 1] }}
            transition={{ delay: 1.8, duration: 1.5, ease: "easeInOut" }}>
            <g clipPath={`url(#${figure})`}><rect {...HIKER} fill="currentColor" mask={`url(#${ink})`} /></g>
          </motion.g>

          {blooms.map(([x, y, size, delay]) => (
            <g key={delay} transform={`translate(${x} ${y}) scale(${size})`} aria-hidden>
              <motion.g initial={reduce ? false : { scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay, type: "spring", stiffness: 180, damping: 11 }}>
                {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-11" rx="7" ry="11" fill="#FFCC33" transform={`rotate(${a})`} />)}
                <circle r="5" fill="#E8871E" />
              </motion.g>
            </g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
