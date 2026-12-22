import { db } from "@/lib/db";
import { route, body, rateLimit } from "@/lib/api";
import { newsletterSchema } from "@/lib/validators";
export const POST = route(async (req) => {
  rateLimit(req, "news", 5);
  const { email } = await body(req, newsletterSchema);
  await db.subscriber.upsert({ where: { email }, create: { email }, update: {} });
  return { ok: true };
});
