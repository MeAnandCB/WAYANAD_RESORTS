import { db } from "./db";
import { ApiError } from "./api";
import { demoPayments, rzp } from "./razorpay";
import type { Prisma } from "@prisma/client";

type Tx = Prisma.TransactionClient;

export const notify = (tx: Tx | typeof db, userId: string | null, title: string, body: string, audience = "USER") =>
  tx.notification.create({ data: { userId, title, body, audience } });

export const lockEvent = (tx: Tx, id: string) => tx.$queryRaw`SELECT id FROM "Event" WHERE id = ${id} FOR UPDATE`;

/** Return seats of lapsed unpaid holds to the pool. Call inside a transaction with the event locked. */
export async function releaseExpiredHolds(tx: Tx, eventId: string) {
  const stale = await tx.booking.findMany({ where: { eventId, status: "PENDING_PAYMENT", expiresAt: { lt: new Date() } } });
  for (const b of stale) {
    await tx.booking.update({ where: { id: b.id }, data: { status: "CANCELLED", cancellationReason: "Payment not completed in time" } });
    await tx.payment.updateMany({ where: { bookingId: b.id, status: "CREATED" }, data: { status: "FAILED", failureReason: "Hold expired" } });
    await tx.event.update({ where: { id: eventId }, data: { bookedSlots: { decrement: b.seats } } });
  }
}

export const HOLD_MINUTES = 15;

/** Idempotently settle a successful payment. Used by both the checkout verify call and the webhook. */
export async function settlePayment(orderId: string, paymentId: string, opts: { signature?: string; method?: string | null } = {}) {
  return db.$transaction(async (tx) => {
    const pay = await tx.payment.findUnique({ where: { razorpayOrderId: orderId }, include: { booking: { include: { event: true } } } });
    if (!pay) throw new ApiError(404, "Payment not found");
    if (pay.status === "PAID" || pay.status === "REFUNDED") return pay.booking;
    const b = pay.booking;
    await lockEvent(tx, b.eventId);
    const ev = (await tx.event.findUnique({ where: { id: b.eventId } }))!;

    let status: "CONFIRMED" | "CANCELLATION_REQUESTED" = "CONFIRMED";
    let reason: string | undefined;
    if (b.status === "CANCELLED") {
      // Hold lapsed before the money arrived: re-take the seats if they're still free, otherwise queue a refund.
      if (ev.maxParticipants - ev.bookedSlots >= b.seats) await tx.event.update({ where: { id: ev.id }, data: { bookedSlots: { increment: b.seats } } });
      else { status = "CANCELLATION_REQUESTED"; reason = "Payment arrived after the seat hold expired and the event filled up — refund due"; }
    }
    await tx.payment.update({ where: { id: pay.id }, data: { status: "PAID", razorpayPaymentId: paymentId, razorpaySignature: opts.signature, method: opts.method ?? undefined } });
    const updated = await tx.booking.update({
      where: { id: b.id },
      data: { status, expiresAt: null, ...(reason ? { cancellationReason: reason, cancellationRequestedAt: new Date() } : {}) },
    });
    if (status === "CONFIRMED") {
      await notify(tx, b.userId, "Booking confirmed", `Your seats for ${ev.title} are confirmed. Reference ${b.reference}.`);
      await notify(tx, null, "New booking", `${b.reference}: ${b.seats} seat(s) for ${ev.title}`, "ADMIN");
    } else {
      await notify(tx, null, "Refund needed", `${b.reference}: ${reason}`, "ADMIN");
    }
    return updated;
  });
}

export const refundPercent = (start: Date) => {
  const days = (start.getTime() - Date.now()) / 86400000;
  return days >= 14 ? 100 : days >= 7 ? 50 : 0;
};

/** Cancel a confirmed booking: refund via Razorpay, free the seats, notify the guest. */
export async function cancelAndRefund(bookingId: string, refundAmount: number | null) {
  const b = await db.booking.findUnique({ where: { id: bookingId }, include: { payments: true, event: true } });
  if (!b) throw new ApiError(404, "Booking not found");
  if (!["CONFIRMED", "CANCELLATION_REQUESTED"].includes(b.status)) throw new ApiError(400, "This booking can't be cancelled in its current state");
  const paid = b.payments.find((p) => p.status === "PAID");
  const amount = Math.max(0, Math.min(refundAmount ?? Math.round((b.amount * refundPercent(b.event.startDate)) / 100), paid?.amount ?? 0));

  let refunded = 0;
  if (paid && amount > 0) {
    if (!demoPayments() && paid.razorpayPaymentId) {
      try { await rzp().payments.refund(paid.razorpayPaymentId, { amount: amount * 100, notes: { booking: b.reference } }); refunded = amount; }
      catch (e) { console.error("[refund]", e); throw new ApiError(502, "Razorpay couldn't process the refund. Nothing was changed — try again or refund from the Razorpay dashboard."); }
    } else refunded = amount;
  }
  await db.$transaction(async (tx) => {
    await lockEvent(tx, b.eventId);
    await tx.booking.update({ where: { id: b.id }, data: { status: refunded > 0 ? "REFUNDED" : "CANCELLED" } });
    if (paid) await tx.payment.update({ where: { id: paid.id }, data: { refundedAmount: refunded, status: refunded >= paid.amount ? "REFUNDED" : "PAID" } });
    await tx.event.update({ where: { id: b.eventId }, data: { bookedSlots: { decrement: b.seats } } });
    await notify(tx, b.userId, "Booking cancelled", `${b.reference} for ${b.event.title} was cancelled.${refunded ? ` ₹${refunded} will be refunded to your original payment method in 5–7 working days.` : " This booking was outside the refund window."}`);
  });
  return { refunded };
}
