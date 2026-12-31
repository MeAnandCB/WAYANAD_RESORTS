import { db } from "@/lib/db";
import { route, body, ApiError, rateLimit } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { bookingSchema } from "@/lib/validators";
import { refCode } from "@/lib/utils";
import { demoPayments, rzp, razorpayConfigured } from "@/lib/razorpay";
import { HOLD_MINUTES, lockEvent, releaseExpiredHolds } from "@/lib/bookings";

export const POST = route(async (req) => {
  rateLimit(req, "book", 12);
  const user = await requireUser();
  const d = await body(req, bookingSchema);
  const seats = d.participants.length;
  if (!razorpayConfigured() && !demoPayments()) throw new ApiError(503, "Payments are temporarily unavailable");

  // 1. Hold seats atomically (row lock on the event prevents overselling).
  const booking = await db.$transaction(async (tx) => {
    await lockEvent(tx, d.eventId);
    await releaseExpiredHolds(tx, d.eventId);
    const ev = await tx.event.findUnique({ where: { id: d.eventId }, include: { resort: true } });
    if (!ev || ev.status !== "PUBLISHED" || !ev.resort.isPublished || ev.isComingSoon) throw new ApiError(404, "This event isn't open for booking");
    if (ev.startDate <= new Date()) throw new ApiError(400, "This event has already started");
    if (ev.bookingDeadline && ev.bookingDeadline <= new Date()) throw new ApiError(400, "Booking for this event has closed");
    const left = ev.maxParticipants - ev.bookedSlots;
    if (left < seats) throw new ApiError(409, left <= 0 ? "Sorry, this event is sold out" : `Only ${left} seat${left > 1 ? "s" : ""} left`);
    // one unpaid hold per user per event keeps seats from being hoarded
    const dup = await tx.booking.findFirst({ where: { userId: user.id, eventId: ev.id, status: "PENDING_PAYMENT" } });
    if (dup) await tx.booking.update({ where: { id: dup.id }, data: { status: "CANCELLED", cancellationReason: "Replaced by a new attempt" } }).then(() => tx.event.update({ where: { id: ev.id }, data: { bookedSlots: { decrement: dup.seats } } }));
    await tx.event.update({ where: { id: ev.id }, data: { bookedSlots: { increment: seats } } });
    return tx.booking.create({
      data: {
        reference: refCode(), userId: user.id, eventId: ev.id, seats, amount: ev.pricePerPerson * seats, notes: d.notes,
        expiresAt: new Date(Date.now() + HOLD_MINUTES * 60_000),
        participants: { create: d.participants.map((p) => ({ ...p, email: p.email || null })) },
      },
      include: { event: true },
    });
  });

  // 2. Create the Razorpay order (amount computed server-side only). Undo the hold if the gateway fails.
  try {
    let orderId: string;
    if (demoPayments()) orderId = `order_demo_${booking.id}`;
    else {
      const order = await rzp().orders.create({ amount: booking.amount * 100, currency: "INR", receipt: booking.reference, notes: { bookingId: booking.id } });
      orderId = order.id;
    }
    await db.payment.create({ data: { bookingId: booking.id, razorpayOrderId: orderId, amount: booking.amount } });
    return {
      bookingId: booking.id, reference: booking.reference, orderId, amount: booking.amount, demo: demoPayments(),
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? process.env.RAZORPAY_KEY_ID ?? "", expiresAt: booking.expiresAt,
      eventTitle: booking.event.title, prefill: { name: user.name, email: user.email, contact: user.phone ?? "" },
    };
  } catch (e) {
    await db.$transaction(async (tx) => {
      await lockEvent(tx, booking.eventId);
      await tx.booking.update({ where: { id: booking.id }, data: { status: "CANCELLED", cancellationReason: "Payment gateway error" } });
      await tx.event.update({ where: { id: booking.eventId }, data: { bookedSlots: { decrement: booking.seats } } });
    });
    console.error("[order]", e);
    throw new ApiError(502, "We couldn't start the payment. Your seats were not held — please try again.");
  }
});
