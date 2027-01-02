import { z } from "zod";
import { db } from "@/lib/db";
import { route, body, ApiError } from "@/lib/api";
import { requirePermission } from "@/lib/auth";
import { CMS_KEYS } from "@/lib/admin-config";
import { revalidatePath, revalidateTag } from "next/cache";

export const PUT = route(async (req) => {
  await requirePermission("content:write");
  const { key, value } = await body(req, z.object({ key: z.string(), value: z.record(z.string(), z.any()) }));
  if (!CMS_KEYS.some((k) => k.key === key)) throw new ApiError(400, "Unknown content block");
  await db.contentBlock.upsert({ where: { key }, create: { key, value }, update: { value } });
  revalidateTag("content");
  revalidatePath("/", "layout");
  return { ok: true };
});
