import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { ApiError } from "./api";

export const COOKIE = "ww_session";
const secretKey = () => {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) {
    if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET must be set (16+ chars)");
    return new TextEncoder().encode("dev-only-insecure-secret-change-me");
  }
  return new TextEncoder().encode(s);
};

export type SessionPayload = { uid: string; role: string };

export const hashPassword = (p: string) => bcrypt.hash(p, 12);
export const checkPassword = (p: string, h: string) => bcrypt.compare(p, h);

export async function createSession(uid: string, role: string) {
  const token = await new SignJWT({ uid, role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function readSession(): Promise<SessionPayload | null> {
  const t = (await cookies()).get(COOKIE)?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, secretKey());
    return { uid: String(payload.uid), role: String(payload.role) };
  } catch {
    return null;
  }
}

/** Current user, re-checked against the DB so deactivated users / role changes apply immediately. */
export async function getUser() {
  const s = await readSession();
  if (!s) return null;
  const user = await db.user.findUnique({ where: { id: s.uid }, include: { role: true } });
  if (!user || !user.isActive) return null;
  return user;
}

export type AuthedUser = NonNullable<Awaited<ReturnType<typeof getUser>>>;

export async function requireUser(): Promise<AuthedUser> {
  const u = await getUser();
  if (!u) throw new ApiError(401, "Please sign in to continue");
  return u;
}

export const can = (user: { role: { permissions: string[] } }, perm: string) =>
  user.role.permissions.includes("*") || user.role.permissions.includes(perm);

export const isStaff = (user: { role: { name: string } }) => user.role.name !== "USER";

export async function requirePermission(perm: string): Promise<AuthedUser> {
  const u = await requireUser();
  if (!isStaff(u) || !can(u, perm)) throw new ApiError(403, "You do not have permission to do this");
  return u;
}
