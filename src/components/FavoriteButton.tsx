"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "./icons";
import { cn } from "@/lib/utils";

export default function FavoriteButton({ eventId, saved: initial = false, className }: { eventId: string; saved?: boolean; className?: string }) {
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function toggle(e: React.MouseEvent) {
    e.preventDefault(); e.stopPropagation();
    if (busy) return; setBusy(true);
    const r = await fetch("/api/favorites", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ eventId }) });
    setBusy(false);
    if (r.status === 401) return router.push(`/login?next=${encodeURIComponent(location.pathname)}`);
    if (r.ok) { setSaved((await r.json()).saved); router.refresh(); }
  }
  return (
    <button onClick={toggle} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save event"}
      className={cn("grid h-11 w-11 place-items-center rounded-full bg-paper/90 text-ink backdrop-blur transition hover:scale-110", saved && "text-red-600", className)}>
      <Heart filled={saved} width={19} height={19} />
    </button>
  );
}
