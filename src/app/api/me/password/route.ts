import { db } from "@/lib/db";
import { route, body, rateLimit, ApiError } from "@/lib/api";
import { requireUser, checkPassword, hashPassword } from "@/lib/auth";
import { passwordSchema } from "@/lib/validators";

export const POST = route(async (req) => {
  rateLimit(req, "pwd", 6);
  const u = await requireUser();
  const d = await body(req, passwordSchema);
  if (!(await checkPassword(d.current, u.passwordHash))) throw new ApiError(400, "Your current password is incorrect");
  await db.user.update({ where: { id: u.id }, data: { passwordHash: await hashPassword(d.next) } });
  return { ok: true };
});
