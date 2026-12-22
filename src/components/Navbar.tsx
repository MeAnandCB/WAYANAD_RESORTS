"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { Close, Menu } from "./icons";
import { cn } from "@/lib/utils";

const links = [["Camps & Treks", "/events"], ["Camp Sites", "/resorts"], ["Community", "/community"], ["Films", "/videos"], ["About", "/about"], ["Contact", "/contact"]];

export default function Navbar({ user }: { user: { name: string; isStaff: boolean } | null }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 240 && y > prev && !open);
  });
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const overHero = (path === "/" || /^\/(events|resorts)\/[^/]+$/.test(path)) && !scrolled;
  const logout = async () => { await fetch("/api/auth/logout", { method: "POST" }); router.push("/"); router.refresh(); };

  return (
    <>
      <motion.header animate={{ y: hidden ? "-100%" : 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500", scrolled ? "bg-paper/85 backdrop-blur-md border-b border-ink/5" : "bg-transparent", overHero ? "text-paper" : "text-ink")}>
        <div className="container-x flex h-20 items-center justify-between">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="Wayanad Wild home">
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" className="transition-transform duration-700 group-hover:rotate-[24deg]"><path d="M16 3c6 5 9 9.5 9 14a9 9 0 0 1-18 0c0-4.500 3-9 9-14Z" stroke="currentColor" strokeWidth="1.4" /><path d="M16 29V12M16 20l5-4M16 24l-5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
            <span className="font-display text-xl tracking-tight">Wayanad <em className="font-light">Wild</em></span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm lg:flex" aria-label="Main">
            {links.map(([l, h]) => <Link key={h} href={h} className={cn("link-u", path.startsWith(h) && "after:scale-x-100")}>{l}</Link>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <>
                <Link href={user.isStaff ? "/admin" : "/account"} className="link-u text-sm">{user.isStaff ? "Admin" : "My trips"}</Link>
                {user.isStaff && <Link href="/account" className="link-u text-sm">Account</Link>}
                <button onClick={logout} className="text-sm opacity-70 hover:opacity-100">Sign out</button>
              </>
            ) : <Link href="/login" className="link-u text-sm">Sign in</Link>}
            <Link href="/events" className={cn("btn !py-2.5", overHero ? "btn-light" : "btn-dark")}>Book a trip</Link>
          </div>
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu width={26} height={26} /></button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "circle(0% at 92% 4%)" }} animate={{ clipPath: "circle(150% at 92% 4%)" }} exit={{ clipPath: "circle(0% at 92% 4%)" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-forest-dark px-8 pb-10 pt-6 text-paper" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="flex justify-end"><button onClick={() => setOpen(false)} aria-label="Close menu"><Close width={28} height={28} /></button></div>
            <nav className="mt-6 flex flex-1 flex-col justify-center gap-2">
              {[["Home", "/"], ...links].map(([l, h], i) => (
                <motion.div key={h} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <Link href={h} className="font-display text-4xl font-light">{l}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex items-center gap-5 text-sm">
              {user ? <><Link href={user.isStaff ? "/admin" : "/account"}>{user.isStaff ? "Admin" : "My trips"}</Link><button onClick={logout}>Sign out</button></> : <><Link href="/login">Sign in</Link><Link href="/register">Create account</Link></>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
