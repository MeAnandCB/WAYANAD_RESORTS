"use client";
import { useState } from "react";
import { api } from "@/lib/client";
import { Alert, Field } from "./Field";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "ok">("idle"); const [err, setErr] = useState(""); const [f, setF] = useState<Record<string, string>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy"); setErr(""); setF({});
    const form = e.currentTarget;
    const r = await api("/api/contact", "POST", Object.fromEntries(new FormData(form)));
    if (r.ok) { setState("ok"); form.reset(); } else { setState("idle"); setErr(r.error!); setF(r.fields ?? {}); }
  }
  if (state === "ok") return <Alert tone="ok">Thank you — your message is with us. We usually reply within a day.</Alert>;
  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {err && <Alert>{err}</Alert>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={f.name} htmlFor="c-name"><input id="c-name" name="name" required className="input" /></Field>
        <Field label="Email" error={f.email} htmlFor="c-email"><input id="c-email" name="email" type="email" required className="input" /></Field>
        <Field label="Phone (optional)" htmlFor="c-phone"><input id="c-phone" name="phone" type="tel" className="input" /></Field>
        <Field label="Subject" htmlFor="c-subject"><input id="c-subject" name="subject" className="input" /></Field>
      </div>
      <Field label="Message" error={f.message} htmlFor="c-msg"><textarea id="c-msg" name="message" rows={6} required className="input resize-none" /></Field>
      <button className="btn btn-dark" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
