"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Arrow, Pin } from "../icons";
import { cn } from "@/lib/utils";

export type Destination = { name: string; blurb: string; places: string; image: string; href: string; count: number };

/** Expanding photo panels: hover, focus or tap to open one. Stacks vertically on small screens. */
export default function Destinations({ items }: { items: Destination[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col gap-3 lg:h-[600px] lg:flex-row">
      {items.map((d, i) => {
        const on = i === active;
        return (
          <div key={d.name} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
            className={cn("group relative h-72 overflow-hidden rounded-[28px] bg-forest-dark text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] lg:h-auto lg:basis-0", on ? "lg:grow-[4.5]" : "lg:grow")}>
            <Image src={d.image} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1600ms] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
            <Link href={d.href} className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7" aria-label={`${d.name}: see experiences`}>
              <span className={cn("mb-auto self-start rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-ink", !on && "lg:hidden")}>{d.count} upcoming</span>
              {/* sideways title while the panel is closed (desktop) */}
              <span className={cn("hidden whitespace-nowrap font-display text-2xl font-bold [writing-mode:vertical-rl] lg:rotate-180", !on && "lg:block lg:self-center")} aria-hidden>{d.name}</span>
              <span className={cn("block", !on && "lg:hidden")}>
                <span className="flex items-center gap-1.5 text-xs text-sand"><Pin width={14} height={14} />{d.places}</span>
                <span className="mt-2 block font-display text-3xl font-bold tracking-tight sm:text-4xl">{d.name}</span>
                <span className="mt-2 block max-w-md text-sm text-white/85">{d.blurb}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Explore <Arrow width={17} height={17} className="transition-transform group-hover:translate-x-1.5" /></span>
              </span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
