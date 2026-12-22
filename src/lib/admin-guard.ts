import { redirect } from "next/navigation";
import { can, getUser, isStaff } from "./auth";

/** Server-component guard for admin pages (the API enforces the same permission independently). */
export async function requirePageAdmin(perm: string) {
  const u = await getUser();
  if (!u) redirect("/login?next=/admin");
  if (!isStaff(u)) redirect("/account");
  if (!can(u, perm)) redirect("/admin?denied=1");
  return u;
}
