import { z } from "zod";
import { db } from "@/lib/db";
import { route, body } from "@/lib/api";
import { requireUser } from "@/lib/auth";

export const POST = route(async (req) => {
  const u = await requireUser();
  const { eventId } = await body(req, z.object({ eventId: z.string().min(1) }));
  const key = { userId_eventId: { userId: u.id, eventId } };
  const had = await db.favorite.findUnique({ where: key });
  if (had) await db.favorite.delete({ where: key });
  else await db.favorite.create({ data: { userId: u.id, eventId } });
  return { saved: !had };
});
