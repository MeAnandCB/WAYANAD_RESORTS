import { db } from "@/lib/db";
import { route, body, ApiError } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { cancelSchema } from "@/lib/validators";
import { notify } from "@/lib/bookings";

export const POST = route(async (req, ctx: { params: Promise<{ id: string }> }) => {
  const user = await requireUser();
  const { id } = await ctx.params;
  const { reason } = await body(req, cancelSchema);
  const b = await db.booking.findFirst({ where: { id, userId: user.id }, include: { event: true } });
  if (!b) throw new ApiError(404, "Booking not found");
  if (b.status !== "CONFIRMED") throw new ApiError(400, "Only confirmed bookings can be cancelled");
  if (b.event.startDate <= new Date()) throw new ApiError(400, "This event has already started");
  await db.booking.update({ where: { id }, data: { status: "CANCELLATION_REQUESTED", cancellationReason: reason, cancellationRequestedAt: new Date() } });
  await notify(db, null, "Cancellation requested", `${b.reference} (${b.event.title}): ${reason}`, "ADMIN");
  return { ok: true };
});
