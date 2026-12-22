import { requirePageAdmin } from "@/lib/admin-guard";
import { db } from "@/lib/db";
import { fmtDate, inr } from "@/lib/utils";
import Link from "next/link";
export const metadata = { title: "Payments" };
export default async function Payments({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requirePageAdmin("payments:read");
  const { status } = await searchParams;
  const rows = await db.payment.findMany({ where: status ? { status: status as any } : {}, orderBy: { createdAt: "desc" }, take: 200, include: { booking: { select: { reference: true, user: { select: { name: true } }, event: { select: { title: true } } } } } });
  const sum = rows.filter((r) => r.status === "PAID" || r.status === "REFUNDED").reduce((a, r) => a + r.amount - r.refundedAmount, 0);
  return (
    <div><p className="eyebrow">Sales</p><h1 className="h-display mt-2 text-4xl">Payments</h1>
      <div className="mt-6 flex flex-wrap items-center gap-3">{["", "PAID", "CREATED", "FAILED", "REFUNDED"].map((s) => <Link key={s} href={s ? `/admin/payments?status=${s}` : "/admin/payments"} className={`btn !py-2 ${(status ?? "") === s ? "btn-green" : "btn-line"}`}>{s ? s.toLowerCase() : "All"}</Link>)}<a href="/api/admin/export?type=payments" className="btn btn-line !py-2">Export Excel</a><p className="ml-auto text-sm text-stone">Net in view: <strong className="text-ink">{inr(sum)}</strong></p></div>
      <div className="mt-6 overflow-x-auto rounded-[28px] bg-white ring-1 ring-ink/5"><table className="w-full text-left text-sm"><thead className="border-b border-ink/10 text-xs uppercase tracking-wider text-stone"><tr>{["Date", "Booking", "Guest", "Event", "Amount", "Refunded", "Status", "Razorpay"].map((h) => <th key={h} className="px-5 py-4 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((p) => <tr key={p.id} className="border-b border-ink/5 last:border-0"><td className="px-5 py-3">{fmtDate(p.createdAt, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</td><td className="px-5 py-3 font-mono text-xs">{p.booking.reference}</td><td className="px-5 py-3">{p.booking.user.name}</td><td className="px-5 py-3">{p.booking.event.title}</td><td className="px-5 py-3">{inr(p.amount)}</td><td className="px-5 py-3">{p.refundedAmount ? inr(p.refundedAmount) : "—"}</td><td className="px-5 py-3"><span className={`rounded-full px-2.5 py-1 text-xs ${p.status === "PAID" ? "bg-forest-tint text-forest-dark" : p.status === "FAILED" ? "bg-red-50 text-red-800" : "bg-mist"}`}>{p.status.toLowerCase()}</span></td><td className="px-5 py-3 font-mono text-[11px] text-stone">{p.razorpayPaymentId ?? p.razorpayOrderId}</td></tr>)}
          {rows.length === 0 && <tr><td colSpan={8} className="px-5 py-14 text-center text-stone">No payments.</td></tr>}</tbody></table></div></div>
  );
}
