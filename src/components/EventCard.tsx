import Link from "next/link";
import Image from "next/image";
import FavoriteButton from "./FavoriteButton";
import { fmtDate, inr, cn } from "@/lib/utils";
import { Arrow, Cal, Pin } from "./icons";

type E = { id: string; slug: string; title: string; summary: string; coverImage: string; startDate: Date; durationDays: number; durationNights: number; difficulty: string | null;
  pricePerPerson: number; available: number; maxParticipants: number; bookingDeadline: Date | null; status: string; isComingSoon?: boolean; category: { name: string }; resort: { name: string; location: string } };

const level: Record<string, number> = { EASY: 1, MODERATE: 2, CHALLENGING: 3 };

export default function EventCard({ event: e, index = 0, saved, className }: { event: E; index?: number; saved?: boolean; className?: string }) {
  if (e.isComingSoon) return (
    <article className={cn("group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/10 transition duration-500 hover:-translate-y-2", className)} data-index={index}>
      <div className="relative aspect-[4/5] bg-mist"><Image src={e.coverImage} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover" /></div>
      <div className="p-5 sm:p-6">
        <p className="eyebrow !text-ember">Coming soon</p>
        <h3 lang="ml" className="mt-2 font-display text-2xl font-bold leading-snug"><Link href={`/events/${e.slug}`} className="after:absolute after:inset-0">{e.title}</Link></h3>
        <p lang="ml" className="mt-1 text-sm text-charcoal/70">{e.summary}</p>
        {e.pricePerPerson > 0 && <p className="mt-4 font-display text-2xl font-bold">{inr(e.pricePerPerson)}<span className="ml-2 text-sm font-medium text-charcoal/60">per head</span></p>}
      </div>
    </article>
  );
  const done = e.status === "COMPLETED";
  const open = e.status === "PUBLISHED" && e.available > 0 && e.startDate > new Date() && (!e.bookingDeadline || e.bookingDeadline > new Date());
  const low = open && e.available <= 5;
  const filled = e.maxParticipants ? Math.min(100, Math.round(((e.maxParticipants - e.available) / e.maxParticipants) * 100)) : 0;
  const bars = e.difficulty ? level[e.difficulty] ?? 0 : 0;
  const badge = done ? "Past event" : e.available === 0 ? "Sold out" : low ? `Only ${e.available} left` : null;

  return (
    <article className={cn("group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/10 transition duration-500 hover:-translate-y-2 hover:shadow-[0_34px_60px_-30px_rgba(20,24,22,.4)]", className)} data-index={index}>
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <Image src={e.coverImage} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" quality={85} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 rounded-2xl bg-white px-3.5 py-2 text-center leading-none shadow-lg transition-transform duration-500 group-hover:-rotate-6">
          <span className="block font-display text-2xl font-bold">{fmtDate(e.startDate, { day: "numeric" })}</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-ember">{fmtDate(e.startDate, { month: "short" })}</span>
        </div>
        <p className="absolute bottom-4 left-4 right-4 flex items-center gap-1.5 text-sm font-medium text-white"><Pin width={16} height={16} />{e.resort.location}</p>
        {badge && <span className={cn("absolute bottom-3 right-3 rounded-full px-3 py-1.5 text-[11px] font-bold", low ? "bg-ember text-white" : "bg-white text-ink")}>{badge}</span>}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow !text-forest">{e.category.name}</p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight">
          {/* stretched link: the whole card opens the event */}
          <Link href={`/events/${e.slug}`} className="after:absolute after:inset-0">{e.title}</Link>
        </h3>
        <p className="mt-1 text-sm text-charcoal/65">{e.resort.name}</p>

        <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-charcoal/80">
          <div className="flex items-center gap-1.5"><dt className="sr-only">Duration</dt><Cal width={15} height={15} className="text-forest" /><dd>{e.durationDays}D / {e.durationNights}N</dd></div>
          {bars > 0 && (
            <div className="flex items-center gap-1.5"><dt className="sr-only">Difficulty</dt>
              <span className="flex items-end gap-0.5" aria-hidden>{[1, 2, 3].map((b) => <span key={b} className={cn("w-1 rounded-full", b <= bars ? "bg-forest" : "bg-ink/15")} style={{ height: 5 + b * 3 }} />)}</span>
              <dd className="capitalize">{e.difficulty!.toLowerCase()}</dd>
            </div>
          )}
        </dl>

        {!done && (
          <div className="mt-4">
            <div className="flex justify-between text-xs"><span className="text-charcoal/65">Slots</span><span className="font-semibold">{e.available} of {e.maxParticipants} open</span></div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-sand"><div className={cn("h-full rounded-full", low ? "bg-ember" : "bg-forest-light")} style={{ width: `${filled}%` }} /></div>
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="leading-tight"><span className="block text-[11px] text-charcoal/60">From</span><span className="font-display text-2xl font-bold">{inr(e.pricePerPerson)}</span></p>
          <div className="relative z-10 flex items-center gap-2">
            {open && <Link href={`/book/${e.slug}`} className="btn btn-ember !px-5 !py-2.5" aria-label={`Join ${e.title}`}>Join</Link>}
            <Link href={`/events/${e.slug}`} className="btn btn-line !px-4 !py-2.5" aria-label={`View details of ${e.title}`}>Details <Arrow width={15} height={15} /></Link>
          </div>
        </div>
      </div>
      {!done && <FavoriteButton eventId={e.id} saved={saved} className="absolute right-4 top-4 z-10" />}
    </article>
  );
}
