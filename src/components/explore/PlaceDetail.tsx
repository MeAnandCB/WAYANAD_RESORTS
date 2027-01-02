"use client";
import Image from "next/image";
import Link from "next/link";
import { places, categories, type Place } from "@/lib/explore";
import { Arrow } from "@/components/icons";
import { LangSwitch, useLang } from "./Lang";
import PlaceCard from "./PlaceCard";

const words = {
  ml: { back: "എല്ലാ സ്ഥലങ്ങളും", special: "പ്രത്യേകത", story: "പിന്നിലെ കഥ", legend: "നാട്ടിൽ പറഞ്ഞുകേൾക്കുന്ന ഐതിഹ്യം", photos: "ചിത്രങ്ങൾ", tip: "പോകുംമുമ്പ് അറിയാൻ", near: "അടുത്തുള്ള പട്ടണം", map: "ഗൂഗിൾ മാപ്പിൽ കാണാം", check: "സമയവും പ്രവേശനവും മാറാം. പുറപ്പെടും മുമ്പ് ഉറപ്പാക്കുക.", more: "ഇനിയും കാണാൻ", credit: "ചിത്രത്തിന് കടപ്പാട്", join: "ഞങ്ങളോടൊപ്പം വയനാട്ടിൽ കൂടാം" },
  en: { back: "All places", special: "What makes it special", story: "The story behind it", legend: "A legend, as it is told locally", photos: "Photos", tip: "Before you go", near: "Nearest town", map: "Open in Google Maps", check: "Timings and entry can change. Check before you set out.", more: "More to see", credit: "Photo credits", join: "Join us in Wayanad" },
};

export default function PlaceDetail({ place: p }: { place: Place }) {
  const [lang] = useLang();
  const t = words[lang];
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name.en}, Wayanad, Kerala`)}`;
  const more = [...places.filter((x) => x.slug !== p.slug && x.category === p.category), ...places.filter((x) => x.category !== p.category)].slice(0, 3);

  return (
    <article className="-mb-32 bg-cream pb-24">
      <header className="relative flex min-h-[70svh] items-end overflow-hidden bg-forest-dark text-cream">
        {p.images[0] && <Image src={p.images[0].src} alt={p.name[lang]} fill priority sizes="100vw" quality={85} className="object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/60 via-forest-dark/10 to-forest-dark/90" />
        <div className="container-x relative pb-12 pt-32">
          <Link href="/explore" className="inline-flex items-center gap-2 text-sm font-bold text-cream/90 hover:text-sun"><Arrow width={16} height={16} className="rotate-180" />{t.back}</Link>
          <p className="mt-6 block w-fit rounded-full bg-sun px-4 py-1 text-sm font-bold text-forest-dark">{categories[p.category][lang]}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.3] sm:text-6xl lg:text-7xl">{p.name[lang]}</h1>
          <p className="mt-3 max-w-2xl text-lg text-cream/90 sm:text-xl">{p.tagline[lang]}</p>
          <LangSwitch className="mt-7" />
        </div>
      </header>

      <div className="container-x grid gap-8 pt-12 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <section className="rounded-[28px] bg-white p-7 ring-1 ring-forest/10 sm:p-10">
            <h2 className="text-2xl font-extrabold text-forest">{t.special}</h2>
            <p className="mt-4 text-lg leading-[1.9]">{p.speciality[lang]}</p>
          </section>
          {p.story && (
            <section className="rounded-[28px] bg-forest-dark p-7 text-cream sm:p-10">
              <h2 className="text-2xl font-extrabold text-sun">{t.story}</h2>
              {p.legend && <p className="mt-2 text-sm text-cream/70">{t.legend}</p>}
              <p className="mt-4 text-lg leading-[1.9]">{p.story[lang]}</p>
            </section>
          )}
        </div>
        <aside className="h-fit rounded-[28px] bg-white p-7 ring-1 ring-forest/10 lg:sticky lg:top-24">
          <h2 className="text-xl font-extrabold text-forest">{t.tip}</h2>
          <p className="mt-3 leading-relaxed">{p.tip[lang]}</p>
          <p className="mt-5 text-sm text-stone">{t.near}</p>
          <p className="font-bold">{p.near[lang]}</p>
          <a href={map} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-6 w-full">{t.map}</a>
          <Link href="/events" className="btn btn-line mt-3 w-full">{t.join}</Link>
          <p className="mt-4 text-xs leading-relaxed text-stone">{t.check}</p>
        </aside>
      </div>

      {p.images.length > 0 && (
        <section className="container-x pt-16">
          <h2 className="text-3xl font-extrabold text-forest-dark">{t.photos}</h2>
          <div className={`mt-6 grid gap-4 ${p.images.length > 2 ? "sm:grid-cols-3" : p.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {p.images.map((img, i) => (
              <a key={img.src} href={img.src} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-mist">
                <Image src={img.src} alt={`${p.name[lang]} ${i + 1}`} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
              </a>
            ))}
          </div>
          {/* Attribution required by the photo licences. Photos are resized, and cropped to fit the frames. */}
          {p.images.some((img) => img.source) && <p lang="en" className="mt-3 text-xs leading-relaxed text-stone">
            {t.credit}:{" "}
            {p.images.filter((img) => img.source).map((img, i) => (
              <span key={img.src}>{i > 0 && " · "}<a href={img.source} target="_blank" rel="noopener noreferrer" className="underline">{img.author}, {img.license}</a></span>
            ))}
            {" "}(Wikimedia Commons)
          </p>}
        </section>
      )}

      <section className="container-x pt-20">
        <h2 className="text-3xl font-extrabold text-forest-dark">{t.more}</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{more.map((x) => <li key={x.slug}><PlaceCard place={x} lang={lang} /></li>)}</ul>
      </section>
    </article>
  );
}
