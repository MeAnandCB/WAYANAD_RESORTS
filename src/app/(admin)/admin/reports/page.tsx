import { requirePageAdmin } from "@/lib/admin-guard";
import { Download } from "@/components/icons";
export const metadata = { title: "Reports" };
const reports = [["bookings", "Bookings", "Every booking with guest, event, amount and status"], ["participants", "Participant manifest", "Names, ages, diet and medical notes — for event day"], ["payments", "Payments & refunds", "Razorpay order/payment IDs, amounts, refunds"], ["events", "Event performance", "Occupancy and revenue potential by event"], ["users", "Guests & staff", "Accounts with marketing opt-in"], ["subscribers", "Newsletter subscribers", "Email list"]];
export default async function Reports() {
  await requirePageAdmin("reports:read");
  return (
    <div><p className="eyebrow">Communication</p><h1 className="h-display mt-2 text-4xl">Reports & exports</h1><p className="mt-3 text-charcoal/70">Excel files, generated live from the database.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">{reports.map(([k, t, d]) => <a key={k} href={`/api/admin/export?type=${k}`} className="mask-soft group flex items-start justify-between gap-4 bg-white p-7 ring-1 ring-ink/5 transition hover:bg-forest-tint"><div><p className="font-display text-2xl">{t}</p><p className="mt-2 text-sm text-charcoal/70">{d}</p></div><Download width={24} height={24} className="mt-1 shrink-0 text-forest" /></a>)}</div></div>
  );
}
