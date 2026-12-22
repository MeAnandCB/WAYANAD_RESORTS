"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/client";
import { Alert, Field } from "./Field";
import { Star } from "./icons";

export function CancelRequest({ bookingId }: { bookingId: string }) {
  const r = useRouter(); const [open, setOpen] = useState(false); const [reason, setReason] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go() { setBusy(true); const res = await api(`/api/bookings/${bookingId}/cancel`, "POST", { reason }); setBusy(false); if (res.ok) { setOpen(false); r.refresh(); } else setErr(res.fields?.reason ?? res.error!); }
  if (!open) return <button onClick={() => setOpen(true)} className="link-u text-sm text-charcoal/70">Request cancellation</button>;
  return (
    <div className="mt-4 w-full space-y-3 rounded-2xl bg-mist/70 p-5">
      {err && <Alert>{err}</Alert>}
      <Field label="Why are you cancelling?" htmlFor={`cr-${bookingId}`}><textarea id={`cr-${bookingId}`} rows={2} className="input resize-none" value={reason} onChange={(e) => setReason(e.target.value)} /></Field>
      <p className="text-xs text-stone">Refunds follow our cancellation policy and are confirmed by our team.</p>
      <div className="flex gap-3"><button onClick={go} disabled={busy} className="btn btn-dark !py-2.5">{busy ? "Sending…" : "Send request"}</button><button onClick={() => setOpen(false)} className="link-u text-sm">Never mind</button></div>
    </div>
  );
}

export function ReviewForm({ eventId, existing }: { eventId: string; existing?: { rating: number; body: string; status: string } | null }) {
  const r = useRouter(); const [open, setOpen] = useState(false); const [rating, setRating] = useState(existing?.rating ?? 5); const [body, setBody] = useState(existing?.body ?? ""); const [title, setTitle] = useState("");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go() { setBusy(true); const res = await api("/api/reviews", "POST", { eventId, rating, title: title || null, body }); setBusy(false); if (res.ok) { setOpen(false); r.refresh(); } else setErr(res.fields?.body ?? res.error!); }
  if (!open) return <button onClick={() => setOpen(true)} className="btn btn-line !py-2">{existing ? `Your review: ${existing.status.toLowerCase()} — edit` : "Write a review"}</button>;
  return (
    <div className="mt-4 w-full space-y-3 rounded-2xl bg-mist/70 p-5">
      {err && <Alert>{err}</Alert>}
      <div className="flex gap-1" role="radiogroup" aria-label="Rating">{[1, 2, 3, 4, 5].map((n) => <button key={n} role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)} className="text-forest"><Star filled={n <= rating} width={26} height={26} /></button>)}</div>
      <input className="input" placeholder="Headline (optional)" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} aria-label="Review headline" />
      <textarea rows={3} className="input resize-none" placeholder="How was it?" value={body} onChange={(e) => setBody(e.target.value)} aria-label="Your review" />
      <div className="flex gap-3"><button onClick={go} disabled={busy} className="btn btn-dark !py-2.5">{busy ? "Posting…" : "Submit for moderation"}</button><button onClick={() => setOpen(false)} className="link-u text-sm">Cancel</button></div>
    </div>
  );
}
