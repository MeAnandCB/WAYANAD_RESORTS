import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** For uptime monitors: 200 when the site can reach its database, 503 when it cannot. */
export async function GET() {
  const started = Date.now();
  let database = "ok";
  try {
    await db.$queryRaw`SELECT 1`;
  } catch {
    database = "unreachable";
  }
  const healthy = database === "ok";
  return Response.json(
    { status: healthy ? "ok" : "error", database, responseMs: Date.now() - started, time: new Date().toISOString() },
    { status: healthy ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
