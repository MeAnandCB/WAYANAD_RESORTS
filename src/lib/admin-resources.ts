import { z } from "zod";
import { db } from "./db";
import { ApiError } from "./api";
import { slugify } from "./utils";
import { hashPassword, type AuthedUser } from "./auth";
import { RESOURCES, type Field, type ResourceConfig } from "./admin-config";

const NULLABLE_NUMBERS = new Set(["latitude", "longitude"]);

function fieldSchema(f: Field): z.ZodType {
  const blank = (s: z.ZodType) => z.preprocess((v) => (v === "" || v === undefined ? null : v), s.nullable());
  switch (f.type) {
    case "text": case "textarea":
      return f.required ? z.string({ error: `${f.label} is required` }).trim().min(1, `${f.label} is required`).max(20000) : blank(z.string().trim().max(20000));
    case "image":
      return (f.required ? z.string({ error: `${f.label} is required` }).trim().min(1, `${f.label} is required`) : blank(z.string().trim()) as z.ZodType<any>)
        .refine((v: any) => v === null || /^(https:\/\/|\/uploads\/)/.test(v), "Must be an https URL or an uploaded file");
    case "number": return f.required ? z.coerce.number({ error: `${f.label} must be a number` }) : blank(z.coerce.number());
    case "datetime": return f.required ? z.coerce.date({ error: `${f.label} is required` }) : blank(z.coerce.date());
    case "bool": return z.boolean();
    case "tags": return z.array(z.string().trim().min(1).max(120)).max(60);
    case "select": case "relation": return f.required ? z.string({ error: `${f.label} is required` }).min(1, `${f.label} is required`) : blank(z.string());
    case "password": return z.string().min(10, "Use at least 10 characters").max(200);
    case "list": return z.array(z.record(z.string(), z.any())).max(100);
  }
}

export function schemaFor(cfg: ResourceConfig, mode: "create" | "update") {
  const shape: Record<string, z.ZodType> = {};
  for (const f of cfg.fields) {
    if (f.createOnly && mode === "update") continue;
    shape[f.name] = fieldSchema(f);
  }
  const obj = z.object(shape);
  return mode === "update" ? obj.partial() : obj.partial(Object.fromEntries(cfg.fields.filter((f) => !f.required && f.type !== "password").map((f) => [f.name, true])) as any);
}

const delegates = {
  events: () => db.event, resorts: () => db.resort, categories: () => db.category, partnerships: () => db.partnership,
  media: () => db.media, reviews: () => db.review, users: () => db.user, notifications: () => db.notification,
} as const;
export type ResourceKey = keyof typeof delegates;
export const delegate = (k: string) => (delegates as Record<string, () => any>)[k]?.();

export const INCLUDE: Record<string, object | undefined> = {
  events: { category: { select: { name: true } }, resort: { select: { name: true } } },
  partnerships: { resort: { select: { name: true } } },
  reviews: { user: { select: { name: true } }, event: { select: { title: true } } },
  users: { role: { select: { label: true, name: true } } },
  notifications: { user: { select: { name: true } } },
  media: undefined,
};

export function getConfig(key: string) {
  const cfg = RESOURCES[key];
  if (!cfg) throw new ApiError(404, "Unknown resource");
  return cfg;
}

async function uniqueSlug(model: "event" | "resort" | "category", base: string, excludeId?: string) {
  const root = slugify(base) || "item";
  let slug = root;
  for (let i = 0; i < 5; i++) {
    const hit = await (db[model] as any).findFirst({ where: { slug, ...(excludeId ? { NOT: { id: excludeId } } : {}) }, select: { id: true } });
    if (!hit) return slug;
    slug = `${root}-${Math.random().toString(36).slice(2, 6)}`;
  }
  return slug;
}

/** Business rules that must hold no matter which client calls the API. */
export async function applyRules(key: string, data: Record<string, any>, existing: any | null, actor: AuthedUser) {
  const out = { ...data };
  for (const f of RESOURCES[key].fields) {
    if (f.type === "number" && !f.required && out[f.name] === null && !NULLABLE_NUMBERS.has(f.name)) delete out[f.name];
  }

  if (key === "events") {
    if (out.title && !out.slug) out.slug = existing ? undefined : await uniqueSlug("event", out.title);
    if (out.slug) out.slug = await uniqueSlug("event", out.slug, existing?.id);
    const start = out.startDate ?? existing?.startDate;
    const deadline = out.bookingDeadline === undefined ? existing?.bookingDeadline : out.bookingDeadline;
    if (deadline && start && new Date(deadline) > new Date(start)) throw new ApiError(400, "Booking deadline must be before the event starts");
    if (out.maxParticipants !== undefined && existing && out.maxParticipants < existing.bookedSlots)
      throw new ApiError(400, `${existing.bookedSlots} seats are already booked; capacity can't go below that`);
    if (out.pricePerPerson !== undefined && out.pricePerPerson < 0) throw new ApiError(400, "Price can't be negative");
    const status = out.status ?? existing?.status;
    const resortId = out.resortId ?? existing?.resortId;
    if (status === "PUBLISHED" && resortId) {
      const r = await db.resort.findUnique({ where: { id: resortId }, include: { partnership: true } });
      if (!r || !r.isPublished) throw new ApiError(400, "This resort isn't published (it needs an approved partnership first), so its events can't go live");
    }
  }

  if (key === "resorts") {
    if (out.name && !out.slug) out.slug = existing ? undefined : await uniqueSlug("resort", out.name);
    if (out.slug) out.slug = await uniqueSlug("resort", out.slug, existing?.id);
    if (out.isPublished) {
      if (!existing) throw new ApiError(400, "Create the resort and its partnership first, then publish");
      const p = await db.partnership.findUnique({ where: { resortId: existing.id } });
      const valid = p && p.status === "APPROVED" && (!p.validUntil || p.validUntil > new Date());
      if (!valid) throw new ApiError(400, "Only resorts with an approved, in-date partnership can be published");
    }
    if (out.accommodations) out.accommodations = out.accommodations as any;
  }

  if (key === "categories") {
    if (out.name && !out.slug) out.slug = existing ? undefined : await uniqueSlug("category", out.name);
    if (out.slug) out.slug = await uniqueSlug("category", out.slug, existing?.id);
  }

  if (key === "users") {
    const role = out.roleId ? await db.role.findUnique({ where: { id: out.roleId } }) : null;
    if (role?.name === "SUPER_ADMIN" && actor.role.name !== "SUPER_ADMIN") throw new ApiError(403, "Only a super admin can grant that role");
    if (existing && existing.id === actor.id && (out.isActive === false || (role && role.name !== actor.role.name)))
      throw new ApiError(400, "You can't deactivate or change the role of your own account");
    if (existing && (await db.role.findUnique({ where: { id: existing.roleId } }))?.name === "SUPER_ADMIN" && actor.role.name !== "SUPER_ADMIN")
      throw new ApiError(403, "Only a super admin can modify a super admin");
    if (out.email) out.email = String(out.email).toLowerCase();
    if (out.password) { out.passwordHash = await hashPassword(out.password); }
    delete out.password;
  }

  if (key === "partnerships" && out.status === "APPROVED" && existing?.status !== "APPROVED") {
    out.approvedById = actor.id; out.approvedAt = new Date();
  }
  if (key === "notifications") out.audience = out.userId ? "USER" : "ALL";
  return out;
}

export async function afterSave(key: string, saved: any) {
  if (key === "partnerships") {
    const ok = saved.status === "APPROVED" && (!saved.validUntil || saved.validUntil > new Date());
    if (!ok) {
      await db.resort.update({ where: { id: saved.resortId }, data: { isPublished: false } });
      await db.event.updateMany({ where: { resortId: saved.resortId, status: "PUBLISHED", startDate: { gt: new Date() } }, data: { status: "DRAFT" } });
    }
  }
}

export async function relationOptions(rel: string) {
  switch (rel) {
    case "categories": return (await db.category.findMany({ orderBy: { sortOrder: "asc" } })).map((c) => ({ value: c.id, label: c.name }));
    case "resorts": return (await db.resort.findMany({ orderBy: { name: "asc" } })).map((r) => ({ value: r.id, label: r.name }));
    case "events": return (await db.event.findMany({ orderBy: { startDate: "desc" }, take: 300 })).map((e) => ({ value: e.id, label: e.title }));
    case "roles": return (await db.role.findMany()).map((r) => ({ value: r.id, label: r.label }));
    case "users": return (await db.user.findMany({ orderBy: { name: "asc" }, take: 500 })).map((u) => ({ value: u.id, label: `${u.name} · ${u.email}` }));
    default: throw new ApiError(404, "Unknown relation");
  }
}
