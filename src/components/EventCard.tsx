import Link from "next/link";
import Image from "next/image";
import FavoriteButton from "./FavoriteButton";
import { fmtDate, inr, cn } from "@/lib/utils";
import { Pin } from "./icons";

type E = { id: string; slug: string; title: string; summary: string; coverImage: string; startDate: Date; durationDays: number; pricePerPerson: number; available: number; status: string;
  category: { name: string }; resort: { name: string; location: string } };

const masks = ["mask-arch", "mask-leaf", "mask-soft", "mask-tab"];

/** Tall, organic-masked card — deliberately not a square. */
export default function EventCard({ event: e, index = 0, saved, className }: { event: E; index?: number; saved?: boolean; className?: string }) {
  const mask = masks[index % masks.length];
  const low = e.available > 0 && e.available <= 5;
  return (
    <article className={cn("group relative w-full", index % 2 ? "md:mt-14" : "", className)}>
      <Link href={`/events/${e.slug}`} className="block" aria-label={e.title}>
        <div className="relative">
          <div className={cn("relative aspect-[4/5] overflow-hidden bg-mist", mask)}>
            <Image src={e.coverImage} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" quality={85} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-80" />
          </div>
          <div className="absolute -bottom-7 left-5 grid h-[74px] w-[74px] place-items-center rounded-full bg-paper text-center leading-none text-ink shadow-[0_8px_30px_-10px_rgba(18,20,18,.35)] transition-transform duration-500 group-hover:-rotate-6">
            <span><span className="block font-display text-2xl">{fmtDate(e.startDate, { day: "numeric" })}</span><span className="text-[10px] uppercase tracking-widest text-forest">{fmtDate(e.startDate, { month: "short" })}</span></span>
          </div>
          {(e.status === "COMPLETED" || e.available === 0 || low) && (
            <span className={cn("absolute -bottom-3 right-5 rounded-full px-3.5 py-1.5 text-[11px] font-medium shadow-sm", e.available === 0 && e.status !== "COMPLETED" ? "bg-ink text-paper" : "bg-paper text-forest")}>
              {e.status === "COMPLETED" ? "Past event" : e.available === 0 ? "Sold out" : `Only ${e.available} left`}
            </span>)}
        </div>
        <div className="mt-11 px-1">
          <p className="eyebrow">{e.category.name}</p>
          <h3 className="mt-2 font-display text-[26px] font-light leading-tight transition-colors group-hover:text-forest">{e.title}</h3>
          <div className="mt-3 flex items-center justify-between text-sm text-charcoal/75">
            <span className="flex items-center gap-1.5"><Pin width={15} height={15} />{e.resort.name}</span>
            <span><span className="font-medium text-ink">{inr(e.pricePerPerson)}</span> <span className="text-xs">/ person</span></span>
          </div>
        </div>
      </Link>
      {e.status !== "COMPLETED" && <FavoriteButton eventId={e.id} saved={saved} className="absolute right-4 top-4" />}
    </article>
  );
}
