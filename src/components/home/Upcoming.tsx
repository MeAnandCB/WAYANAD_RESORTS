"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import EventCard from "../EventCard";
import { Arrow } from "../icons";
import { cn } from "@/lib/utils";

type Ev = React.ComponentProps<typeof EventCard>["event"] & { category: { slug: string } };

export default function Upcoming({ events, saved }: { events: Ev[]; saved: string[] }) {
  const [cat, setCat] = useState("");
  const tabs = [...new Map(events.map((e) => [e.category.slug, e.category.name]))];
  const shown = events.filter((e) => !cat || e.category.slug === cat).slice(0, 6);

  if (!events.length) return <p className="rounded-[28px] border border-dashed border-ink/20 p-12 text-center text-charcoal/70">New dates are being planned. Subscribe below to hear first.</p>;
  // A single program needs no filters or "see all": just its poster, centred.
  if (events.length === 1) return <div className="mx-auto max-w-md"><EventCard event={events[0]} /></div>;
  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {[["", "Everything"], ...tabs].map(([slug, name]) => (
          <button key={slug} onClick={() => setCat(slug)} aria-pressed={cat === slug} className={cn("relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors", cat === slug ? "text-white" : "bg-mist text-charcoal hover:bg-sand")}>
            {cat === slug && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{name}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((e, i) => (
            <motion.div key={e.id} layout initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}>
              <EventCard event={e} index={i} saved={saved.includes(e.id)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <div className="mt-12 text-center"><Link href={cat ? `/events?category=${cat}` : "/events"} className="btn btn-dark">See all dates <Arrow width={18} height={18} /></Link></div>
    </>
  );
}
