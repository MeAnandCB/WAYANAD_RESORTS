"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { api, safeNext } from "@/lib/client";
import { Alert, Field } from "./Field";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [fields, setFields] = useState<Record<string, string>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setFields({});
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const r = await api(`/api/auth/${mode}`, "POST", f);
    setBusy(false);
    if (!r.ok) { setErr(r.error!); setFields(r.fields ?? {}); return; }
    router.push(safeNext(sp.get("next"), r.data.redirect ?? "/account")); router.refresh();
  }
  const next = sp.get("next") ? `?next=${encodeURIComponent(sp.get("next")!)}` : "";
  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {err && <Alert>{err}</Alert>}
      {mode === "register" && <Field label="Full name" error={fields.name} htmlFor="name"><input id="name" name="name" autoComplete="name" required className="input" /></Field>}
      <Field label="Email" error={fields.email} htmlFor="email"><input id="email" name="email" type="email" autoComplete="email" required className="input" /></Field>
      {mode === "register" && <Field label="Phone (optional)" error={fields.phone} htmlFor="phone"><input id="phone" name="phone" type="tel" autoComplete="tel" className="input" /></Field>}
      <Field label="Password" error={fields.password} htmlFor="password"><input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "register" ? 8 : 1} className="input" /></Field>
      <button className="btn btn-dark w-full" disabled={busy}>{busy ? "One moment…" : mode === "login" ? "Sign in" : "Create account"}</button>
      <p className="text-center text-sm text-charcoal/70">{mode === "login" ? <>New here? <Link href={`/register${next}`} className="text-forest link-u">Create an account</Link></> : <>Already have an account? <Link href={`/login${next}`} className="text-forest link-u">Sign in</Link></>}</p>
    </form>
  );
}
