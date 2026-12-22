import { db } from "@/lib/db";
import { route } from "@/lib/api";
import { requirePermission } from "@/lib/auth";
export const PATCH = route(async (_req, ctx: { params: Promise<{ id: string }> }) => {
  await requirePermission("notifications:write");
  const { id } = await ctx.params;
  const m = await db.contactMessage.findUniqueOrThrow({ where: { id } });
  await db.contactMessage.update({ where: { id }, data: { isResolved: !m.isResolved } });
  return { ok: true };
});
