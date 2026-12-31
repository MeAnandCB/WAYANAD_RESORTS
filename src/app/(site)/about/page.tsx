import { ParallaxImage, Reveal } from "@/components/ui/motion";
import { getContent } from "@/lib/content";
export const metadata = { title: "About us" };
export default async function About() {
  const a = await getContent("about.story");
  return (
    <>
      <section className="container-x grid items-end gap-12 pb-24 pt-36 lg:grid-cols-12">
        <div className="lg:col-span-7"><Reveal><p className="eyebrow">About us</p><h1 className="h-display mt-4 text-5xl sm:text-7xl">{a.headline}</h1></Reveal></div>
        <ParallaxImage src={a.image} alt="" className="mask-arch aspect-[3/4] lg:col-span-4 lg:col-start-9" priority />
      </section>
      <section className="container-x grid gap-12 pb-28 lg:grid-cols-12">
        <div className="prose-ww lg:col-span-6 lg:col-start-2 text-lg">{String(a.story).split("\n\n").map((p, i) => <Reveal key={i}><p>{p}</p></Reveal>)}</div>
      </section>
      <section className="bg-forest-dark py-24 text-paper"><div className="container-x grid gap-10 lg:grid-cols-12"><Reveal className="lg:col-span-4"><p className="eyebrow !text-paper/60">Our first program</p></Reveal><Reveal delay={0.1} className="lg:col-span-8"><p className="h-display text-3xl sm:text-5xl">{a.promise}</p></Reveal></div></section>
    </>
  );
}
