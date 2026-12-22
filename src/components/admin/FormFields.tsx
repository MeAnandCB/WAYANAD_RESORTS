"use client";
import { useEffect, useState } from "react";
import type { Field } from "@/lib/admin-config";
import Uploader from "../Uploader";
import { Plus, Trash } from "../icons";
import { cn } from "@/lib/utils";

type Opt = { value: string; label: string };
const relCache = new Map<string, Opt[]>();
function useOptions(rel?: string) {
  const [o, setO] = useState<Opt[]>(rel ? relCache.get(rel) ?? [] : []);
  useEffect(() => { if (!rel || relCache.has(rel)) return; fetch(`/api/admin/options/${rel}`).then((r) => r.json()).then((j) => { relCache.set(rel, j.options ?? []); setO(j.options ?? []); }); }, [rel]);
  return o;
}

export const toLocalInput = (v?: string | null) => { if (!v) return ""; const d = new Date(v); const p = (n: number) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };

function Tags({ value, onChange, id }: { value: string[]; onChange: (v: string[]) => void; id: string }) {
  const [t, setT] = useState("");
  const add = () => { const x = t.trim(); if (x && !value.includes(x)) onChange([...value, x]); setT(""); };
  return (
    <div className="input flex flex-wrap items-center gap-2 !py-2">
      {value.map((x) => <span key={x} className="flex items-center gap-1 rounded-full bg-forest-tint px-3 py-1 text-xs text-forest-dark">{x}<button type="button" aria-label={`Remove ${x}`} onClick={() => onChange(value.filter((y) => y !== x))}>×</button></span>)}
      <input id={id} value={t} onChange={(e) => setT(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } if (e.key === "Backspace" && !t && value.length) onChange(value.slice(0, -1)); }} onBlur={add} className="min-w-[120px] flex-1 bg-transparent text-sm outline-none" placeholder="Type and press Enter" />
    </div>
  );
}

export function FieldInput({ f, value, onChange, error }: { f: Field; value: any; onChange: (v: any) => void; error?: string }) {
  const options = useOptions(f.type === "relation" ? f.relation : undefined);
  const id = `f-${f.name}`;
  let input: React.ReactNode;
  switch (f.type) {
    case "textarea": input = <textarea id={id} rows={5} className="input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />; break;
    case "number": input = <input id={id} type="number" step="any" className="input" value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))} />; break;
    case "datetime": input = <input id={id} type="datetime-local" className="input" value={toLocalInput(value)} onChange={(e) => onChange(e.target.value ? new Date(e.target.value).toISOString() : "")} />; break;
    case "password": input = <input id={id} type="password" autoComplete="new-password" className="input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />; break;
    case "bool": input = <label className="flex items-center gap-3 py-3 text-sm"><input id={id} type="checkbox" className="h-4 w-4 accent-forest" checked={!!value} onChange={(e) => onChange(e.target.checked)} />{f.label}</label>; break;
    case "tags": input = <Tags id={id} value={value ?? []} onChange={onChange} />; break;
    case "select": input = <select id={id} className="input" value={value ?? ""} onChange={(e) => onChange(e.target.value)}><option value="">—</option>{f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>; break;
    case "relation": input = <select id={id} className="input" value={value ?? ""} onChange={(e) => onChange(e.target.value)}><option value="">—</option>{options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>; break;
    case "image": input = (
      <div className="space-y-2"><input id={id} className="input" placeholder="https://… or upload" value={value ?? ""} onChange={(e) => onChange(e.target.value)} /><Uploader value={value} onChange={(u) => onChange(u.url)} label="Upload file" /></div>); break;
    case "list": {
      const rows: Record<string, string>[] = value ?? [];
      input = (
        <div className="space-y-3">
          {rows.map((r, i) => (
            <div key={i} className="grid gap-2 rounded-2xl bg-mist/60 p-3 sm:grid-cols-[repeat(auto-fit,minmax(130px,1fr))_auto]">
              {f.sub!.map((s) => <input key={s.name} aria-label={s.label} placeholder={s.label} className="input !py-2" value={r[s.name] ?? ""} onChange={(e) => onChange(rows.map((x, j) => (j === i ? { ...x, [s.name]: e.target.value } : x)))} />)}
              <button type="button" aria-label="Remove row" className="px-2 text-stone hover:text-red-700" onClick={() => onChange(rows.filter((_, j) => j !== i))}><Trash width={18} height={18} /></button>
            </div>))}
          <button type="button" className="btn btn-line !px-4 !py-2" onClick={() => onChange([...rows, Object.fromEntries(f.sub!.map((s) => [s.name, ""]))])}><Plus width={16} height={16} />Add {f.label.toLowerCase().replace(/s$/, "")}</button>
        </div>); break; }
    default: input = <input id={id} className="input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
  }
  return (
    <div className={cn(!f.half && "sm:col-span-2")}>
      {f.type !== "bool" && <label htmlFor={id} className="label">{f.label}{f.required && " *"}</label>}
      {input}
      {f.help && <p className="mt-1 text-xs text-stone">{f.help}</p>}
      {error && <p role="alert" className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}
