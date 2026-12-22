import { db } from "@/lib/db";
import { route } from "@/lib/api";
import { requirePermission } from "@/lib/auth";
export const GET = route(async (req) => {
  await requirePermission("payments:read");
  const url = new URL(req.url);
  const status = url.searchParams.get("status"), page = Math.max(1, Number(url.searchParams.get("page") ?? 1)), take = 25;
  const where: any = status ? { status } : {};
  const [items, total] = await Promise.all([
    db.payment.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * take, take, include: { booking: { select: { reference: true, user: { select: { name: true, email: true } }, event: { select: { title: true } } } } } }),
    db.payment.count({ where }),
  ]);
  return { items, total, page, pages: Math.ceil(total / take) };
});
