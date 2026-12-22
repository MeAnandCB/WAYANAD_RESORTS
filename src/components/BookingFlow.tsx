"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
import { Alert, Field } from "./Field";
import { fmtRange, inr } from "@/lib/utils";
import { Plus, Close } from "./icons";

type P = { fullName: string; age: string; gender: string; phone: string; email: string; dietary: string; medicalNotes: string };
const blank = (): P => ({ fullName: "", age: "", gender: "", phone: "", email: "", dietary: "", medicalNotes: "" });
declare global { interface Window { Razorpay?: new (o: any) => { open(): void; on(e: string, f: (r: any) => void): void } } }

function loadRazorpay() {
  return new Promise<boolean>((res) => {
    if (window.Razorpay) return res(true);
    const s = document.createElement("script"); s.src = "https://checkout.razorpay.com/v1/checkout.js"; s.onload = () => res(true); s.onerror = () => res(false); document.body.appendChild(s);
  });
}

export default function BookingFlow({ event, user }: { event: { id: string; title: string; slug: string; price: number; available: number; startDate: string; durationDays: number; resort: string; cover: string }; user: { name: string; email: string; phone: string } }) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [people, setPeople] = useState<P[]>([{ ...blank(), fullName: user.name, phone: user.phone, email: user.email }]);
  const [notes, setNotes] = useState(""); const [agree, setAgree] = useState(false);
  const [err, setErr] = useState(""); const [fe, setFe] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<any>(null); const [left, setLeft] = useState(0);
  const total = people.length * event.price;
  const max = Math.min(event.available, 12);

  useEffect(() => {
    if (!order?.expiresAt) return;
    const t = setInterval(() => setLeft(Math.max(0, Math.floor((new Date(order.expiresAt).getTime() - Date.now()) / 1000))), 1000);
    return () => clearInterval(t);
  }, [order]);

  const upd = (i: number, k: keyof P, v: string) => setPeople((p) => p.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  function next() {
    setErr(""); const bad = people.findIndex((p) => p.fullName.trim().length < 2 || !p.age || +p.age < 1);
    if (bad >= 0) return setErr(`Please add a name and age for participant ${bad + 1}.`);
    setStep(2); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function pay() {
    setBusy(true); setErr(""); setFe({});
    let o = order;
    if (!o || left <= 0) {
      const r = await api("/api/bookings", "POST", { eventId: event.id, notes: notes || null, participants: people.map((p) => ({ ...p, age: Number(p.age), gender: p.gender || null, phone: p.phone || null, email: p.email || null, dietary: p.dietary || null, medicalNotes: p.medicalNotes || null })) });
      if (!r.ok) { setBusy(false); setErr(r.error!); setFe(r.fields ?? {}); return; }
      o = r.data; setOrder(o); setLeft(15 * 60);
    }
    const finish = async (payload: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
      const v = await api("/api/payments/verify", "POST", { bookingId: o.bookingId, ...payload });
      if (!v.ok) { setBusy(false); setErr(v.error!); return; }
      router.push(`/account/bookings?confirmed=${o.reference}`); router.refresh();
    };
    if (o.demo) { // Development only: server accepts this solely when no Razorpay keys are configured and NODE_ENV != production
      await finish({ razorpay_order_id: o.orderId, razorpay_payment_id: `pay_demo_${Date.now()}`, razorpay_signature: "demo_signature" }); return;
    }
    if (!(await loadRazorpay())) { setBusy(false); return setErr("Couldn't load the payment window. Check your connection and try again."); }
    const rz = new window.Razorpay!({
      key: o.keyId, amount: o.amount * 100, currency: "INR", order_id: o.orderId, name: "Wayanad Wild", description: o.eventTitle, prefill: o.prefill, theme: { color: "#2F4A3A" },
      handler: finish, modal: { ondismiss: () => { setBusy(false); setErr("Payment wasn't completed. Your seats are held for a few minutes — press Pay to try again."); } },
    });
    rz.on("payment.failed", (r: any) => { setBusy(false); setErr(r?.error?.description ?? "Payment failed. Please try again."); });
    rz.open();
  }

  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
      <div>
        <ol className="mb-10 flex gap-6 text-sm" aria-label="Progress">{["Participants", "Review & pay"].map((s, i) => <li key={s} className={`flex items-center gap-2 ${step === i + 1 ? "text-ink" : "text-stone"}`}><span className={`grid h-7 w-7 place-items-center rounded-full text-xs ${step >= i + 1 ? "bg-forest text-paper" : "bg-mist"}`}>{i + 1}</span>{s}</li>)}</ol>
        {err && <div className="mb-6"><Alert>{err}</Alert></div>}
        {step === 1 ? (
          <div className="space-y-8">
            {people.map((p, i) => (
              <fieldset key={i} className="rounded-[32px] bg-white p-6 ring-1 ring-ink/5 sm:p-8">
                <legend className="sr-only">Participant {i + 1}</legend>
                <div className="mb-5 flex items-center justify-between"><p className="font-display text-2xl">{i === 0 ? "You" : `Guest ${i + 1}`}</p>{i > 0 && <button type="button" onClick={() => setPeople((x) => x.filter((_, j) => j !== i))} className="text-stone hover:text-ink" aria-label={`Remove participant ${i + 1}`}><Close width={20} height={20} /></button>}</div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name *" error={fe[`participants.${i}.fullName`]} htmlFor={`n${i}`}><input id={`n${i}`} className="input" value={p.fullName} onChange={(e) => upd(i, "fullName", e.target.value)} autoComplete="name" /></Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Age *" error={fe[`participants.${i}.age`]} htmlFor={`a${i}`}><input id={`a${i}`} inputMode="numeric" className="input" value={p.age} onChange={(e) => upd(i, "age", e.target.value.replace(/\D/g, ""))} /></Field>
                    <Field label="Gender" htmlFor={`g${i}`}><select id={`g${i}`} className="input" value={p.gender} onChange={(e) => upd(i, "gender", e.target.value)}><option value="">—</option><option>Female</option><option>Male</option><option>Other</option></select></Field>
                  </div>
                  <Field label="Phone" htmlFor={`p${i}`}><input id={`p${i}`} type="tel" className="input" value={p.phone} onChange={(e) => upd(i, "phone", e.target.value)} /></Field>
                  <Field label="Email" htmlFor={`e${i}`}><input id={`e${i}`} type="email" className="input" value={p.email} onChange={(e) => upd(i, "email", e.target.value)} /></Field>
                  <Field label="Dietary preference" htmlFor={`d${i}`}><input id={`d${i}`} className="input" placeholder="Vegetarian, vegan, allergies…" value={p.dietary} onChange={(e) => upd(i, "dietary", e.target.value)} /></Field>
                  <Field label="Medical notes (shared with hosts only)" htmlFor={`m${i}`}><input id={`m${i}`} className="input" value={p.medicalNotes} onChange={(e) => upd(i, "medicalNotes", e.target.value)} /></Field>
                </div>
              </fieldset>
            ))}
            {people.length < max && <button type="button" onClick={() => setPeople((p) => [...p, blank()])} className="btn btn-line"><Plus width={18} height={18} />Add another guest</button>}
            <Field label="Anything we should know? (optional)" htmlFor="notes"><textarea id="notes" rows={3} className="input resize-none" value={notes} onChange={(e) => setNotes(e.target.value)} /></Field>
            <button onClick={next} className="btn btn-dark">Continue to review</button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-[32px] bg-white p-6 ring-1 ring-ink/5 sm:p-8"><p className="eyebrow">Guests</p>
              <ul className="mt-4 divide-y divide-ink/10">{people.map((p, i) => <li key={i} className="flex justify-between py-3 text-sm"><span>{p.fullName}, {p.age}</span><span className="text-stone">{inr(event.price)}</span></li>)}</ul>
              <button onClick={() => setStep(1)} className="link-u mt-4 text-sm">Edit guests</button></div>
            <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 accent-forest" /><span>I confirm the details are correct and accept the cancellation policy (free until 14 days before; 50% 7–13 days; none under 7 days) and that outdoor activities carry inherent risk.</span></label>
            {order && left > 0 && <p className="text-sm text-forest" role="timer">Seats held for {mm}:{ss}</p>}
            <button onClick={pay} disabled={!agree || busy} className="btn btn-green">{busy ? "Processing…" : `Pay ${inr(total)}`}</button>
            {order?.demo && <p className="text-xs text-stone">Demo mode: no Razorpay keys are configured, so payment is simulated. Add your keys to <code>.env</code> to go live.</p>}
          </div>
        )}
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start"><div className="mask-tab bg-white p-8 ring-1 ring-ink/5">
        <p className="eyebrow">Your trip</p><h2 className="mt-3 font-display text-2xl">{event.title}</h2><p className="mt-1 text-sm text-charcoal/70">{event.resort}</p>
        <dl className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-sm"><div className="flex justify-between"><dt className="text-stone">Dates</dt><dd>{fmtRange(event.startDate, event.durationDays)}</dd></div>
          <div className="flex justify-between"><dt className="text-stone">{people.length} × {inr(event.price)}</dt><dd>{inr(total)}</dd></div>
          <div className="flex justify-between border-t border-ink/10 pt-4 font-display text-xl"><dt>Total</dt><dd>{inr(total)}</dd></div></dl>
        <p className="mt-4 text-xs text-stone">{event.available} seats remain. Prices include stay, meals & activities.</p></div></aside>
    </div>
  );
}
