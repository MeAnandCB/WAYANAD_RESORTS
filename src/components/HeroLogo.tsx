"use client";
import { motion, useReducedMotion } from "framer-motion";
import Logo from "./Logo";

// Where the hiker sits in logo.png (800×453), so it can be animated apart from the lettering.
const lettering = "polygon(0 0, 17% 0, 17% 23.4%, 29% 23.4%, 29% 0, 100% 0, 100% 100%, 0 100%)";
const hiker = "inset(0 71% 76.6% 17%)";
const ease = [0.22, 1, 0.36, 1] as const;

/** The wordmark writes itself in, the hiker walks up onto it, then the whole mark floats gently. */
export default function HeroLogo({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      <motion.div className="drop-shadow-[0_6px_22px_rgba(0,0,0,.55)]" animate={reduce ? undefined : { y: [0, -9, 0] }} transition={{ duration: 6, delay: 3.6, repeat: Infinity, ease: "easeInOut" }}>
        <div className="relative aspect-[800/453] w-full text-white" role="img" aria-label="മുക്കുറ്റി">
          <motion.div className="absolute inset-0" initial={reduce ? false : { clipPath: "inset(-10% 100% -10% 0)" }} animate={{ clipPath: "inset(-10% 0% -10% 0)" }} transition={{ duration: 1.8, delay: 0.4, ease: "easeInOut" }}>
            <div className="h-full w-full" style={{ clipPath: lettering }} aria-hidden><Logo className="h-full w-full" /></div>
          </motion.div>
          <motion.div className="absolute inset-0" aria-hidden initial={reduce ? false : { x: "-16%", opacity: 0 }}
            animate={reduce ? undefined : { x: "0%", opacity: 1, y: ["0%", "-2.5%", "0%", "-2.5%", "0%", "-2.5%", "0%"] }}
            transition={{ x: { duration: 1.6, delay: 2, ease }, opacity: { duration: 0.4, delay: 2 }, y: { duration: 1.6, delay: 2, ease: "linear" } }}>
            <div className="h-full w-full" style={{ clipPath: hiker }}><Logo className="h-full w-full" /></div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
