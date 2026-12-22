import Link from "next/link";
import MediaGrid from "@/components/MediaGrid";
import { Reveal } from "@/components/ui/motion";
import { communityMedia } from "@/lib/queries";
export const metadata = { title: "Community gallery" };
export default async function Community() {
  const items = await communityMedia(120);
  return (
    <div className="container-x pb-10 pt-36">
      <div className="mb-16 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <Reveal><p className="eyebrow">Community</p><h1 className="h-display mt-4 max-w-2xl text-5xl sm:text-7xl">Moments from <em className="text-forest">the trail.</em></h1></Reveal>
        <Reveal delay={0.1}><Link href="/account/contribute" className="btn btn-dark">Share your photos</Link></Reveal>
      </div>
      <MediaGrid items={items.map((m) => ({ id: m.id, type: m.type, url: m.url, thumbnailUrl: m.thumbnailUrl, caption: m.caption, by: m.submitter?.name }))} />
    </div>
  );
}
