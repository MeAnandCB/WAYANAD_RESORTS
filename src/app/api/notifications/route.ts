import { db } from "@/lib/db";
import { route } from "@/lib/api";
import { requireUser } from "@/lib/auth";
export const POST = route(async () => {
  const u = await requireUser();
  await db.notification.updateMany({ where: { userId: u.id, isRead: false }, data: { isRead: true } });
  return { ok: true };
});
