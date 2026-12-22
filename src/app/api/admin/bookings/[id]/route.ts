import { z } from "zod";
import { db } from "@/lib/db";
import { route, body, ApiError } from "@/lib/api";
import { requirePermission } from "@/lib/auth";
import { cancelAndRefund, notify } from "@/lib/bookings";

const schema = z.object({ action: z.enum(["approve_cancel", "reject_cancel", "cancel_booking"]), refundAmount: z.coerce.number().int().min(0).nullable().optional() });

export const PATCH = route(async (req, ctx: { params: Promise<{ id: string }> }) => {
  await requirePermission("bookings:write");
  const { id } = await ctx.params;
  const d = await body(req, schema);
  const b = await db.booking.findUnique({ where: { id }, include: { event: true } });
  if (!b) throw new ApiError(404, "Booking not found");
  if (d.action === "reject_cancel") {
    if (b.status !== "CANCELLATION_REQUESTED") throw new ApiError(400, "No cancellation is pending on this booking");
    await db.booking.update({ where: { id }, data: { status: "CONFIRMED" } });
    await notify(db, b.userId, "Cancellation declined", `Your cancellation request for ${b.reference} was declined. Your booking stays confirmed — contact us if you'd like to discuss it.`);
    return { ok: true };
  }
  return { ok: true, ...(await cancelAndRefund(id, d.refundAmount ?? null)) };
});
