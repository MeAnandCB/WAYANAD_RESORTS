"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
const items = [["Overview", "/account"], ["My bookings", "/account/bookings"], ["Saved", "/account/saved"], ["Share photos", "/account/contribute"], ["Profile & settings", "/account/profile"]];
export default function AccountNav({ name }: { name: string }) {
  const p = usePathname();
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <p className="eyebrow">Signed in as</p><p className="mt-2 font-display text-2xl">{name}</p>
      <nav className="no-scrollbar mt-6 flex gap-2 overflow-x-auto lg:flex-col lg:gap-1" aria-label="Account">
        {items.map(([l, h]) => <Link key={h} href={h} aria-current={p === h ? "page" : undefined} className={cn("whitespace-nowrap rounded-full px-4 py-2.5 text-sm transition", p === h ? "bg-forest text-paper" : "hover:bg-mist")}>{l}</Link>)}
      </nav>
    </aside>
  );
}
