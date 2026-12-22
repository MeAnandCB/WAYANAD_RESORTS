"use client";
export type ApiResult<T = any> = { ok: boolean; status: number; data: T; error?: string; fields?: Record<string, string> };

export async function api<T = any>(url: string, method: string, body?: unknown): Promise<ApiResult<T>> {
  try {
    const r = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
    const data = await r.json().catch(() => ({}));
    return { ok: r.ok, status: r.status, data, error: r.ok ? undefined : data.error ?? "Something went wrong", fields: data.fields };
  } catch {
    return { ok: false, status: 0, data: {} as T, error: "Network problem — check your connection and try again." };
  }
}

export const safeNext = (n: string | null | undefined, fallback: string) => (n && n.startsWith("/") && !n.startsWith("//") ? n : fallback);

export async function uploadFile(file: File): Promise<{ url: string; thumbnailUrl?: string; type: "IMAGE" | "VIDEO" }> {
  const fd = new FormData(); fd.append("file", file);
  const r = await fetch("/api/upload", { method: "POST", body: fd });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? "Upload failed");
  return j;
}
