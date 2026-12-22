"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Close, Play } from "./icons";
import { cn } from "@/lib/utils";

export type MediaItem = { id: string; type: "IMAGE" | "VIDEO"; url: string; thumbnailUrl?: string | null; caption?: string | null; by?: string | null };
const shapes = ["rounded-[999px_999px_28px_28px] aspect-[3/4]", "rounded-[28px] aspect-square", "rounded-[0_120px_0_120px] aspect-[4/5]", "rounded-[28px] aspect-[4/3]", "rounded-[120px_28px_120px_28px] aspect-[4/5]", "rounded-[999px] aspect-[3/2]"];

/** Organic masonry with an accessible lightbox (Esc to close, ←/→ to move). */
export default function MediaGrid({ items, organic = true, cols = "columns-2 lg:columns-3" }: { items: MediaItem[]; organic?: boolean; cols?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open, move]);
  const cur = open === null ? null : items[open];
  if (!items.length) return <p className="py-16 text-center text-charcoal/60">Nothing here yet — check back soon.</p>;
  return (
    <>
      <div className={cn("gap-4 sm:gap-6", cols)}>
        {items.map((m, i) => (
          <motion.button key={m.id} onClick={() => setOpen(i)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={cn("group relative mb-4 block w-full overflow-hidden bg-mist sm:mb-6", organic ? shapes[i % shapes.length] : "aspect-[4/3] rounded-3xl")} aria-label={m.caption ?? `Open ${m.type.toLowerCase()}`}>
            <Image src={m.thumbnailUrl || m.url} alt={m.caption ?? ""} fill sizes="(min-width:1024px) 30vw, 48vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
            {m.type === "VIDEO" && <span className="absolute inset-0 grid place-items-center bg-ink/20"><span className="grid h-14 w-14 place-items-center rounded-full bg-paper text-ink transition group-hover:scale-110"><Play width={20} height={20} /></span></span>}
            {m.caption && <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/70 to-transparent p-4 text-left text-xs text-paper transition-transform duration-500 group-hover:translate-y-0">{m.caption}</span>}
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {cur && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label="Media viewer" onClick={() => setOpen(null)}>
            <button className="absolute right-5 top-5 text-paper" aria-label="Close" onClick={() => setOpen(null)}><Close width={30} height={30} /></button>
            <button className="absolute left-3 top-1/2 -translate-y-1/2 p-3 text-3xl text-paper/80 hover:text-paper" aria-label="Previous" onClick={(e) => { e.stopPropagation(); move(-1); }}>‹</button>
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-3 text-3xl text-paper/80 hover:text-paper" aria-label="Next" onClick={(e) => { e.stopPropagation(); move(1); }}>›</button>
            <motion.figure key={cur.id} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-h-[88vh] max-w-[92vw]" onClick={(e) => e.stopPropagation()}>
              {cur.type === "VIDEO" ? <video src={cur.url} controls autoPlay playsInline className="max-h-[78vh] max-w-full rounded-2xl" />
                : /* eslint-disable-next-line @next/next/no-img-element */ <img src={cur.url} alt={cur.caption ?? ""} className="max-h-[78vh] max-w-full rounded-2xl object-contain" />}
              {(cur.caption || cur.by) && <figcaption className="mt-4 text-center text-sm text-paper/80">{cur.caption}{cur.by && <span className="text-paper/50"> · by {cur.by}</span>}</figcaption>}
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
