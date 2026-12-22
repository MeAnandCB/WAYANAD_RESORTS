import { db } from "@/lib/db";
import { route, body, rateLimit, ApiError } from "@/lib/api";
import { registerSchema } from "@/lib/validators";
import { hashPassword, createSession } from "@/lib/auth";

export const POST = route(async (req) => {
  rateLimit(req, "register", 8);
  const d = await body(req, registerSchema);
  if (await db.user.findUnique({ where: { email: d.email } })) throw new ApiError(409, "An account with this email already exists. Try signing in.");
  const role = await db.role.findUniqueOrThrow({ where: { name: "USER" } });
  const user = await db.user.create({ data: { name: d.name, email: d.email, phone: d.phone, passwordHash: await hashPassword(d.password), roleId: role.id } });
  await createSession(user.id, "USER");
  await db.notification.create({ data: { userId: user.id, title: "Welcome to Wayanad Wild", body: "Your account is ready. Browse upcoming experiences and book your first escape." } });
  return { ok: true };
});
