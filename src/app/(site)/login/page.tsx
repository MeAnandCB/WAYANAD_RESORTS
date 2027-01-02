import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";
import { getUser, isStaff } from "@/lib/auth";

export const metadata = { title: "Sign in" };
export default async function Page() {
  const user = await getUser();
  if (user) redirect(isStaff(user) ? "/admin" : "/account");
  return (
    <AuthShell eyebrow="Sign in" title="Welcome back." intro="Sign in to manage your bookings and saved trips.">
      <Suspense><AuthForm mode="login" /></Suspense>
    </AuthShell>
  );
}
