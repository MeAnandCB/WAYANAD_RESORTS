import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import EventFilters from "@/components/EventFilters";
import { Reveal } from "@/components/ui/motion";
import { listCategories, listEvents, listResorts } from "@/lib/queries";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Camps & treks" };
type SP = Promise<Record<string, string | undefined>>;
const num = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : undefined);

export default async function EventsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const [cats, resorts, user] = await Promise.all([listCategories(), listResorts(), getUser()]);
  const events = await listEvents({ category: sp.category, resort: sp.resort, from: sp.from, to: sp.to, min: num(sp.min), max: num(sp.max), q: sp.q, sort: sp.sort, past: sp.past === "1" });
  const saved = user ? new Set((await db.favorite.findMany({ where: { userId: user.id }, select: { eventId: true } })).map((f) => f.eventId)) : new Set<string>();
  return (
    <div className="container-x pb-10 pt-36">
      <Reveal><p className="eyebrow">Camps &amp; treks</p><h1 className="h-display mt-4 max-w-3xl text-5xl sm:text-7xl">Pick a trail. <em className="text-forest">Pack light, we bring the rest.</em></h1></Reveal>
      <div className="mt-14"><EventFilters categories={cats.map((c) => ({ value: c.slug, label: c.name }))} resorts={resorts.map((r) => ({ value: r.slug, label: r.name }))} /></div>
      <p className="mb-8 mt-12 text-sm text-charcoal/60" role="status">{events.length} trip{events.length === 1 ? "" : "s"}</p>
      {events.length === 0 ? (
        <div className="py-24 text-center"><p className="font-display text-3xl">Nothing matches — yet.</p><p className="mt-3 text-charcoal/65">Try widening the dates or clearing a filter.</p></div>
      ) : (
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">{events.map((e, i) => <EventCard key={e.id} event={e} index={i} saved={saved.has(e.id)} />)}</div>
      )}
    </div>
  );
}
