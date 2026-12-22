import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import { can, getUser, isStaff } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata = { title: { default: "Studio", template: "%s · Studio" }, robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const u = await getUser();
  if (!u) redirect("/login?next=/admin");
  if (!isStaff(u)) redirect("/account");
  const [pc, pr, pm, msg] = await Promise.all([
    db.booking.count({ where: { status: "CANCELLATION_REQUESTED" } }), db.review.count({ where: { status: "PENDING" } }),
    db.media.count({ where: { status: "PENDING" } }), db.contactMessage.count({ where: { isResolved: false } }),
  ]);
  const all = [
    { title: "Overview", items: [["Analytics", "/admin", "events:write"]] },
    { title: "Catalogue", items: [["Events", "/admin/events", "events:write"], ["Categories", "/admin/categories", "events:write"], ["Resorts", "/admin/resorts", "resorts:write"], ["Partnerships", "/admin/partnerships", "resorts:write"]] },
    { title: "Sales", items: [["Bookings", "/admin/bookings", "bookings:write", pc], ["Payments", "/admin/payments", "payments:read"], ["Users", "/admin/users", "users:write"]] },
    { title: "Content", items: [["Gallery", "/admin/media", "media:write", pm], ["Reviews", "/admin/reviews", "reviews:write", pr], ["Website content", "/admin/content", "content:write"]] },
    { title: "Communication", items: [["Notifications", "/admin/notifications", "notifications:write"], ["Enquiries", "/admin/messages", "notifications:write", msg], ["Reports & exports", "/admin/reports", "reports:read"]] },
  ] as const;
  const groups = all.map((g) => ({ title: g.title, items: g.items.filter((i) => can(u, i[2])).map((i) => ({ label: i[0], href: i[1], badge: (i as any)[3] as number | undefined })) })).filter((g) => g.items.length);
  return (
    <div className="min-h-screen lg:flex">
      <AdminNav groups={groups} name={u.name} role={u.role.label} />
      <div className="min-w-0 flex-1 px-5 py-10 sm:px-10 lg:px-14"><div className="mx-auto max-w-[1200px]">{children}</div></div>
    </div>
  );
}
