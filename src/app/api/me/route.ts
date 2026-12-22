import { db } from "@/lib/db";
import { route, body } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { profileSchema } from "@/lib/validators";

export const PATCH = route(async (req) => {
  const u = await requireUser();
  const d = await body(req, profileSchema);
  await db.user.update({ where: { id: u.id }, data: d });
  return { ok: true };
});
