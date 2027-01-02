import Image from "next/image";
import Link from "next/link";
import { categories, type Lang, type Place } from "@/lib/explore";
import { Arrow } from "@/components/icons";
import NoPhoto from "./NoPhoto";

export default function PlaceCard({ place: p, lang }: { place: Place; lang: Lang }) {
  return (
    <Link href={`/explore/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-forest/10 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
      <span className="relative block aspect-[4/3] overflow-hidden bg-mist">
        {p.images[0]
          ? <Image src={p.images[0].src} alt={p.name[lang]} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
          : <NoPhoto lang={lang} />}
        <span className="absolute left-4 top-4 rounded-full bg-sun px-3 py-1 text-xs font-bold text-forest-dark">{categories[p.category][lang]}</span>
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold text-ember">{p.near[lang]}</span>
        <span className="mt-1 text-2xl font-bold leading-snug text-forest-dark">{p.name[lang]}</span>
        <span className="mt-2 flex-1 leading-relaxed text-charcoal/80">{p.tagline[lang]}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest">{lang === "ml" ? "കൂടുതൽ അറിയാം" : "See more"}<Arrow width={16} height={16} className="transition-transform group-hover:translate-x-1" /></span>
      </span>
    </Link>
  );
}
