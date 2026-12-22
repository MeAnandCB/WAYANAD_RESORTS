import ResolveButton from "@/components/admin/ResolveButton";
import { requirePageAdmin } from "@/lib/admin-guard";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/utils";
export const metadata = { title: "Enquiries" };
export default async function Messages() {
  await requirePageAdmin("notifications:write");
  const rows = await db.contactMessage.findMany({ orderBy: [{ isResolved: "asc" }, { createdAt: "desc" }], take: 100 });
  return (
    <div><p className="eyebrow">Communication</p><h1 className="h-display mt-2 text-4xl">Enquiries</h1>
      <ul className="mt-8 space-y-4">{rows.map((m) => (
        <li key={m.id} className={`rounded-[28px] bg-white p-6 ring-1 ring-ink/5 ${m.isResolved ? "opacity-60" : ""}`}>
          <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-medium">{m.name} <span className="font-normal text-stone">· {fmtDate(m.createdAt, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</span></p><p className="text-sm"><a className="link-u" href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject ?? "Your enquiry")}`}>{m.email}</a>{m.phone && ` · ${m.phone}`}</p></div><ResolveButton id={m.id} resolved={m.isResolved} /></div>
          {m.subject && <p className="mt-3 font-display text-xl">{m.subject}</p>}<p className="mt-2 whitespace-pre-wrap text-sm text-charcoal/80">{m.message}</p></li>))}{rows.length === 0 && <li className="py-14 text-center text-stone">No enquiries yet.</li>}</ul></div>
  );
}
