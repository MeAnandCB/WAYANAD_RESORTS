"use client";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Arrow } from "../icons";
import { img } from "@/lib/utils";
import { cn } from "@/lib/utils";

// Line illustrations (48×48) — each one sketches itself when its activity is selected.
const activities = [
  { name: "Camping nights", line: "Tents up before dusk, a fire after dark.", text: "Camp at permitted sites by lakes and on ridges. We bring the tents, bedding, food and the fire; you bring warm layers and curiosity.",
    image: "/images/wayanad/camp-lakeside.jpg", href: "/events?category=camping", cta: "See camping trips", paths: ["M6 40 24 10l18 30Z", "M24 25 17 40", "M24 25l7 15", "M3 40h42"] },
  { name: "Treks & hikes", line: "Start in the dark, arrive above the clouds.", text: "Guided climbs for every pace, from gentle tea-estate walks to summit mornings on Chembra and Banasura.",
    image: "/images/wayanad/trek-chembra.jpg", href: "/events?category=trekking", cta: "See treks", paths: ["M3 40 17 16l8 13 6-9 14 20Z", "M17 16v-9l8 3-8 3", "M12 25l5 3 4-3"] },
  { name: "Hidden places", line: "Waterfalls, caves and viewpoints off the usual road.", text: "We walk to waterfalls, rock carvings and quiet valley viewpoints with local guides who grew up on these hills.",
    image: "/images/wayanad/falls-soochipara.jpg", href: "/events?category=waterfalls-caves", cta: "Explore waterfall trails", paths: ["M24 6a18 18 0 1 0 0 36 18 18 0 1 0 0-36Z", "m31 17-4 10-10 4 4-10Z", "M24 6v4", "M24 38v4"] },
  { name: "Games & teamwork", line: "Strangers at noon, a team by sunset.", text: "Outdoor games and group challenges that get everyone talking, moving and laughing together. No one sits on the edge unless they want to.",
    image: img("photo-1506869640319-fe1a24fd76dc", 1600), href: "/contact", cta: "Plan a group day", paths: ["M14 8a6 6 0 1 0 0 12 6 6 0 1 0 0-12Z", "M34 8a6 6 0 1 0 0 12 6 6 0 1 0 0-12Z", "M5 40c0-9 4-14 9-14s8 3 10 7c2-4 5-7 10-7s9 5 9 14"] },
  { name: "Community gatherings", line: "The fire circle is where it happens.", text: "Group camps and social evenings made for friendship and networking: shared cooking, music, stories and people you would not have met otherwise.",
    image: img("photo-1475483768296-6163e08872a1", 1600), href: "/community", cta: "Meet the community", paths: ["M24 6c2 8 10 11 10 20a10 10 0 0 1-20 0c0-5 3-7 4-11 2 3 3 4 4 4 2-4 0-8 2-13Z", "M10 42l28-6", "M38 42l-28-6"] },
  { name: "Special journeys", line: "One-off trips to somewhere new.", text: "Exploration experiences beyond our regular calendar, for your friends, team or community. Tell us where you want to go and we will plan it.",
    image: "/images/wayanad/misty-valley.jpg", href: "/contact", cta: "Ask for a custom trip", paths: ["M5 12 18 7l12 5 13-5v29l-13 5-12-5-13 5Z", "M18 7v29", "M30 12v29"] },
];

export default function WhatWeDo() {
  const [i, setI] = useState(0);
  const a = activities[i];
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1" role="tablist" aria-label="What we do">
        {activities.map((x, k) => (
          <button key={x.name} role="tab" aria-selected={k === i} aria-controls="activity-panel" onClick={() => setI(k)} onMouseEnter={() => setI(k)}
            className={cn("group flex flex-col items-start gap-3 rounded-3xl p-4 text-left transition-all duration-500 lg:flex-row lg:items-center lg:gap-5", k === i ? "bg-white shadow-[0_24px_50px_-30px_rgba(20,24,22,.45)] lg:translate-x-3" : "hover:bg-white/60")}>
            <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-colors duration-500", k === i ? "bg-ember text-white" : "bg-white text-forest")}>
              <svg key={k === i ? "on" : "off"} viewBox="0 0 48 48" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {x.paths.map((d, p) => <motion.path key={d} d={d} initial={k === i ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: p * 0.15 }} />)}
              </svg>
            </span>
            <span><span className="block font-display text-lg font-bold leading-tight sm:text-xl">{x.name}</span><span className="mt-1 hidden text-sm text-charcoal/65 lg:block">{x.line}</span></span>
          </button>
        ))}
      </div>

      <div id="activity-panel" role="tabpanel" className="relative min-h-[480px] overflow-hidden rounded-[36px] bg-forest-dark text-white lg:col-span-7">
        <AnimatePresence initial={false}>
          <motion.div key={a.name} className="absolute inset-0" initial={{ clipPath: "circle(0% at 0% 50%)" }} animate={{ clipPath: "circle(150% at 0% 50%)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <Image src={a.image} alt="" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
              <h3 className="font-accent text-3xl italic sm:text-4xl">{a.line}</h3>
              <p className="mt-3 max-w-lg text-sm text-white/85 sm:text-base">{a.text}</p>
              <Link href={a.href} className="btn btn-light mt-6">{a.cta} <Arrow width={18} height={18} /></Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
