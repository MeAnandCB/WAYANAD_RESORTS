import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getResort } from "@/lib/queries";
import EventCard from "@/components/EventCard";
import MediaGrid from "@/components/MediaGrid";
import GoogleMap from "@/components/GoogleMap";
import { Reveal } from "@/components/ui/motion";
import { Check, Pin } from "@/components/icons";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const r = await getResort((await params).slug); return r ? { title: r.name, description: r.tagline ?? undefined } : {}; }

export default async function ResortPage({ params }: P) {
  const r = await getResort((await params).slug);
  if (!r) notFound();
  const acc = (r.accommodations as { name: string; description: string; sleeps: string; priceFrom: string }[]) ?? [];
  return (
    <article>
      <header className="relative h-[75svh] min-h-[480px] overflow-hidden bg-forest-dark text-paper">
        <Image src={r.coverImage} alt="" fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-14"><p className="eyebrow !text-paper/75 flex items-center gap-2"><Pin width={15} height={15} />{r.location}</p><h1 className="h-display mt-4 text-5xl sm:text-8xl">{r.name}</h1><p className="mt-4 text-lg text-paper/80">{r.tagline}</p></div>
      </header>
      <div className="container-x grid gap-16 py-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-7"><p className="eyebrow">About</p><div className="prose-ww mt-6 text-lg">{r.description.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}</div></Reveal>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9"><p className="eyebrow">Amenities</p><ul className="mt-6 space-y-3">{r.amenities.map((a) => <li key={a} className="flex items-center gap-3 text-sm"><Check width={18} height={18} className="text-forest" />{a}</li>)}</ul>
          <div className="mt-10 rounded-[28px] bg-forest-tint p-6 text-sm"><p className="font-medium text-forest-dark">Approved partner</p><p className="mt-1 text-charcoal/75">Our events here run under a signed agreement and written permission.</p></div></Reveal>
      </div>
      {acc.length > 0 && <section className="bg-mist/60 py-24"><div className="container-x"><p className="eyebrow">Accommodation</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{acc.map((a) => <div key={a.name} className="mask-soft bg-white p-8"><h3 className="font-display text-2xl">{a.name}</h3><p className="mt-2 text-sm text-charcoal/70">{a.description}</p><p className="mt-6 flex justify-between border-t border-ink/10 pt-4 text-sm"><span>Sleeps {a.sleeps}</span><span>from ₹{a.priceFrom}</span></p></div>)}</div>
        <p className="mt-6 text-xs text-stone">Accommodation is included in event pricing. Rates shown are for independent stays — contact the resort directly.</p></div></section>}
      {r.media.length > 0 && <section className="container-x py-24"><p className="eyebrow mb-10">Gallery</p><MediaGrid items={r.media.map((m) => ({ id: m.id, type: m.type, url: m.url, thumbnailUrl: m.thumbnailUrl, caption: m.caption }))} /></section>}
      <section className="container-x py-12"><p className="eyebrow mb-8">Upcoming here</p>
        {r.events.length === 0 ? <p className="text-charcoal/65">No dates scheduled yet — subscribe to our newsletter to hear first.</p>
          : <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{r.events.map((e, i) => <EventCard key={e.id} index={i} event={{ ...e, available: Math.max(0, e.maxParticipants - e.bookedSlots), resort: { name: r.name, location: r.location } }} className="md:!mt-0" />)}</div>}</section>
      <section className="container-x grid gap-12 py-24 lg:grid-cols-2">
        <div><p className="eyebrow">Find us</p><h2 className="h-display mt-4 text-4xl">Getting here</h2><p className="mt-4 text-charcoal/75">{r.address ?? r.location}</p>
          <dl className="mt-8 space-y-3 text-sm">{r.contactName && <div className="flex gap-4"><dt className="w-20 text-stone">Contact</dt><dd>{r.contactName}</dd></div>}{r.contactPhone && <div className="flex gap-4"><dt className="w-20 text-stone">Phone</dt><dd><a className="link-u" href={`tel:${r.contactPhone.replace(/\s/g, "")}`}>{r.contactPhone}</a></dd></div>}{r.contactEmail && <div className="flex gap-4"><dt className="w-20 text-stone">Email</dt><dd><a className="link-u" href={`mailto:${r.contactEmail}`}>{r.contactEmail}</a></dd></div>}{r.website && <div className="flex gap-4"><dt className="w-20 text-stone">Web</dt><dd><a className="link-u" target="_blank" rel="noopener noreferrer" href={r.website}>{r.website}</a></dd></div>}</dl></div>
        <GoogleMap lat={r.latitude} lng={r.longitude} query={r.mapQuery} title={r.name} />
      </section>
    </article>
  );
}
