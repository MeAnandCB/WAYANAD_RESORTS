import Link from "next/link";
import { analytics } from "@/lib/queries";
import { requirePageAdmin } from "@/lib/admin-guard";
import { db } from "@/lib/db";
import { fmtDate, inr } from "@/lib/utils";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const u = await requirePageAdmin("events:write").catch(() => null);
  const sp = await searchParams;
  const a = await analytics();
  const feed = await db.notification.findMany({ where: { audience: "ADMIN" }, orderBy: { createdAt: "desc" }, take: 8 });
  const max = Math.max(1, ...a.monthly.map((m) => m.amount));
  const tiles = [["Net revenue", inr(a.revenue), `${inr(a.refunded)} refunded`], ["Confirmed bookings", a.bookings, `${a.upcoming} upcoming events`], ["Guests registered", a.users, ""]] as const;
  const queue = [["Cancellation requests", a.pendingCancel, "/admin/bookings?status=CANCELLATION_REQUESTED"], ["Reviews to moderate", a.pendingReviews, "/admin/reviews"], ["Photos & videos to approve", a.pendingMedia, "/admin/media"], ["Open enquiries", a.messages, "/admin/messages"]] as const;
  return (
    <div className="space-y-12">
      <div><p className="eyebrow">Studio</p><h1 className="h-display mt-2 text-5xl">At a glance</h1>{sp.denied && <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Your role doesn't include that area.</p>}</div>
      <div className="grid gap-5 md:grid-cols-3">{tiles.map(([l, v, s]) => <div key={l} className="mask-soft bg-white p-7 ring-1 ring-ink/5"><p className="text-xs uppercase tracking-wider text-stone">{l}</p><p className="mt-3 font-display text-5xl font-light">{v}</p><p className="mt-1 text-xs text-stone">{s}&nbsp;</p></div>)}</div>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-[32px] bg-white p-8 ring-1 ring-ink/5"><p className="eyebrow">Revenue · last 6 months</p>
          <div className="mt-8 flex h-56 items-end gap-4" role="img" aria-label="Monthly revenue bar chart">{a.monthly.map((m) => (
            <div key={m.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-[11px] text-stone">{m.amount ? inr(m.amount) : ""}</span>
              <div className="w-full rounded-t-[999px] bg-forest/85 transition-all" style={{ height: `${Math.max(6, Math.round((m.amount / max) * 170))}px` }} /><span className="text-xs text-charcoal/70">{fmtDate(m.month + "-01", { month: "short" })}</span></div>))}</div></section>
        <section className="rounded-[32px] bg-white p-8 ring-1 ring-ink/5"><p className="eyebrow">Needs attention</p>
          <ul className="mt-5 divide-y divide-ink/10">{queue.map(([l, n, h]) => <li key={l}><Link href={h} className="flex items-center justify-between py-3.5 text-sm hover:text-forest">{l}<span className={`rounded-full px-3 py-0.5 text-xs ${n ? "bg-forest text-paper" : "bg-mist text-stone"}`}>{n}</span></Link></li>)}</ul></section>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-[32px] bg-white p-8 ring-1 ring-ink/5"><p className="eyebrow">Top events by bookings</p>
          <ul className="mt-5 space-y-5">{a.topEvents.map((e) => { const pct = Math.round((e.bookedSlots / Math.max(1, e.maxParticipants)) * 100); return (
            <li key={e.title}><div className="flex justify-between text-sm"><span>{e.title}</span><span className="text-stone">{e.bookedSlots}/{e.maxParticipants}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full rounded-full bg-forest" style={{ width: `${pct}%` }} /></div></li>); })}</ul></section>
        <section className="rounded-[32px] bg-white p-8 ring-1 ring-ink/5"><p className="eyebrow">Activity</p>
          <ul className="mt-5 divide-y divide-ink/10">{feed.length === 0 ? <li className="py-4 text-sm text-stone">Nothing yet.</li> : feed.map((n) => <li key={n.id} className="py-3 text-sm"><p className="font-medium">{n.title}</p><p className="text-charcoal/70">{n.body}</p><p className="mt-0.5 text-xs text-stone">{fmtDate(n.createdAt, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</p></li>)}</ul></section>
      </div>
    </div>
  );
}
