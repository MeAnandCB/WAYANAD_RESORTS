"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "./icons";

type T = { id: string; body: string; rating: number; user: { name: string }; event: { title: string } };
export default function Testimonials({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { if (items.length < 2) return; const t = setInterval(() => setI((x) => (x + 1) % items.length), 7000); return () => clearInterval(t); }, [items.length]);
  if (!items.length) return null;
  const t = items[i];
  return (
    <div className="relative mx-auto max-w-4xl text-center">
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 font-display text-[9rem] leading-none text-forest/10" aria-hidden>“</span>
      <div className="relative min-h-[260px]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure key={t.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6 }}>
            <div className="mb-6 flex justify-center gap-1 text-forest">{Array.from({ length: 5 }, (_, k) => <Star key={k} filled={k < t.rating} width={16} height={16} />)}</div>
            <blockquote className="h-display text-2xl sm:text-4xl">{t.body}</blockquote>
            <figcaption className="mt-8 text-sm text-charcoal/70"><span className="font-medium text-ink">{t.user.name}</span> · {t.event.title}</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-2">{items.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-forest" : "w-2 bg-ink/20"}`} />)}</div>
    </div>
  );
}
