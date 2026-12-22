"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { cn } from "@/lib/utils";

type Opt = { value: string; label: string };
export default function EventFilters({ categories, resorts }: { categories: Opt[]; resorts: Opt[] }) {
  const router = useRouter(); const path = usePathname(); const sp = useSearchParams();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const set = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) v ? p.set(k, v) : p.delete(k);
    start(() => router.replace(`${path}?${p.toString()}`, { scroll: false }));
  };
  const cat = sp.get("category") ?? "";
  const past = sp.get("past") === "1";
  const active = ["q", "category", "resort", "from", "to", "min", "max"].some((k) => sp.get(k));
  return (
    <div className={cn("space-y-6 transition-opacity", pending && "opacity-60")}>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Time">
        {[["Upcoming", null], ["Past events", "1"]].map(([l, v]) => (
          <button key={l} role="tab" aria-selected={(v === "1") === past} onClick={() => set({ past: v })} className={cn("btn !px-5 !py-2", (v === "1") === past ? "btn-dark" : "btn-line")}>{l}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => set({ category: null })} className={cn("btn !px-5 !py-2", !cat ? "btn-green" : "btn-line")}>All</button>
        {categories.map((c) => <button key={c.value} onClick={() => set({ category: c.value })} aria-pressed={cat === c.value} className={cn("btn !px-5 !py-2", cat === c.value ? "btn-green" : "btn-line")}>{c.label}</button>)}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); set({ q: q.trim() || null }); }} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2"><label className="label" htmlFor="f-q">Search</label><input id="f-q" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Trek, lake, yoga…" /></div>
        <div><label className="label" htmlFor="f-resort">Location</label>
          <select id="f-resort" className="input" value={sp.get("resort") ?? ""} onChange={(e) => set({ resort: e.target.value || null })}><option value="">Any resort</option>{resorts.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}</select></div>
        <div><label className="label" htmlFor="f-from">From</label><input id="f-from" type="date" className="input" defaultValue={sp.get("from") ?? ""} onChange={(e) => set({ from: e.target.value || null })} /></div>
        <div><label className="label" htmlFor="f-to">To</label><input id="f-to" type="date" className="input" defaultValue={sp.get("to") ?? ""} onChange={(e) => set({ to: e.target.value || null })} /></div>
        <div><label className="label" htmlFor="f-sort">Sort</label>
          <select id="f-sort" className="input" value={sp.get("sort") ?? ""} onChange={(e) => set({ sort: e.target.value || null })}><option value="">Soonest</option><option value="price-asc">Price: low → high</option><option value="price-desc">Price: high → low</option></select></div>
        <div className="flex items-end gap-3 lg:col-span-3">
          <div className="flex-1"><label className="label" htmlFor="f-min">Min ₹</label><input id="f-min" inputMode="numeric" className="input" defaultValue={sp.get("min") ?? ""} onBlur={(e) => set({ min: e.target.value.replace(/\D/g, "") || null })} placeholder="0" /></div>
          <div className="flex-1"><label className="label" htmlFor="f-max">Max ₹</label><input id="f-max" inputMode="numeric" className="input" defaultValue={sp.get("max") ?? ""} onBlur={(e) => set({ max: e.target.value.replace(/\D/g, "") || null })} placeholder="Any" /></div>
        </div>
        <div className="flex items-end gap-3 lg:col-span-3"><button className="btn btn-dark">Search</button>
          {active && <button type="button" className="link-u text-sm" onClick={() => { setQ(""); start(() => router.replace(path)); }}>Clear filters</button>}</div>
      </form>
    </div>
  );
}
