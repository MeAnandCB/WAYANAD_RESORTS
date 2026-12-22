"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Field, ResourceConfig } from "@/lib/admin-config";
import { api } from "@/lib/client";
import { Alert } from "../Field";
import { FieldInput } from "./FormFields";
import { Edit, Plus, Trash, Close } from "../icons";
import { fmtDate, inr } from "@/lib/utils";

const get = (o: any, p: string) => p.split(".").reduce((a, k) => a?.[k], o);
const tone: Record<string, string> = { PUBLISHED: "bg-forest-tint text-forest-dark", APPROVED: "bg-forest-tint text-forest-dark", IMAGE: "bg-mist", VIDEO: "bg-mist", DRAFT: "bg-mist text-charcoal", PENDING: "bg-amber-50 text-amber-800", COMPLETED: "bg-blue-50 text-blue-800", CANCELLED: "bg-red-50 text-red-800", REJECTED: "bg-red-50 text-red-800", SUSPENDED: "bg-red-50 text-red-800", EXPIRED: "bg-red-50 text-red-800" };

function Cell({ c, row }: { c: ResourceConfig["columns"][number]; row: any }) {
  const v = get(row, c.name);
  if (c.format === "image") return v ? <div className="relative h-11 w-14 overflow-hidden rounded-xl bg-mist">{/\.(mp4|webm|mov)/i.test(v) ? <video src={v} className="h-full w-full object-cover" muted /> : <Image src={v} alt="" fill sizes="56px" className="object-cover" unoptimized={v.startsWith("/uploads")} />}</div> : null;
  if (c.format === "badge") return <span className={`rounded-full px-2.5 py-1 text-xs ${tone[v] ?? "bg-mist"}`}>{String(v).toLowerCase().replace(/_/g, " ")}</span>;
  if (c.format === "bool") return <span className={v ? "text-forest" : "text-stone"}>{v ? "Yes" : "No"}</span>;
  if (c.format === "inr") return <>{inr(v)}</>;
  if (c.format === "date") return <>{v ? fmtDate(v) : "—"}</>;
  if (c.format === "datetime") return <>{v ? fmtDate(v, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "—"}</>;
  return <span className="line-clamp-2 max-w-[320px]">{v ?? "—"}</span>;
}

const emptyFor = (fields: Field[]) => Object.fromEntries(fields.map((f) => [f.name, f.type === "bool" ? false : f.type === "tags" || f.type === "list" ? [] : ""]));

export default function ResourceManager({ cfg }: { cfg: ResourceConfig }) {
  const [rows, setRows] = useState<any[]>([]); const [page, setPage] = useState(1); const [pages, setPages] = useState(1); const [total, setTotal] = useState(0);
  const [q, setQ] = useState(""); const [status, setStatus] = useState(""); const [loading, setLoading] = useState(true); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [edit, setEdit] = useState<{ id: string | null; data: Record<string, any> } | null>(null); const [fe, setFe] = useState<Record<string, string>>({}); const [saving, setSaving] = useState(false); const [formErr, setFormErr] = useState("");
  const statusField = cfg.fields.find((f) => f.name === "status" && f.type === "select");

  const load = useCallback(async () => {
    setLoading(true);
    const r = await api(`/api/admin/${cfg.key}?page=${page}&q=${encodeURIComponent(q)}&status=${status}`, "GET");
    if (r.ok) { setRows(r.data.items); setPages(r.data.pages); setTotal(r.data.total); } else setMsg({ ok: false, t: r.error! });
    setLoading(false);
  }, [cfg.key, page, q, status]);
  useEffect(() => { const t = setTimeout(load, q ? 300 : 0); return () => clearTimeout(t); }, [load, q]);

  async function open(id: string | null) {
    setFe({}); setFormErr("");
    if (!id) return setEdit({ id: null, data: emptyFor(cfg.fields) });
    const r = await api(`/api/admin/${cfg.key}/${id}`, "GET");
    if (!r.ok) return setMsg({ ok: false, t: r.error! });
    const d = { ...emptyFor(cfg.fields), ...Object.fromEntries(cfg.fields.map((f) => [f.name, r.data[f.name] ?? emptyFor([f])[f.name]])) };
    setEdit({ id, data: d });
  }
  async function save() {
    if (!edit) return; setSaving(true); setFormErr(""); setFe({});
    const r = await api(edit.id ? `/api/admin/${cfg.key}/${edit.id}` : `/api/admin/${cfg.key}`, edit.id ? "PUT" : "POST", edit.data);
    setSaving(false);
    if (!r.ok) { setFe(r.fields ?? {}); return setFormErr(r.error!); }
    setEdit(null); setMsg({ ok: true, t: `${cfg.singular[0].toUpperCase() + cfg.singular.slice(1)} saved.` }); load();
  }
  async function del(id: string) {
    if (!confirm(`Delete this ${cfg.singular}? This can't be undone.`)) return;
    const r = await api(`/api/admin/${cfg.key}/${id}`, "DELETE");
    setMsg(r.ok ? { ok: true, t: "Deleted." } : { ok: false, t: r.error! }); if (r.ok) load();
  }

  const fields = edit ? cfg.fields.filter((f) => !(f.createOnly && edit.id)) : [];
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Manage</p><h1 className="h-display mt-2 text-4xl">{cfg.label}</h1></div>
        {cfg.canCreate && <button onClick={() => open(null)} className="btn btn-green"><Plus width={18} height={18} />New {cfg.singular}</button>}
      </div>
      {msg && <div className="mt-6" onClick={() => setMsg(null)}><Alert tone={msg.ok ? "ok" : "err"}>{msg.t}</Alert></div>}
      <div className="mt-8 flex flex-wrap gap-3">
        {cfg.searchable && <input aria-label="Search" className="input !w-64" placeholder="Search…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />}
        {statusField && <select aria-label="Filter by status" className="input !w-48" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All statuses</option>{statusField.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>}
        <p className="ml-auto self-center text-sm text-stone">{total} total</p>
      </div>
      <div className="mt-5 overflow-x-auto rounded-[28px] bg-white ring-1 ring-ink/5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-ink/10 text-xs uppercase tracking-wider text-stone"><tr>{cfg.columns.map((c) => <th key={c.name} className="px-5 py-4 font-medium">{c.label}</th>)}<th className="px-5 py-4"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody className={loading ? "opacity-50" : ""}>
            {rows.map((r) => (
              <tr key={r.id ?? r.key} className="border-b border-ink/5 last:border-0 hover:bg-mist/40">
                {cfg.columns.map((c) => <td key={c.name} className="px-5 py-3.5 align-middle"><Cell c={c} row={r} /></td>)}
                <td className="whitespace-nowrap px-5 py-3.5 text-right"><button aria-label="Edit" onClick={() => open(r.id)} className="p-2 text-charcoal hover:text-forest"><Edit width={18} height={18} /></button>{cfg.canDelete && <button aria-label="Delete" onClick={() => del(r.id)} className="p-2 text-stone hover:text-red-700"><Trash width={18} height={18} /></button>}</td>
              </tr>))}
            {!loading && rows.length === 0 && <tr><td colSpan={cfg.columns.length + 1} className="px-5 py-14 text-center text-stone">Nothing here yet.</td></tr>}
          </tbody>
        </table>
      </div>
      {pages > 1 && <div className="mt-6 flex items-center justify-center gap-4 text-sm"><button disabled={page <= 1} onClick={() => setPage(page - 1)} className="btn btn-line !py-2">Previous</button>Page {page} of {pages}<button disabled={page >= pages} onClick={() => setPage(page + 1)} className="btn btn-line !py-2">Next</button></div>}

      {edit && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-ink/40" role="dialog" aria-modal="true" aria-label={`${edit.id ? "Edit" : "New"} ${cfg.singular}`}>
          <button className="absolute inset-0 cursor-default" aria-label="Close" onClick={() => setEdit(null)} tabIndex={-1} />
          <div className="relative flex h-full w-full max-w-2xl flex-col bg-paper shadow-2xl">
            <div className="flex items-center justify-between border-b border-ink/10 px-8 py-5"><h2 className="font-display text-2xl">{edit.id ? "Edit" : "New"} {cfg.singular}</h2><button onClick={() => setEdit(null)} aria-label="Close"><Close width={24} height={24} /></button></div>
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {formErr && <div className="mb-5"><Alert>{formErr}</Alert></div>}
              <div className="grid gap-5 sm:grid-cols-2">{fields.map((f) => <FieldInput key={f.name} f={f} value={edit.data[f.name]} error={fe[f.name]} onChange={(v) => setEdit((s) => s && { ...s, data: { ...s.data, [f.name]: v } })} />)}</div>
            </div>
            <div className="flex gap-3 border-t border-ink/10 px-8 py-5"><button onClick={save} disabled={saving} className="btn btn-green">{saving ? "Saving…" : "Save"}</button><button onClick={() => setEdit(null)} className="btn btn-line">Cancel</button></div>
          </div>
        </div>)}
    </div>
  );
}
