import { Reveal } from "@/components/ui/motion";
import PosterCard from "@/components/PosterCard";
import { listResorts } from "@/lib/queries";
export const metadata = { title: "Camp sites & stays" };
export default async function Resorts() {
  const resorts = await listResorts();
  return (
    <div className="container-x pb-10 pt-36">
      <Reveal><p className="eyebrow">Base camps</p><h1 className="h-display mt-4 max-w-3xl text-5xl sm:text-7xl">Camp sites &amp; stays we've <em className="text-forest">earned the right</em> to host on.</h1><p className="mt-6 max-w-xl text-charcoal/70">Every camp site below holds an approved partnership and written permission for our camps and treks.</p></Reveal>
      <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {resorts.map((r, i) => (
          <Reveal key={r.id} delay={(i % 3) * 0.08} className="h-full">
            <PosterCard href={`/resorts/${r.slug}`} image={r.coverImage} label={r.location} title={r.name} text={r.tagline} />
          </Reveal>))}
      </div>
    </div>
  );
}
