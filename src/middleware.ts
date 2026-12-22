import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Coarse gate: unauthenticated visitors never reach /account or /admin. Fine-grained role and
// permission checks are re-done against the database in layouts and API routes.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("ww_session")?.value;
  let role: string | null = null;
  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 16 ? process.env.AUTH_SECRET : "dev-only-insecure-secret-change-me");
      role = String((await jwtVerify(token, secret)).payload.role);
    } catch { /* invalid or expired */ }
  }
  if (!role) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(pathname + req.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }
  if (pathname.startsWith("/admin") && role === "USER") return NextResponse.redirect(new URL("/account", req.url));
  return NextResponse.next();
}
export const config = { matcher: ["/account/:path*", "/admin/:path*", "/book/:path*"] };
