"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Close, Menu } from "../icons";
import Logo from "../Logo";

export type NavItem = { label: string; href: string; badge?: number };
export default function AdminNav({ groups, name, role }: { groups: { title: string; items: NavItem[] }[]; name: string; role: string }) {
  const p = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  const out = async () => { await fetch("/api/auth/logout", { method: "POST" }); router.push("/login"); router.refresh(); };
  const nav = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="block"><Logo className="h-20 w-fit" /><span className="mt-2 block text-[10px] font-sans uppercase tracking-wider2 text-forest">Studio</span></Link>
      <nav className="mt-8 flex-1 space-y-7 overflow-y-auto pr-2" aria-label="Admin">
        {groups.map((g) => (
          <div key={g.title}><p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider2 text-stone">{g.title}</p>
            {g.items.map((i) => { const active = i.href === "/admin" ? p === "/admin" : p.startsWith(i.href);
              return <Link key={i.href} href={i.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={cn("flex items-center justify-between rounded-full px-4 py-2 text-sm transition", active ? "bg-forest text-paper" : "text-charcoal hover:bg-mist")}>{i.label}{!!i.badge && <span className={cn("rounded-full px-2 py-0.5 text-[11px]", active ? "bg-paper/20" : "bg-forest text-paper")}>{i.badge}</span>}</Link>; })}
          </div>))}
      </nav>
      <div className="mt-6 border-t border-ink/10 pt-5 text-sm"><p className="font-medium">{name}</p><p className="text-xs text-stone">{role}</p><div className="mt-3 flex gap-4 text-xs"><Link className="link-u" href="/" target="_blank">View site ↗</Link><button className="link-u" onClick={out}>Sign out</button></div></div>
    </div>
  );
  return (
    <>
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-ink/10 bg-paper/90 px-5 py-3 backdrop-blur lg:hidden"><span className="flex items-center gap-3"><Logo className="h-10" /><span className="font-display text-xl">Studio</span></span><button onClick={() => setOpen(true)} aria-label="Open menu"><Menu width={24} height={24} /></button></div>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-ink/10 p-6 lg:block">{nav}</aside>
      {open && <div className="fixed inset-0 z-50 flex lg:hidden"><div className="w-72 bg-paper p-6">{nav}</div><button className="flex-1 bg-ink/40" onClick={() => setOpen(false)} aria-label="Close menu"><Close className="m-4 text-paper" /></button></div>}
    </>
  );
}
