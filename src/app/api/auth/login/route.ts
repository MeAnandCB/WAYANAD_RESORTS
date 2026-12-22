import { db } from "@/lib/db";
import { route, body, rateLimit, ApiError } from "@/lib/api";
import { loginSchema } from "@/lib/validators";
import { checkPassword, createSession } from "@/lib/auth";

const DUMMY = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO5pQHZp2xk1m7f0b5Y6d7q4oJ4l0uQ3W";
export const POST = route(async (req) => {
  rateLimit(req, "login", 10);
  const d = await body(req, loginSchema);
  const user = await db.user.findUnique({ where: { email: d.email }, include: { role: true } });
  const ok = await checkPassword(d.password, user?.passwordHash ?? DUMMY); // constant-ish time whether or not the user exists
  if (!user || !ok || !user.isActive) throw new ApiError(401, "Incorrect email or password");
  await createSession(user.id, user.role.name);
  return { ok: true, role: user.role.name, redirect: user.role.name === "USER" ? "/account" : "/admin" };
});
