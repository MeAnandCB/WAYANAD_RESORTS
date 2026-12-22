import Link from "next/link";
import MediaGrid from "@/components/MediaGrid";
import { Reveal } from "@/components/ui/motion";
import { highlights, videos } from "@/lib/queries";
import Image from "next/image";
import { fmtDate } from "@/lib/utils";
export const metadata = { title: "Videos & experiences" };
export default async function Videos() {
  const [v, past] = await Promise.all([videos(), highlights()]);
  return (
    <div className="container-x pb-10 pt-36">
      <Reveal><p className="eyebrow">Films</p><h1 className="h-display mt-4 max-w-3xl text-5xl sm:text-7xl">See it before <em className="text-forest">you feel it.</em></h1></Reveal>
      <div className="mt-16"><MediaGrid cols="columns-1 md:columns-2" organic={false} items={v.map((m) => ({ id: m.id, type: m.type, url: m.url, thumbnailUrl: m.thumbnailUrl, caption: m.caption ?? m.event?.title }))} /></div>
      {past.length > 0 && <section className="mt-28"><p className="eyebrow mb-8">Previous events</p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{past.map((e) => (
          <Link key={e.id} href={`/events/${e.slug}`} className="group block"><div className="relative aspect-[4/3] overflow-hidden mask-soft"><Image src={e.coverImage} alt="" fill sizes="33vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" /></div>
            <p className="mt-4 font-display text-2xl">{e.title}</p><p className="text-sm text-stone">{e.resort.name} · {fmtDate(e.startDate, { month: "long", year: "numeric" })}</p></Link>))}</div></section>}
    </div>
  );
}
