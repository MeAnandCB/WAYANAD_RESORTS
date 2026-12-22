"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Uploader, { type Uploaded } from "./Uploader";
import { api } from "@/lib/client";
import { Alert, Field } from "./Field";

export default function CommunitySubmit({ events }: { events: { id: string; title: string }[] }) {
  const router = useRouter();
  const [file, setFile] = useState<Uploaded | null>(null); const [caption, setCaption] = useState(""); const [eventId, setEventId] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false);
  async function send() {
    if (!file) return setMsg({ ok: false, t: "Choose a photo or video first." });
    setBusy(true); const r = await api("/api/submissions", "POST", { url: file.url, type: file.type, caption: caption || null, eventId: eventId || null }); setBusy(false);
    if (r.ok) { setMsg({ ok: true, t: "Thank you! Our team will review it shortly." }); setFile(null); setCaption(""); router.refresh(); } else setMsg({ ok: false, t: r.error! });
  }
  return (
    <div className="space-y-5 rounded-[32px] bg-white p-8 ring-1 ring-ink/5">
      {msg && <Alert tone={msg.ok ? "ok" : "err"}>{msg.t}</Alert>}
      <Uploader value={file?.url} onChange={(u) => setFile(u as Uploaded)} label={file ? "Replace file" : "Choose photo or video"} />
      <Field label="Caption" htmlFor="cap"><input id="cap" className="input" maxLength={200} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Where & when?" /></Field>
      <Field label="Which trip was this from?" htmlFor="ev"><select id="ev" className="input" value={eventId} onChange={(e) => setEventId(e.target.value)}><option value="">Not sure / other</option>{events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}</select></Field>
      <button onClick={send} disabled={busy} className="btn btn-dark">{busy ? "Submitting…" : "Submit for review"}</button>
      <p className="text-xs text-stone">By submitting you confirm the media is yours and agree we may feature it on our site and socials.</p>
    </div>
  );
}
