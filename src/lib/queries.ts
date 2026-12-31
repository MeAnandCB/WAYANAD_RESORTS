import { db } from "./db";
import type { Prisma } from "@prisma/client";

/** Events visible to the public: published, and their resort must be published too. */
export const publicEventWhere: Prisma.EventWhereInput = { status: "PUBLISHED", resort: { isPublished: true } };

export const withSlots = <T extends { maxParticipants: number; bookedSlots: number }>(e: T) => ({ ...e, available: Math.max(0, e.maxParticipants - e.bookedSlots) });

export type EventFilters = { category?: string; resort?: string; from?: string; to?: string; min?: number; max?: number; q?: string; sort?: string; past?: boolean };

export async function listEvents(f: EventFilters = {}, take = 60) {
  const where: Prisma.EventWhereInput = f.past
    ? { status: "COMPLETED", resort: { isPublished: true } }
    : { ...publicEventWhere, startDate: { gte: new Date() } };
  if (f.category) where.category = { slug: f.category };
  if (f.resort) where.resort = { isPublished: true, slug: f.resort };
  if (f.from || f.to) {
    where.startDate = { ...(f.past ? {} : { gte: new Date() }), ...(f.from ? { gte: new Date(f.from) } : {}), ...(f.to ? { lte: new Date(f.to + "T23:59:59") } : {}) };
  }
  if (f.min !== undefined || f.max !== undefined) where.pricePerPerson = { ...(f.min !== undefined ? { gte: f.min } : {}), ...(f.max !== undefined ? { lte: f.max } : {}) };
  if (f.q) where.OR = [{ title: { contains: f.q, mode: "insensitive" } }, { summary: { contains: f.q, mode: "insensitive" } }];
  const orderBy: Prisma.EventOrderByWithRelationInput =
    f.sort === "price-asc" ? { pricePerPerson: "asc" } : f.sort === "price-desc" ? { pricePerPerson: "desc" } : { startDate: f.past ? "desc" : "asc" };
  const rows = await db.event.findMany({ where, orderBy: [{ isComingSoon: "desc" }, orderBy], take, include: { category: true, resort: { select: { name: true, slug: true, location: true } } } });
  return rows.map(withSlots);
}

export async function getEvent(slug: string) {
  const e = await db.event.findFirst({
    where: { slug, status: { in: ["PUBLISHED", "COMPLETED"] }, resort: { isPublished: true } },
    include: {
      category: true, resort: true,
      media: { where: { status: "APPROVED" }, orderBy: { createdAt: "desc" } },
      reviews: { where: { status: "APPROVED" }, include: { user: { select: { name: true } } }, orderBy: { createdAt: "desc" } },
    },
  });
  return e ? withSlots(e) : null;
}

export async function listResorts(featuredOnly = false) {
  return db.resort.findMany({
    where: { isPublished: true, partnership: { status: "APPROVED" }, ...(featuredOnly ? { isFeatured: true } : {}) },
    orderBy: { name: "asc" },
    include: { _count: { select: { events: { where: publicEventWhere } } } },
  });
}

export async function getResort(slug: string) {
  return db.resort.findFirst({
    where: { slug, isPublished: true, partnership: { status: "APPROVED" } },
    include: {
      media: { where: { status: "APPROVED" }, orderBy: { createdAt: "desc" } },
      events: { where: { ...publicEventWhere, startDate: { gte: new Date() } }, orderBy: { startDate: "asc" }, include: { category: true } },
    },
  });
}

export const listCategories = () => db.category.findMany({ orderBy: { sortOrder: "asc" }, include: { _count: { select: { events: { where: publicEventWhere } } } } });

export const communityMedia = (take = 60) =>
  db.media.findMany({ where: { isCommunity: true, status: "APPROVED" }, orderBy: { createdAt: "desc" }, take, include: { submitter: { select: { name: true } } } });

export const videos = (take = 24) =>
  db.media.findMany({ where: { type: "VIDEO", status: "APPROVED" }, orderBy: { createdAt: "desc" }, take, include: { event: { select: { title: true, slug: true } } } });

export const highlights = () =>
  db.event.findMany({
    where: { status: "COMPLETED", resort: { isPublished: true } }, orderBy: { startDate: "desc" }, take: 6,
    include: { resort: { select: { name: true } }, category: true },
  });

export const testimonials = () =>
  db.review.findMany({ where: { status: "APPROVED", featured: true }, take: 6, orderBy: { createdAt: "desc" }, include: { user: { select: { name: true } }, event: { select: { title: true } } } });

export async function analytics() {
  const since = new Date(Date.now() - 180 * 86400000);
  const [revenueAgg, bookings, users, paidPayments, upcoming, pendingCancel, pendingReviews, pendingMedia, topEvents, messages] = await Promise.all([
    db.payment.aggregate({ _sum: { amount: true, refundedAmount: true }, where: { status: { in: ["PAID", "REFUNDED"] } } }),
    db.booking.count({ where: { status: "CONFIRMED" } }),
    db.user.count({ where: { role: { name: "USER" } } }),
    db.payment.findMany({ where: { status: "PAID", createdAt: { gte: since } }, select: { amount: true, createdAt: true } }),
    db.event.count({ where: { status: "PUBLISHED", startDate: { gte: new Date() } } }),
    db.booking.count({ where: { status: "CANCELLATION_REQUESTED" } }),
    db.review.count({ where: { status: "PENDING" } }),
    db.media.count({ where: { status: "PENDING" } }),
    db.event.findMany({ orderBy: { bookedSlots: "desc" }, take: 5, select: { title: true, bookedSlots: true, maxParticipants: true, pricePerPerson: true } }),
    db.contactMessage.count({ where: { isResolved: false } }),
  ]);
  const monthly = new Map<string, number>();
  for (let i = 5; i >= 0; i--) { const d = new Date(); d.setMonth(d.getMonth() - i, 1); monthly.set(d.toISOString().slice(0, 7), 0); }
  for (const p of paidPayments) { const k = p.createdAt.toISOString().slice(0, 7); if (monthly.has(k)) monthly.set(k, monthly.get(k)! + p.amount); }
  const gross = revenueAgg._sum.amount ?? 0, refunded = revenueAgg._sum.refundedAmount ?? 0;
  return { revenue: gross - refunded, refunded, bookings, users, upcoming, pendingCancel, pendingReviews, pendingMedia, messages, topEvents, monthly: [...monthly].map(([month, amount]) => ({ month, amount })) };
}
