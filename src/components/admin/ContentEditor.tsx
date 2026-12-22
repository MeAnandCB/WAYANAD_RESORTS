"use client";
import { useState } from "react";
import { CMS_KEYS } from "@/lib/admin-config";
import { api } from "@/lib/client";
import { Alert } from "../Field";
import { FieldInput } from "./FormFields";

export default function ContentEditor({ initial }: { initial: Record<string, any> }) {
  const [tab, setTab] = useState(CMS_KEYS[0].key); const [data, setData] = useState(initial); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false);
  const block = CMS_KEYS.find((k) => k.key === tab)!;
  async function save() { setBusy(true); const r = await api("/api/admin/content", "PUT", { key: tab, value: data[tab] }); setBusy(false); setMsg(r.ok ? { ok: true, t: "Published — live on the site now." } : { ok: false, t: r.error! }); }
  return (
    <div>
      <p className="eyebrow">Content</p><h1 className="h-display mt-2 text-4xl">Website content</h1>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist">{CMS_KEYS.map((k) => <button key={k.key} role="tab" aria-selected={tab === k.key} onClick={() => { setTab(k.key); setMsg(null); }} className={`btn !px-5 !py-2 ${tab === k.key ? "btn-green" : "btn-line"}`}>{k.label}</button>)}</div>
      <div className="mt-8 max-w-3xl space-y-6 rounded-[32px] bg-white p-8 ring-1 ring-ink/5">
        {msg && <Alert tone={msg.ok ? "ok" : "err"}>{msg.t}</Alert>}
        <div className="grid gap-5">{block.fields.map((f) => <FieldInput key={f.name} f={{ ...f, half: false }} value={data[tab]?.[f.name]} onChange={(v) => setData((d) => ({ ...d, [tab]: { ...d[tab], [f.name]: v } }))} />)}</div>
        <button onClick={save} disabled={busy} className="btn btn-green">{busy ? "Publishing…" : "Save & publish"}</button>
      </div>
    </div>
  );
}
