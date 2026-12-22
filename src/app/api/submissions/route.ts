import { db } from "@/lib/db";
import { route, body, rateLimit } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { submissionSchema } from "@/lib/validators";
import { notify } from "@/lib/bookings";

export const POST = route(async (req) => {
  rateLimit(req, "submit", 15);
  const u = await requireUser();
  const d = await body(req, submissionSchema);
  await db.media.create({ data: { url: d.url, type: d.type, caption: d.caption, eventId: d.eventId || null, submitterId: u.id, isCommunity: true, status: "PENDING" } });
  await notify(db, null, "Community submission", `${u.name} submitted a ${d.type.toLowerCase()} for review`, "ADMIN");
  return { ok: true };
});
