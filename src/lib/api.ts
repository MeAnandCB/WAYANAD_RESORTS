import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";

export class ApiError extends Error {
  constructor(public status: number, message: string, public details?: unknown) { super(message); }
}

type Handler<C> = (req: Request, ctx: C) => Promise<Response | Record<string, unknown> | unknown[]>;

/** Wraps a route handler: same-origin check on writes, uniform error handling, JSON output. */
export function route<C = { params: Promise<Record<string, string>> }>(fn: Handler<C>) {
  return async (req: Request, ctx: C) => {
    try {
      if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
        const origin = req.headers.get("origin");
        const host = req.headers.get("host");
        const isWebhook = new URL(req.url).pathname.endsWith("/payments/webhook");
        if (!isWebhook && origin && host && new URL(origin).host !== host) throw new ApiError(403, "Cross-origin request blocked");
      }
      const out = await fn(req, ctx);
      return out instanceof Response ? out : NextResponse.json(out);
    } catch (e) {
      if (e instanceof ApiError) return NextResponse.json({ error: e.message, details: e.details }, { status: e.status });
      if (e instanceof ZodError) {
        const fields = Object.fromEntries(e.issues.map((i) => [i.path.join(".") || "_", i.message]));
        return NextResponse.json({ error: "Please check the highlighted fields", fields }, { status: 400 });
      }
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === "P2002") return NextResponse.json({ error: "That value is already in use" }, { status: 409 });
        if (e.code === "P2025") return NextResponse.json({ error: "Record not found" }, { status: 404 });
        if (e.code === "P2003") return NextResponse.json({ error: "This record is linked to other data and can't be removed" }, { status: 409 });
      }
      console.error("[api]", req.method, req.url, e);
      return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
    }
  };
}

export async function body<T>(req: Request, schema: { parse: (v: unknown) => T }): Promise<T> {
  let raw: unknown;
  try { raw = await req.json(); } catch { throw new ApiError(400, "Invalid JSON body"); }
  return schema.parse(raw);
}

// Tiny in-memory rate limiter (per instance). Swap for Redis/Upstash when running multiple instances.
const hits = new Map<string, { n: number; t: number }>();
export function rateLimit(req: Request, key: string, max = 10, windowMs = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const k = `${key}:${ip}`;
  const now = Date.now();
  const h = hits.get(k);
  if (!h || now - h.t > windowMs) { hits.set(k, { n: 1, t: now }); return; }
  if (++h.n > max) throw new ApiError(429, "Too many attempts. Please wait a minute and try again.");
}
