import CommunitySubmit from "@/components/CommunitySubmit";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/utils";
export const metadata = { title: "Share your photos" };
export default async function Contribute() {
  const user = (await getUser())!;
  const [mine, events] = await Promise.all([
    db.media.findMany({ where: { submitterId: user.id }, orderBy: { createdAt: "desc" }, take: 20 }),
    db.event.findMany({ where: { bookings: { some: { userId: user.id, status: "CONFIRMED" } } }, select: { id: true, title: true } }),
  ]);
  return (
    <div className="space-y-12"><div><p className="eyebrow">Community</p><h1 className="h-display mt-3 text-5xl">Share your trip</h1><p className="mt-4 max-w-xl text-charcoal/70">Photos and short videos from our trips can appear in the community gallery after a quick review.</p></div>
      <CommunitySubmit events={events} />
      {mine.length > 0 && <div><p className="eyebrow mb-4">Your submissions</p><ul className="divide-y divide-ink/10">{mine.map((m) => <li key={m.id} className="flex items-center justify-between py-3 text-sm"><span>{m.caption || (m.type === "VIDEO" ? "Video" : "Photo")} <span className="text-stone">· {fmtDate(m.createdAt)}</span></span><span className={m.status === "APPROVED" ? "text-forest" : m.status === "REJECTED" ? "text-red-700" : "text-stone"}>{m.status.toLowerCase()}</span></li>)}</ul></div>}</div>
  );
}
