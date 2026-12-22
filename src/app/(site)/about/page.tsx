import Link from "next/link";
import { ParallaxImage, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { getContent } from "@/lib/content";
import { listResorts } from "@/lib/queries";
export const metadata = { title: "About us" };
export default async function About() {
  const [a, resorts] = await Promise.all([getContent("about.story"), listResorts()]);
  return (
    <>
      <section className="container-x grid items-end gap-12 pb-24 pt-36 lg:grid-cols-12">
        <div className="lg:col-span-7"><Reveal><p className="eyebrow">About us</p><h1 className="h-display mt-4 text-5xl sm:text-7xl">{a.headline}</h1></Reveal></div>
        <ParallaxImage src={a.image} alt="" className="mask-arch aspect-[3/4] lg:col-span-4 lg:col-start-9" priority />
      </section>
      <section className="container-x grid gap-12 pb-28 lg:grid-cols-12">
        <div className="prose-ww lg:col-span-6 lg:col-start-2 text-lg">{String(a.story).split("\n\n").map((p, i) => <Reveal key={i}><p>{p}</p></Reveal>)}</div>
      </section>
      <section className="bg-forest-dark py-24 text-paper"><div className="container-x grid gap-10 lg:grid-cols-12"><Reveal className="lg:col-span-4"><p className="eyebrow !text-paper/60">Our promise</p></Reveal><Reveal delay={0.1} className="lg:col-span-8"><p className="h-display text-3xl sm:text-5xl">{a.promise}</p></Reveal></div></section>
      <section className="container-x py-28">
        <Stagger className="grid gap-10 text-sm sm:grid-cols-3">
          {[["Permitted", "Every resort partner signs an agreement and grants written permission for our events before they are ever listed."], ["Hosted by us", "Our own team plans and runs each experience — you're never handed off to a third party."], ["Small groups", "Capacity is capped per event so the wild stays wild, and the host knows your name."]].map(([t, d]) => (
            <StaggerItem key={t}><p className="font-display text-3xl">{t}</p><p className="mt-3 leading-relaxed text-charcoal/75">{d}</p></StaggerItem>))}
        </Stagger>
        <div className="mt-20"><p className="eyebrow">Partner resorts · {resorts.length}</p><div className="mt-5 flex flex-wrap gap-3">{resorts.map((r) => <Link key={r.id} href={`/resorts/${r.slug}`} className="btn btn-line">{r.name}</Link>)}</div></div>
      </section>
    </>
  );
}
