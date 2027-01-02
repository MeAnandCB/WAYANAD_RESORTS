import PosterCard from "./PosterCard";
import { fmtDate } from "@/lib/utils";

type E = { id: string; slug: string; title: string; summary: string; coverImage: string; startDate: Date; pricePerPerson: number; available: number; status: string; isComingSoon?: boolean; category: { name: string }; resort?: unknown };

// Pages still pass `index` and `saved`; saving a trip is done from its own page.
export default function EventCard({ event: e, className }: { event: E; index?: number; saved?: boolean; className?: string }) {
  const label = e.isComingSoon ? "Coming soon"
    : e.status === "COMPLETED" ? `Past event · ${fmtDate(e.startDate, { month: "short", year: "numeric" })}`
    : `${fmtDate(e.startDate, { day: "numeric", month: "short" })} · ${e.available > 0 ? e.category.name : "Sold out"}`;
  return <PosterCard href={`/events/${e.slug}`} image={e.coverImage} label={label} title={e.title} text={e.summary} price={e.isComingSoon ? undefined : e.pricePerPerson} className={className} />;
}
