import { db } from "@/lib/db";
import { route, body, ApiError, rateLimit } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { verifyPaymentSchema } from "@/lib/validators";
import { demoPayments, razorpayConfigured, rzp, verifyCheckoutSignature } from "@/lib/razorpay";
import { settlePayment } from "@/lib/bookings";

export const POST = route(async (req) => {
  rateLimit(req, "verify", 20);
  const user = await requireUser();
  const d = await body(req, verifyPaymentSchema);
  const pay = await db.payment.findUnique({ where: { razorpayOrderId: d.razorpay_order_id }, include: { booking: true } });
  if (!pay || pay.bookingId !== d.bookingId || pay.booking.userId !== user.id) throw new ApiError(404, "Payment not found");

  if (demoPayments()) {
    if (d.razorpay_signature !== "demo_signature") throw new ApiError(400, "Invalid payment signature");
  } else {
    if (!razorpayConfigured() || !verifyCheckoutSignature(d.razorpay_order_id, d.razorpay_payment_id, d.razorpay_signature))
      throw new ApiError(400, "Payment signature could not be verified");
    // Defence in depth: confirm with Razorpay that this payment is real, for this order, and for the right amount.
    const rp = await rzp().payments.fetch(d.razorpay_payment_id);
    if (rp.order_id !== d.razorpay_order_id || Number(rp.amount) !== pay.amount * 100 || !["captured", "authorized"].includes(String(rp.status)))
      throw new ApiError(400, "Payment details don't match this booking");
    if (rp.status === "authorized") await rzp().payments.capture(d.razorpay_payment_id, pay.amount * 100, "INR");
  }
  const b = await settlePayment(d.razorpay_order_id, d.razorpay_payment_id, { signature: d.razorpay_signature });
  return { ok: true, status: b.status, reference: b.reference };
});
