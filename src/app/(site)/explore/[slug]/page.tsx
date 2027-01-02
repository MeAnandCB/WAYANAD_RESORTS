import { notFound } from "next/navigation";
import PlaceDetail from "@/components/explore/PlaceDetail";
import { places } from "@/lib/explore";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => { const { slug } = await params; return places.find((p) => p.slug === slug); };

export async function generateMetadata(props: Props) {
  const p = await find(props);
  if (!p) return {};
  return { title: `${p.name.ml} · ${p.name.en}`, description: `${p.tagline.ml}. ${p.tagline.en}.`, openGraph: { images: p.images.slice(0, 1).map((i) => i.src) } };
}

export default async function PlacePage(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  return <PlaceDetail key={p.slug} place={p} />;
}
