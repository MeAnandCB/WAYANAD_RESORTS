import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";

const ALLOWED: Record<string, "IMAGE" | "VIDEO"> = {
  "image/jpeg": "IMAGE", "image/png": "IMAGE", "image/webp": "IMAGE", "image/avif": "IMAGE",
  "video/mp4": "VIDEO", "video/webm": "VIDEO", "video/quicktime": "VIDEO",
};
export const MAX_BYTES = 80 * 1024 * 1024;

export function classify(mime: string) { return ALLOWED[mime] ?? null; }

/** Uploads to Cloudinary when configured (signed upload), else stores in /public/uploads for local development. */
export async function storeFile(file: File): Promise<{ url: string; thumbnailUrl?: string; type: "IMAGE" | "VIDEO" }> {
  const type = classify(file.type);
  if (!type) throw new Error("Unsupported file type");
  if (file.size > MAX_BYTES) throw new Error("File is too large (max 80 MB)");

  const cloud = process.env.CLOUDINARY_CLOUD_NAME, key = process.env.CLOUDINARY_API_KEY, secret = process.env.CLOUDINARY_API_SECRET;
  if (cloud && key && secret) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const folder = "wayanad-wild";
    const signature = crypto.createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
    const fd = new FormData();
    fd.append("file", file); fd.append("api_key", key); fd.append("timestamp", timestamp); fd.append("folder", folder); fd.append("signature", signature);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/${type === "VIDEO" ? "video" : "image"}/upload`, { method: "POST", body: fd });
    if (!res.ok) throw new Error("Cloud upload failed");
    const j = await res.json();
    const thumb = type === "VIDEO" ? String(j.secure_url).replace(/\.\w+$/, ".jpg") : undefined;
    return { url: j.secure_url, thumbnailUrl: thumb, type };
  }

  if (process.env.NODE_ENV === "production") throw new Error("Cloud storage is not configured");
  const ext = file.type.split("/")[1].replace("quicktime", "mov");
  const name = `${crypto.randomUUID()}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return { url: `/uploads/${name}`, type };
}
