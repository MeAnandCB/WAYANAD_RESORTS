import { createHash } from "node:crypto";
import { cache } from "react";
import { db } from "./db";

// Needs a Business or Creator account. Supports both kinds of Meta token:
// "IG..." from Instagram Login (older apps), anything else from Unified Login (new apps).
const API = "https://graph.instagram.com";
const UNIFIED_API = "https://graph.facebook.com/v26.0";
// Kept out of CMS_KEYS so the admin content editor can never read or overwrite it.
const STORE_KEY = "secret.instagram";
const REFRESH_AFTER_MS = 7 * 86400000;

export type InstaPost = { image: string; link: string; caption?: string; isVideo?: boolean; live?: boolean };

// Long-lived tokens expire after 60 days, so renew weekly and keep the new one in the database.
async function accessToken() {
  const env = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!env) return null;
  // Unified Login tokens cannot be renewed here; their expiry is set in the Meta app configuration.
  if (!env.startsWith("IG")) return env;
  // A token newly pasted into the env replaces whatever was stored for the old one.
  const source = createHash("sha256").update(env).digest("hex");
  try {
    const row = await db.contentBlock.findUnique({ where: { key: STORE_KEY } });
    const saved = row?.value as { token?: string; source?: string } | undefined;
    const current = saved?.source === source && saved.token ? saved : null;
    if (current && Date.now() - row!.updatedAt.getTime() < REFRESH_AFTER_MS) return current.token!;

    const token = current?.token ?? env;
    const res = await fetch(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    // A token under 24 hours old cannot be refreshed yet; keep using it and try again later.
    const next: string = res.ok ? (await res.json()).access_token ?? token : token;
    if (res.ok) {
      const value = { token: next, source };
      await db.contentBlock.upsert({ where: { key: STORE_KEY }, create: { key: STORE_KEY, value }, update: { value } });
    }
    return next;
  } catch {
    return env;
  }
}

// Where to read the media from. Unified Login has no "/me/media", so look up the account ID first.
async function mediaUrl(token: string) {
  if (token.startsWith("IG")) return `${API}/me/media`;
  const res = await fetch(`${UNIFIED_API}/me/assigned_instagram_accounts?fields=id,username&access_token=${encodeURIComponent(token)}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
  if (!res.ok) {
    console.error("Instagram account lookup failed with status", res.status);
    return null;
  }
  const body = (await res.json()) as { id?: string; data?: { id: string }[] };
  const id = body.data?.[0]?.id ?? body.id;
  return id ? `${UNIFIED_API}/${id}/media` : null;
}

/** Latest posts from the connected account. Empty when not connected or Instagram is unreachable. */
export const instagramPosts = cache(async (limit = 12): Promise<InstaPost[]> => {
  const token = await accessToken();
  if (!token) return [];
  try {
    const fields = "caption,media_type,media_url,thumbnail_url,permalink";
    const url = await mediaUrl(token);
    if (!url) return [];
    const res = await fetch(`${url}?fields=${fields}&limit=${limit}&access_token=${encodeURIComponent(token)}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) {
      console.error("Instagram feed failed with status", res.status);
      return [];
    }
    const { data = [] } = (await res.json()) as { data?: { caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string }[] };
    return data.flatMap((m) => {
      const isVideo = m.media_type === "VIDEO";
      const image = isVideo ? m.thumbnail_url : m.media_url;
      return image ? [{ image, link: m.permalink, caption: m.caption, isVideo, live: true }] : [];
    });
  } catch {
    console.error("Instagram feed could not be reached");
    return [];
  }
});
