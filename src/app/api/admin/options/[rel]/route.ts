import { route } from "@/lib/api";
import { requireUser, isStaff } from "@/lib/auth";
import { relationOptions } from "@/lib/admin-resources";
import { ApiError } from "@/lib/api";
export const GET = route(async (_req, ctx: { params: Promise<{ rel: string }> }) => {
  const u = await requireUser();
  if (!isStaff(u)) throw new ApiError(403, "Forbidden");
  return { options: await relationOptions((await ctx.params).rel) };
});
