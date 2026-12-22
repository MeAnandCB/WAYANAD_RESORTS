"use client";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/client";
import { Alert } from "../Field";
import { fmtDate, fmtRange, inr } from "@/lib/utils";

const STATUSES = ["PENDING_PAYMENT", "CONFIRMED", "CANCELLATION_REQUESTED", "CANCELLED", "REFUNDED"];
const tone: Record<string, string> = { CONFIRMED: "bg-forest-tint text-forest-dark", CANCELLATION_REQUESTED: "bg-amber-50 text-amber-800", PENDING_PAYMENT: "bg-mist", CANCELLED: "bg-red-50 text-red-800", REFUNDED: "bg-blue-50 text-blue-800" };
const policyPct = (start: string) => { const d = (new Date(start).getTime() - Date.now()) / 86400000; return d >= 14 ? 100 : d >= 7 ? 50 : 0; };

export default function BookingsManager() {
  const sp = useSearchParams();
  const [rows, setRows] = useState<any[]>([]); const [status, setStatus] = useState(sp.get("status") ?? ""); const [q, setQ] = useState(""); const [page, setPage] = useState(1); const [pages, setPages] = useState(1);
  const [open, setOpen] = useState<string | null>(null); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [refund, setRefund] = useState<Record<string, string>>({}); const [busy, setBusy] = useState("");
  const load = useCallback(async () => { const r = await api(`/api/admin/bookings?status=${status}&q=${encodeURIComponent(q)}&page=${page}`, "GET"); if (r.ok) { setRows(r.data.items); setPages(r.data.pages); } else setMsg({ ok: false, t: r.error! }); }, [status, q, page]);
  useEffect(() => { const t = setTimeout(load, q ? 300 : 0); return () => clearTimeout(t); }, [load, q]);

  async function act(b: any, action: string) {
    const amt = refund[b.id]; const pct = policyPct(b.event.startDate);
    if (action !== "reject_cancel" && !confirm(`${action === "cancel_booking" ? "Cancel" : "Approve cancellation for"} ${b.reference}? Refund: ₹${amt !== undefined && amt !== "" ? amt : Math.round(b.amount * pct / 100)}. This is final.`)) return;
    setBusy(b.id); const r = await api(`/api/admin/bookings/${b.id}`, "PATCH", { action, refundAmount: amt !== undefined && amt !== "" ? Number(amt) : null }); setBusy("");
    setMsg(r.ok ? { ok: true, t: action === "reject_cancel" ? "Cancellation declined." : `Done — ₹${r.data.refunded ?? 0} refunded.` } : { ok: false, t: r.error! }); if (r.ok) load();
  }
  return (
    <div>
      <p className="eyebrow">Sales</p><h1 className="h-display mt-2 text-4xl">Bookings</h1>
      {msg && <div className="mt-6" onClick={() => setMsg(null)}><Alert tone={msg.ok ? "ok" : "err"}>{msg.t}</Alert></div>}
      <div className="mt-8 flex flex-wrap gap-3"><input aria-label="Search bookings" className="input !w-72" placeholder="Reference, name or email…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <select aria-label="Status" className="input !w-60" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{s.toLowerCase().replace(/_/g, " ")}</option>)}</select>
        <a href="/api/admin/export?type=bookings" className="btn btn-line !py-2.5">Export Excel</a></div>
      <ul className="mt-6 space-y-3">{rows.map((b) => { const paid = b.payments.find((p: any) => p.status === "PAID" || p.status === "REFUNDED"); return (
        <li key={b.id} className="rounded-[24px] bg-white ring-1 ring-ink/5">
          <button className="flex w-full flex-wrap items-center justify-between gap-4 p-5 text-left" onClick={() => setOpen(open === b.id ? null : b.id)} aria-expanded={open === b.id}>
            <div><p className="font-mono text-xs text-stone">{b.reference}</p><p className="font-medium">{b.user.name} <span className="font-normal text-stone">· {b.event.title}</span></p></div>
            <div className="flex items-center gap-5 text-sm"><span>{b.seats} seat{b.seats > 1 ? "s" : ""}</span><span>{inr(b.amount)}</span><span className={`rounded-full px-3 py-1 text-xs ${tone[b.status]}`}>{b.status.toLowerCase().replace(/_/g, " ")}</span></div>
          </button>
          {open === b.id && (
            <div className="space-y-5 border-t border-ink/10 p-5 text-sm">
              <div className="grid gap-4 sm:grid-cols-3"><div><p className="text-stone">Guest</p><p>{b.user.email}</p><p>{b.user.phone}</p></div><div><p className="text-stone">Event</p><p>{fmtRange(b.event.startDate, 1)}</p></div><div><p className="text-stone">Payment</p><p>{paid ? `${paid.status.toLowerCase()} · ${paid.razorpayPaymentId ?? ""}` : "not paid"}{paid?.refundedAmount ? ` · ₹${paid.refundedAmount} refunded` : ""}</p></div></div>
              <div><p className="mb-2 text-stone">Participants</p><ul className="grid gap-2 sm:grid-cols-2">{b.participants.map((p: any) => <li key={p.id} className="rounded-2xl bg-mist/60 px-4 py-2.5">{p.fullName}, {p.age}{p.gender ? ` · ${p.gender}` : ""}{p.dietary ? ` · ${p.dietary}` : ""}{p.medicalNotes ? <span className="block text-xs text-amber-800">Medical: {p.medicalNotes}</span> : null}</li>)}</ul></div>
              {b.cancellationReason && <p className="rounded-2xl bg-amber-50 px-4 py-3 text-amber-900">Reason: {b.cancellationReason}{b.cancellationRequestedAt && ` (${fmtDate(b.cancellationRequestedAt)})`}</p>}
              {["CONFIRMED", "CANCELLATION_REQUESTED"].includes(b.status) && (
                <div className="flex flex-wrap items-end gap-3 border-t border-ink/10 pt-5">
                  <div><label className="label" htmlFor={`rf-${b.id}`}>Refund ₹ (policy: {policyPct(b.event.startDate)}% = ₹{Math.round(b.amount * policyPct(b.event.startDate) / 100)})</label><input id={`rf-${b.id}`} inputMode="numeric" className="input !w-44" placeholder="Policy amount" value={refund[b.id] ?? ""} onChange={(e) => setRefund({ ...refund, [b.id]: e.target.value.replace(/\D/g, "") })} /></div>
                  <button disabled={busy === b.id} className="btn btn-dark !py-2.5" onClick={() => act(b, b.status === "CANCELLATION_REQUESTED" ? "approve_cancel" : "cancel_booking")}>{b.status === "CANCELLATION_REQUESTED" ? "Approve & refund" : "Cancel & refund"}</button>
                  {b.status === "CANCELLATION_REQUESTED" && <button disabled={busy === b.id} className="btn btn-line !py-2.5" onClick={() => act(b, "reject_cancel")}>Decline request</button>}
                </div>)}
            </div>)}
        </li>); })}{rows.length === 0 && <li className="py-14 text-center text-stone">No bookings found.</li>}</ul>
      {pages > 1 && <div className="mt-6 flex items-center justify-center gap-4 text-sm"><button disabled={page <= 1} onClick={() => setPage(page - 1)} className="btn btn-line !py-2">Previous</button>Page {page} of {pages}<button disabled={page >= pages} onClick={() => setPage(page + 1)} className="btn btn-line !py-2">Next</button></div>}
    </div>
  );
}
