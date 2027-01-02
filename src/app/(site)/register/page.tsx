import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";
import { getUser, isStaff } from "@/lib/auth";

export const metadata = { title: "Create account" };
export default async function Page() {
  const user = await getUser();
  if (user) redirect(isStaff(user) ? "/admin" : "/account");
  return (
    <AuthShell eyebrow="Create account" title="Join the trail." intro="Create an account to book experiences and share your photos.">
      <Suspense><AuthForm mode="register" /></Suspense>
    </AuthShell>
  );
}
