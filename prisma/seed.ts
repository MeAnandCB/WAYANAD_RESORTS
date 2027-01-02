import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

// Roles, the admin account and the one real program. No sample data.
// Records are only created when missing, so edits made in Admin are never overwritten.
async function main() {
  const adminPw = process.env.SEED_ADMIN_PASSWORD ?? "";
  const adminEmail = (process.env.SEED_ADMIN_EMAIL ?? "admin@wayanadwild.in").toLowerCase();
  const hasAdmin = await db.user.findUnique({ where: { email: adminEmail } });
  if (!hasAdmin && (adminPw === "ChangeMe#2026" || adminPw.length < 12))
    throw new Error("Set SEED_ADMIN_PASSWORD to your own strong password (12+ chars) to create the admin account.");

  const all = ["events:write", "resorts:write", "media:write", "reviews:write", "users:write", "notifications:write", "bookings:write", "payments:read", "content:write", "reports:read"];
  const role = (name: "SUPER_ADMIN" | "ADMIN" | "EDITOR" | "USER", label: string, permissions: string[]) =>
    db.role.upsert({ where: { name }, update: {}, create: { name, label, permissions } });
  const superAdmin = await role("SUPER_ADMIN", "Super admin", ["*"]);
  await role("ADMIN", "Admin", all);
  await role("EDITOR", "Content editor", ["events:write", "resorts:write", "media:write", "reviews:write", "content:write"]);
  await role("USER", "Guest", []);
  if (!hasAdmin) await db.user.create({ data: { name: "Site Admin", email: adminEmail, passwordHash: await bcrypt.hash(adminPw, 12), roleId: superAdmin.id } });

  const category = await db.category.upsert({ where: { slug: "community-camp" }, update: {}, create: { name: "Community Camp", slug: "community-camp" } });
  // No partnership record: the venue stays off the Camp Sites page until it is confirmed.
  const venue = await db.resort.upsert({ where: { slug: "venue-to-be-announced" }, update: {}, create: {
    name: "Venue to be announced", slug: "venue-to-be-announced", location: "Wayanad, Kerala", description: "Venue to be announced.",
    coverImage: "/images/program/ithiri-neram-poster.jpg", amenities: [], isPublished: true } });

  const slug = "ithiri-neram-othiri-karyam";
  if (await db.event.findUnique({ where: { slug } })) return;
  await db.event.create({ data: {
    title: "ഇത്തിരി നേരം ഒത്തിരി കാര്യം", slug, status: "PUBLISHED", isComingSoon: true, isFeatured: true,
    summary: "പാട്ടും കഥകളുമായി വയനാട്ടിൽ കൂടിയാലോ",
    description: "നമുക്കൊന്ന് വയനാട്ടിൽ കൂടിയാലോ? A get-together in Wayanad with trekking, campfire, music and stories. Dates will be announced soon.",
    coverImage: "/images/program/camp-coming-soon.jpg",
    // Date and seats are placeholders, hidden while isComingSoon is on. Set the real values in Admin before turning it off.
    startDate: new Date("2099-01-01T00:00:00+05:30"), pricePerPerson: 1699, maxParticipants: 0, durationDays: 2, durationNights: 1,
    categoryId: category.id, resortId: venue.id,
    activities: ["Welcome drink", "Group gathering sessions", "Tea and snacks", "Trekking and exploration", "Campfire and music", "Storytelling sessions", "Night jamming", "Dinner and breakfast"],
    amenities: [],
    // The posters shown on the program page, newest first.
    media: { create: [
      { type: "IMAGE", url: "/images/program/ithiri-neram-poster.jpg", caption: "ഇത്തിരി നേരം ഒത്തിരി കാര്യം", createdAt: new Date("2026-12-31T10:00:00Z") },
      { type: "IMAGE", url: "/images/program/wayanadil-koodiyalo-poster.jpg", caption: "പാട്ടും കഥകളുമായി വയനാട്ടിൽ കൂടിയാലോ", createdAt: new Date("2026-12-31T09:00:00Z") },
    ] },
  } });
}
main().finally(() => db.$disconnect());
