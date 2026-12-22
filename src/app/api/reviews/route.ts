import { db } from "@/lib/db";
import { route, body, ApiError } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { reviewSchema } from "@/lib/validators";
import { notify } from "@/lib/bookings";

export const POST = route(async (req) => {
  const u = await requireUser();
  const d = await body(req, reviewSchema);
  // Only guests who actually booked (and whose event has finished) can review.
  const attended = await db.booking.findFirst({ where: { userId: u.id, eventId: d.eventId, status: "CONFIRMED", event: { startDate: { lt: new Date() } } } });
  if (!attended) throw new ApiError(403, "You can review an event after you've attended it");
  await db.review.upsert({
    where: { userId_eventId: { userId: u.id, eventId: d.eventId } },
    create: { userId: u.id, eventId: d.eventId, rating: d.rating, title: d.title, body: d.body },
    update: { rating: d.rating, title: d.title, body: d.body, status: "PENDING" },
  });
  await notify(db, null, "Review awaiting moderation", `${u.name} left a ${d.rating}★ review`, "ADMIN");
  return { ok: true };
});
