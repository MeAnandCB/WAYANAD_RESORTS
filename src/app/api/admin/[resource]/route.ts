import { route, body, ApiError } from "@/lib/api";
import { requirePermission } from "@/lib/auth";
import { getConfig, delegate, INCLUDE, schemaFor, applyRules, afterSave } from "@/lib/admin-resources";

const ORDER: Record<string, object> = { events: { startDate: "desc" }, categories: { sortOrder: "asc" }, partnerships: { updatedAt: "desc" } };

export const GET = route(async (req, ctx: { params: Promise<{ resource: string }> }) => {
  const cfg = getConfig((await ctx.params).resource);
  await requirePermission(cfg.permission);
  const url = new URL(req.url);
  const q = url.searchParams.get("q")?.trim();
  const status = url.searchParams.get("status");
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
  const take = 25;
  const where: any = {};
  if (q && cfg.searchable) where.OR = cfg.searchable.map((f) => ({ [f]: { contains: q, mode: "insensitive" } }));
  if (status && cfg.fields.some((f) => f.name === "status")) where.status = status;
  const m = delegate(cfg.key);
  const [items, total] = await Promise.all([
    m.findMany({ where, include: INCLUDE[cfg.key], orderBy: ORDER[cfg.key] ?? { createdAt: "desc" }, skip: (page - 1) * take, take }),
    m.count({ where }),
  ]);
  for (const i of items) delete i.passwordHash;
  return { items, total, page, pages: Math.ceil(total / take) };
});

export const POST = route(async (req, ctx: { params: Promise<{ resource: string }> }) => {
  const cfg = getConfig((await ctx.params).resource);
  const actor = await requirePermission(cfg.permission);
  if (!cfg.canCreate) throw new ApiError(405, "Not allowed");
  const data = await applyRules(cfg.key, await body(req, schemaFor(cfg, "create")), null, actor);
  const saved = await delegate(cfg.key).create({ data });
  await afterSave(cfg.key, saved);
  delete saved.passwordHash;
  return saved;
});
