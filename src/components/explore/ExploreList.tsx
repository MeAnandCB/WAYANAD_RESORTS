"use client";
import Image from "next/image";
import { useState } from "react";
import { categories, places, type Category } from "@/lib/explore";
import { cn } from "@/lib/utils";
import { LangSwitch, useLang } from "./Lang";
import PlaceCard from "./PlaceCard";

const words = {
  ml: { eyebrow: "വയനാടിനെ അറിയാം", title: "വയനാട് കാണാം", intro: "മലകളും കാടും വെള്ളച്ചാട്ടങ്ങളും നൂറ്റാണ്ടുകൾ പഴക്കമുള്ള കഥകളും. ഓരോ ഇടത്തിന്റെയും പ്രത്യേകതയും പിന്നിലെ കഥയും അറിഞ്ഞ് യാത്ര തുടങ്ങാം.", search: "സ്ഥലം തിരയുക…", all: "എല്ലാം", count: "സ്ഥലങ്ങൾ", none: "അങ്ങനെയൊരു സ്ഥലം കണ്ടെത്താനായില്ല.", note: "പ്രവേശന സമയവും അനുമതിയും കാലാവസ്ഥയനുസരിച്ച് മാറാം. പുറപ്പെടും മുമ്പ് വനം വകുപ്പിലോ വയനാട് ഡി.ടി.പി.സി.യിലോ അന്വേഷിച്ച് ഉറപ്പാക്കുക." },
  en: { eyebrow: "Get to know Wayanad", title: "Explore Wayanad", intro: "Hills, forests, waterfalls and stories centuries old. Learn what makes each place special, and the story behind it, before you set out.", search: "Search places…", all: "All", count: "places", none: "No place matches that.", note: "Opening hours and permits change with the season and weather. Check with the Forest Department or Wayanad DTPC before you travel." },
};

export default function ExploreList() {
  const [lang] = useLang();
  const [cat, setCat] = useState<Category | "all">("all");
  const [q, setQ] = useState("");
  const t = words[lang];
  const term = q.trim().toLowerCase();
  // Search both languages, so typing either one finds the place.
  const list = places.filter((p) => (cat === "all" || p.category === cat) && (!term || [p.name, p.near, p.tagline].some((x) => `${x.ml} ${x.en}`.toLowerCase().includes(term))));

  return (
    <div className="-mb-32 bg-cream pb-24">
      <header className="relative overflow-hidden bg-forest-dark text-cream">
        <Image src="/images/explore/chembra-peak-1.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/30 to-forest-dark/90" />
        <div className="container-x relative pb-16 pt-36">
          <p className="font-bold text-sun">{t.eyebrow}</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-[1.3] sm:text-7xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/90">{t.intro}</p>
          <LangSwitch className="mt-8" />
        </div>
      </header>

      <div className="container-x pt-10">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} className="input max-w-md !rounded-full" />
        <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {(["all", ...Object.keys(categories)] as (Category | "all")[]).map((k) => (
            <button key={k} type="button" onClick={() => setCat(k)} aria-pressed={cat === k}
              className={cn("shrink-0 rounded-full px-5 py-2 text-sm font-bold transition", cat === k ? "bg-forest text-cream" : "bg-white text-forest-dark ring-1 ring-forest/15 hover:bg-forest-tint")}>
              {k === "all" ? t.all : categories[k][lang]}
            </button>
          ))}
        </div>
        <p className="mt-6 text-sm text-stone" aria-live="polite">{list.length} {t.count}</p>
        {list.length ? (
          <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <li key={p.slug}><PlaceCard place={p} lang={lang} /></li>)}</ul>
        ) : <p className="mt-10 text-lg">{t.none}</p>}
        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-charcoal/70">{t.note}</p>
      </div>
    </div>
  );
}
