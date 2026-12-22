import { db } from "@/lib/db";
import { route, body, rateLimit } from "@/lib/api";
import { contactSchema } from "@/lib/validators";
export const POST = route(async (req) => {
  rateLimit(req, "contact", 5);
  const d = await body(req, contactSchema);
  await db.contactMessage.create({ data: d });
  await db.notification.create({ data: { title: "New enquiry", body: `${d.name}: ${d.subject ?? d.message.slice(0, 60)}`, audience: "ADMIN" } });
  return { ok: true };
});
