import Link from "next/link";
import PlaceCard from "@/components/explore/PlaceCard";
import { Arrow } from "@/components/icons";
import { places } from "@/lib/explore";

const featured = ["chembra-peak", "edakkal-caves", "banasura-sagar", "chain-tree"].map((s) => places.find((p) => p.slug === s)!);

export default function ExploreTeaser() {
  return (
    <section id="explore" className="container-x scroll-mt-20 py-24 lg:py-32">
      <div lang="ml" className="font-ml">
        <p className="font-bold text-ember">വയനാടിനെ അറിയാം</p>
        <h2 className="mt-3 text-4xl font-extrabold leading-snug text-forest-dark sm:text-6xl">വയനാട് കാണാം</h2>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-charcoal/80">ഓരോ ഇടത്തിനുമുണ്ട് ഒരു പ്രത്യേകത, പറയാൻ ഒരു കഥ.</p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map((p) => <li key={p.slug}><PlaceCard place={p} lang="ml" /></li>)}</ul>
        <Link href="/explore" className="btn btn-green mt-10">എല്ലാ സ്ഥലങ്ങളും കാണാം <Arrow width={18} height={18} /></Link>
      </div>
    </section>
  );
}
