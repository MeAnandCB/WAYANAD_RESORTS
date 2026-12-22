import Link from "next/link";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate, fmtRange, inr } from "@/lib/utils";
import { CancelRequest, ReviewForm } from "@/components/BookingActions";
import { Alert } from "@/components/Field";
export const metadata = { title: "My bookings" };

const label: Record<string, [string, string]> = {
  CONFIRMED: ["Confirmed", "bg-forest-tint text-forest-dark"], PENDING_PAYMENT: ["Awaiting payment", "bg-amber-50 text-amber-800"],
  CANCELLATION_REQUESTED: ["Cancellation requested", "bg-amber-50 text-amber-800"], CANCELLED: ["Cancelled", "bg-mist text-charcoal"], REFUNDED: ["Refunded", "bg-mist text-charcoal"],
};

export default async function Bookings({ searchParams }: { searchParams: Promise<{ confirmed?: string }> }) {
  const [user, sp] = await Promise.all([getUser(), searchParams]);
  const rows = await db.booking.findMany({ where: { userId: user!.id, NOT: { status: "PENDING_PAYMENT", expiresAt: { lt: new Date() } } }, orderBy: { createdAt: "desc" },
    include: { event: { include: { resort: { select: { name: true } }, reviews: { where: { userId: user!.id } } } }, participants: true, payments: true } });
  return (
    <div>
      <p className="eyebrow">Bookings</p><h1 className="h-display mt-3 text-5xl">Your trips</h1>
      {sp.confirmed && <div className="mt-8"><Alert tone="ok">You're booked! Reference <strong>{sp.confirmed}</strong>. A confirmation is in your notifications.</Alert></div>}
      {rows.length === 0 ? <div className="mt-12 rounded-[32px] border border-dashed border-ink/20 p-12 text-center"><p className="font-display text-2xl">No bookings yet.</p><Link href="/events" className="btn btn-dark mt-5">Explore experiences</Link></div> : (
        <ul className="mt-10 space-y-6">{rows.map((b) => {
          const [t, c] = label[b.status]; const past = b.event.startDate < new Date(); const pay = b.payments.find((p) => p.status === "PAID" || p.status === "REFUNDED") ?? b.payments[0];
          return (
            <li key={b.id} className="rounded-[32px] bg-white p-6 ring-1 ring-ink/5 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4"><div><Link href={`/events/${b.event.slug}`} className="font-display text-2xl hover:text-forest">{b.event.title}</Link>
                <p className="mt-1 text-sm text-charcoal/70">{fmtRange(b.event.startDate, b.event.durationDays)} · {b.event.resort.name}</p></div><span className={`rounded-full px-3 py-1 text-xs font-medium ${c}`}>{t}</span></div>
              <dl className="mt-5 grid gap-4 border-t border-ink/10 pt-5 text-sm sm:grid-cols-4"><div><dt className="text-stone">Reference</dt><dd className="font-mono">{b.reference}</dd></div><div><dt className="text-stone">Guests</dt><dd>{b.participants.map((p) => p.fullName).join(", ")}</dd></div><div><dt className="text-stone">Amount</dt><dd>{inr(b.amount)}</dd></div><div><dt className="text-stone">Payment</dt><dd>{pay ? pay.status.toLowerCase() + (pay.refundedAmount ? ` · ₹${pay.refundedAmount} refunded` : "") : "—"}</dd></div></dl>
              {b.status === "CANCELLATION_REQUESTED" && <p className="mt-4 text-sm text-charcoal/70">Requested {b.cancellationRequestedAt && fmtDate(b.cancellationRequestedAt)} — our team will confirm your refund shortly.</p>}
              <div className="mt-5 flex flex-wrap items-center gap-4">
                {b.status === "CONFIRMED" && !past && <CancelRequest bookingId={b.id} />}
                {b.status === "CONFIRMED" && past && <ReviewForm eventId={b.eventId} existing={b.event.reviews[0]} />}
              </div>
            </li>);
        })}</ul>)}
    </div>
  );
}
