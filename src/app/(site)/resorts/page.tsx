import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/motion";
import { listResorts } from "@/lib/queries";
import { Pin, Arrow } from "@/components/icons";
export const metadata = { title: "Camp sites & stays" };
const masks = ["mask-leaf", "mask-arch", "mask-soft", "mask-blob"];
export default async function Resorts() {
  const resorts = await listResorts();
  return (
    <div className="container-x pb-10 pt-36">
      <Reveal><p className="eyebrow">Base camps</p><h1 className="h-display mt-4 max-w-3xl text-5xl sm:text-7xl">Camp sites &amp; stays we've <em className="text-forest">earned the right</em> to host on.</h1><p className="mt-6 max-w-xl text-charcoal/70">Every camp site below holds an approved partnership and written permission for our camps and treks.</p></Reveal>
      <div className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {resorts.map((r, i) => (
          <Reveal key={r.id} delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-24" : ""}>
            <Link href={`/resorts/${r.slug}`} className="group block">
              <div className={`relative aspect-[5/4] overflow-hidden ${masks[i % 4]}`}><Image src={r.coverImage} alt={r.name} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" /></div>
              <div className="mt-6 flex items-start justify-between gap-6 px-2"><div><h2 className="font-display text-3xl font-light">{r.name}</h2><p className="mt-1 flex items-center gap-1.5 text-sm text-charcoal/65"><Pin width={15} height={15} />{r.location}</p><p className="mt-3 max-w-sm text-sm text-charcoal/75">{r.tagline}</p></div>
                <div className="text-right text-xs text-charcoal/60"><p>{r._count.events} upcoming</p><Arrow width={22} height={22} className="ml-auto mt-3 text-forest transition-transform group-hover:translate-x-1" /></div></div>
            </Link>
          </Reveal>))}
      </div>
    </div>
  );
}
