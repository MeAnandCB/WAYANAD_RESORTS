"use client";
import { useState } from "react";
import { Arrow } from "./icons";

export default function SubscribeForm({ dark }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState("busy");
    const r = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    const j = await r.json();
    if (r.ok) { setState("ok"); setEmail(""); } else { setState("err"); setMsg(j.fields?.email ?? j.error); }
  }
  return (
    <form onSubmit={submit} className="w-full max-w-md" noValidate>
      <div className={`flex items-center rounded-full border p-1.5 pl-5 ${dark ? "border-paper/30" : "border-ink/20 bg-white"}`}>
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="w-full bg-transparent text-sm outline-none placeholder:opacity-60" />
        <button disabled={state === "busy"} className={`btn !px-5 !py-2.5 ${dark ? "btn-light" : "btn-ember"}`} aria-label="Subscribe"><Arrow width={18} height={18} /></button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-xs opacity-80">{state === "ok" ? "You're on the list — field notes land monthly." : state === "err" ? msg : ""}</p>
    </form>
  );
}
