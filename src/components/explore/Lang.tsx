"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/lib/explore";
import { cn } from "@/lib/utils";

const KEY = "explore-lang";
const Ctx = createContext<[Lang, (l: Lang) => void]>(["ml", () => {}]);
export const useLang = () => useContext(Ctx);

/** Malayalam by default; the visitor's choice is remembered on their device. */
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ml");
  useEffect(() => { try { if (localStorage.getItem(KEY) === "en") setLang("en"); } catch { /* storage blocked */ } }, []);
  const choose = (l: Lang) => { setLang(l); try { localStorage.setItem(KEY, l); } catch { /* storage blocked */ } };
  return (
    <Ctx.Provider value={[lang, choose]}>
      <div lang={lang} className={lang === "ml" ? "font-ml" : undefined}>{children}</div>
      <FloatingSwitch />
    </Ctx.Provider>
  );
}

/** Follows the reader down the page once the switch in the header has scrolled away. */
function FloatingSwitch() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return show ? <LangSwitch className="fixed bottom-5 right-5 z-40 shadow-xl" /> : null;
}

export function LangSwitch({ className }: { className?: string }) {
  const [lang, choose] = useLang();
  return (
    <div role="group" aria-label="ഭാഷ / Language" className={cn("inline-flex rounded-full bg-white p-1 text-sm font-bold text-forest-dark ring-1 ring-forest/15", className)}>
      {([["ml", "മലയാളം"], ["en", "English"]] as const).map(([code, label]) => (
        <button key={code} type="button" lang={code} onClick={() => choose(code)} aria-pressed={lang === code}
          className={cn("rounded-full px-4 py-2 transition", code === "ml" && "font-ml", lang === code ? "bg-forest text-cream" : "hover:bg-forest-tint")}>
          {label}
        </button>
      ))}
    </div>
  );
}
