import { db } from "@/lib/db";
import { route, ApiError } from "@/lib/api";
import { verifyWebhookSignature } from "@/lib/razorpay";
import { settlePayment } from "@/lib/bookings";

// Configure in Razorpay dashboard → Webhooks → events: payment.captured, payment.failed, refund.processed
export const POST = route(async (req) => {
  const raw = await req.text();
  const sig = req.headers.get("x-razorpay-signature") ?? "";
  if (!verifyWebhookSignature(raw, sig)) throw new ApiError(400, "Bad signature");
  const evt = JSON.parse(raw);
  const p = evt?.payload?.payment?.entity;
  if (evt.event === "payment.captured" && p) {
    await settlePayment(p.order_id, p.id, { method: p.method }).catch((e) => { if (!(e instanceof ApiError)) throw e; });
  } else if (evt.event === "payment.failed" && p) {
    await db.payment.updateMany({ where: { razorpayOrderId: p.order_id, status: "CREATED" }, data: { status: "FAILED", failureReason: p.error_description ?? "Payment failed" } });
  }
  return { received: true };
});
