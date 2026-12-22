import Link from "next/link";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate, fmtRange, inr } from "@/lib/utils";
import MarkRead from "@/components/MarkRead";
export const metadata = { title: "My account" };

export default async function Account() {
  const user = (await getUser())!;
  const [next, count, saved, notes] = await Promise.all([
    db.booking.findFirst({ where: { userId: user.id, status: "CONFIRMED", event: { startDate: { gte: new Date() } } }, orderBy: { event: { startDate: "asc" } }, include: { event: { include: { resort: true } } } }),
    db.booking.count({ where: { userId: user.id, status: { in: ["CONFIRMED", "CANCELLATION_REQUESTED"] } } }),
    db.favorite.count({ where: { userId: user.id } }),
    db.notification.findMany({ where: { OR: [{ userId: user.id }, { userId: null, audience: { in: ["ALL", "USER"] } }] }, orderBy: { createdAt: "desc" }, take: 8 }),
  ]);
  return (
    <div className="space-y-14">
      <div><p className="eyebrow">Dashboard</p><h1 className="h-display mt-3 text-5xl">Hello, {user.name.split(" ")[0]}.</h1></div>
      <div className="grid gap-5 sm:grid-cols-3">
        {[["Trips booked", count, "/account/bookings"], ["Saved experiences", saved, "/account/saved"], ["Next trip", next ? fmtDate(next.event.startDate, { day: "numeric", month: "short" }) : "—", "/events"]].map(([l, v, h]) => (
          <Link key={String(l)} href={String(h)} className="mask-soft bg-mist/70 p-7 transition hover:bg-forest-tint"><p className="font-display text-5xl font-light">{v}</p><p className="mt-2 text-sm text-charcoal/70">{l}</p></Link>))}
      </div>
      {next ? (
        <section className="mask-tab bg-forest-dark p-8 text-paper sm:p-10"><p className="eyebrow !text-paper/60">Coming up</p><h2 className="h-display mt-3 text-3xl sm:text-4xl">{next.event.title}</h2>
          <p className="mt-3 text-paper/75">{fmtRange(next.event.startDate, next.event.durationDays)} · {next.event.resort.name}</p><p className="mt-1 text-sm text-paper/60">Ref {next.reference} · {next.seats} guest{next.seats > 1 ? "s" : ""} · {inr(next.amount)}</p>
          <Link href={`/events/${next.event.slug}`} className="btn btn-light mt-6">View details</Link></section>
      ) : <section className="rounded-[32px] border border-dashed border-ink/20 p-10 text-center"><p className="font-display text-2xl">No trips planned.</p><Link href="/events" className="btn btn-dark mt-5">Find your next escape</Link></section>}
      <section><div className="mb-5 flex items-center justify-between"><p className="eyebrow">Notifications</p><MarkRead unread={notes.some((n) => !n.isRead && n.userId)} /></div>
        {notes.length === 0 ? <p className="text-sm text-charcoal/60">You're all caught up.</p> : <ul className="divide-y divide-ink/10">{notes.map((n) => <li key={n.id} className="flex gap-4 py-4">{!n.isRead && n.userId && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-forest" aria-label="Unread" />}<div><p className="text-sm font-medium">{n.title}</p><p className="text-sm text-charcoal/70">{n.body}</p><p className="mt-1 text-xs text-stone">{fmtDate(n.createdAt, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</p></div></li>)}</ul>}</section>
    </div>
  );
}
