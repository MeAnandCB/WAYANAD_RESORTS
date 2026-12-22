import { route, ApiError, rateLimit } from "@/lib/api";
import { requireUser, isStaff } from "@/lib/auth";
import { storeFile, classify, MAX_BYTES } from "@/lib/storage";

export const POST = route(async (req) => {
  rateLimit(req, "upload", 20);
  const user = await requireUser();
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) throw new ApiError(400, "No file received");
  if (!classify(file.type)) throw new ApiError(400, "Only JPG, PNG, WebP, AVIF, MP4, WebM or MOV files are allowed");
  const cap = isStaff(user) ? MAX_BYTES : 40 * 1024 * 1024;
  if (file.size > cap) throw new ApiError(400, `File is too large (max ${cap / 1048576} MB)`);
  try { return await storeFile(file); } catch (e) { console.error("[upload]", e); throw new ApiError(502, "Upload failed. Please try again."); }
});
export const config = { api: { bodyParser: false } };
