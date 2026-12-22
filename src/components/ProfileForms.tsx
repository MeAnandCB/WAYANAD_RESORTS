"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/client";
import { Alert, Field } from "./Field";

export function ProfileForm({ u }: { u: { name: string; phone: string; city: string; emergencyContact: string; marketingOptIn: boolean; email: string } }) {
  const r = useRouter(); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [fe, setFe] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); const f = new FormData(e.currentTarget);
    const res = await api("/api/me", "PATCH", { name: f.get("name"), phone: f.get("phone"), city: f.get("city") || null, emergencyContact: f.get("emergencyContact") || null, marketingOptIn: f.get("marketingOptIn") === "on" });
    setBusy(false); setFe(res.fields ?? {}); setMsg(res.ok ? { ok: true, t: "Profile saved." } : { ok: false, t: res.error! }); if (res.ok) r.refresh();
  }
  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {msg && <Alert tone={msg.ok ? "ok" : "err"}>{msg.t}</Alert>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={fe.name} htmlFor="pn"><input id="pn" name="name" defaultValue={u.name} className="input" required /></Field>
        <Field label="Email" htmlFor="pe"><input id="pe" value={u.email} className="input opacity-60" readOnly /></Field>
        <Field label="Phone" error={fe.phone} htmlFor="pp"><input id="pp" name="phone" defaultValue={u.phone} className="input" /></Field>
        <Field label="City" htmlFor="pc"><input id="pc" name="city" defaultValue={u.city} className="input" /></Field>
        <Field label="Emergency contact (name & number)" htmlFor="pec" className="sm:col-span-2"><input id="pec" name="emergencyContact" defaultValue={u.emergencyContact} className="input" /></Field>
      </div>
      <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="marketingOptIn" defaultChecked={u.marketingOptIn} className="h-4 w-4 accent-forest" />Send me news about new experiences</label>
      <button className="btn btn-dark" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
    </form>
  );
}

export function PasswordForm() {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); const form = e.currentTarget; const f = new FormData(form);
    const res = await api("/api/me/password", "POST", { current: f.get("current"), next: f.get("next") });
    setBusy(false); setMsg(res.ok ? { ok: true, t: "Password updated." } : { ok: false, t: res.fields?.next ?? res.error! }); if (res.ok) form.reset();
  }
  return (
    <form onSubmit={submit} className="space-y-5">
      {msg && <Alert tone={msg.ok ? "ok" : "err"}>{msg.t}</Alert>}
      <div className="grid gap-5 sm:grid-cols-2"><Field label="Current password" htmlFor="cp"><input id="cp" name="current" type="password" autoComplete="current-password" className="input" required /></Field>
        <Field label="New password (8+ characters)" htmlFor="np"><input id="np" name="next" type="password" autoComplete="new-password" minLength={8} className="input" required /></Field></div>
      <button className="btn btn-line" disabled={busy}>{busy ? "Updating…" : "Change password"}</button>
    </form>
  );
}
