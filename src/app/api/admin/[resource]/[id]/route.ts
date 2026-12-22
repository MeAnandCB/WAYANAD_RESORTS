import { db } from "@/lib/db";
import { route, body, ApiError } from "@/lib/api";
import { requirePermission } from "@/lib/auth";
import { getConfig, delegate, schemaFor, applyRules, afterSave, INCLUDE } from "@/lib/admin-resources";
import { notify } from "@/lib/bookings";

type Ctx = { params: Promise<{ resource: string; id: string }> };

export const GET = route(async (_req, ctx: Ctx) => {
  const { resource, id } = await ctx.params;
  const cfg = getConfig(resource);
  await requirePermission(cfg.permission);
  const row = await delegate(cfg.key).findUnique({ where: { id }, include: INCLUDE[cfg.key] });
  if (!row) throw new ApiError(404, "Not found");
  delete row.passwordHash;
  return row;
});

export const PUT = route(async (req, ctx: Ctx) => {
  const { resource, id } = await ctx.params;
  const cfg = getConfig(resource);
  const actor = await requirePermission(cfg.permission);
  const m = delegate(cfg.key);
  const existing = await m.findUnique({ where: { id } });
  if (!existing) throw new ApiError(404, "Not found");
  const data = await applyRules(cfg.key, await body(req, schemaFor(cfg, "update")), existing, actor);
  for (const k of Object.keys(data)) if (data[k] === undefined) delete data[k];
  const saved = await m.update({ where: { id }, data });
  await afterSave(cfg.key, saved);

  // Cancelling an event puts every confirmed booking into the refund queue and tells the guests.
  if (cfg.key === "events" && saved.status === "CANCELLED" && existing.status !== "CANCELLED") {
    const affected = await db.booking.findMany({ where: { eventId: id, status: "CONFIRMED" } });
    for (const b of affected) {
      await db.booking.update({ where: { id: b.id }, data: { status: "CANCELLATION_REQUESTED", cancellationReason: "Event cancelled by organiser — full refund due", cancellationRequestedAt: new Date() } });
      await notify(db, b.userId, "Event cancelled", `We're sorry — ${saved.title} has been cancelled. You'll receive a full refund for ${b.reference}.`);
    }
  }
  delete saved.passwordHash;
  return saved;
});

export const DELETE = route(async (_req, ctx: Ctx) => {
  const { resource, id } = await ctx.params;
  const cfg = getConfig(resource);
  await requirePermission(cfg.permission);
  if (!cfg.canDelete) throw new ApiError(405, "Not allowed");
  await delegate(cfg.key).delete({ where: { id } });
  return { ok: true };
});
