import { db } from "@/lib/db";
import { route } from "@/lib/api";
import { requirePermission } from "@/lib/auth";
export const GET = route(async (req) => {
  await requirePermission("bookings:write");
  const url = new URL(req.url);
  const status = url.searchParams.get("status"), q = url.searchParams.get("q")?.trim(), eventId = url.searchParams.get("eventId");
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1)), take = 25;
  const where: any = {
    ...(status ? { status } : {}), ...(eventId ? { eventId } : {}),
    ...(q ? { OR: [{ reference: { contains: q, mode: "insensitive" } }, { user: { name: { contains: q, mode: "insensitive" } } }, { user: { email: { contains: q, mode: "insensitive" } } }] } : {}),
  };
  const [items, total] = await Promise.all([
    db.booking.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * take, take,
      include: { user: { select: { name: true, email: true, phone: true } }, event: { select: { title: true, startDate: true } }, participants: true, payments: { select: { status: true, amount: true, refundedAmount: true, razorpayPaymentId: true } } } }),
    db.booking.count({ where }),
  ]);
  return { items, total, page, pages: Math.ceil(total / take) };
});
