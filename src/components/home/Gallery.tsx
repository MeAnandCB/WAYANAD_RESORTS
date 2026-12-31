"use client";
import { useState } from "react";
import MediaGrid, { type MediaItem } from "../MediaGrid";
import { cn } from "@/lib/utils";

export default function Gallery({ groups }: { groups: { label: string; items: MediaItem[] }[] }) {
  const live = groups.filter((g) => g.items.length);
  const seen = new Set<string>();
  const everything = live.flatMap((g) => g.items).filter((m) => !seen.has(m.id) && seen.add(m.id));
  const tabs = live.length > 1 ? [{ label: "All moments", items: everything }, ...live] : live;
  const [i, setI] = useState(0);
  return (
    <>
      {tabs.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {tabs.map((t, k) => <button key={t.label} onClick={() => setI(k)} aria-pressed={k === i} className={cn("btn !px-5 !py-2", k === i ? "btn-dark" : "btn-line")}>{t.label}</button>)}
        </div>
      )}
      <MediaGrid key={i} items={(tabs[i]?.items ?? []).slice(0, 9)} cols="columns-2 lg:columns-3" />
    </>
  );
}
