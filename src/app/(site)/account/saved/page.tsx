import Link from "next/link";
import EventCard from "@/components/EventCard";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { withSlots } from "@/lib/queries";
export const metadata = { title: "Saved" };
export default async function Saved() {
  const user = (await getUser())!;
  const favs = await db.favorite.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, include: { event: { include: { category: true, resort: { select: { name: true, location: true } } } } } });
  const events = favs.map((f) => f.event).filter((e) => e.status === "PUBLISHED" || e.status === "COMPLETED").map(withSlots);
  return (
    <div><p className="eyebrow">Saved</p><h1 className="h-display mt-3 text-5xl">Your shortlist</h1>
      {events.length === 0 ? <div className="mt-12 rounded-[32px] border border-dashed border-ink/20 p-12 text-center"><p className="font-display text-2xl">Tap the heart on any experience to save it.</p><Link href="/events" className="btn btn-dark mt-5">Browse</Link></div>
        : <div className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">{events.map((e, i) => <EventCard key={e.id} event={e} index={i} saved className="md:!mt-0" />)}</div>}</div>
  );
}
