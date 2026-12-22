import { Suspense } from "react";
import { redirect } from "next/navigation";
import Image from "next/image";
import AuthForm from "@/components/AuthForm";
import { getUser, isStaff } from "@/lib/auth";
import { getContent } from "@/lib/content";

export const metadata = { title: "Create account" };
export default async function Page() {
  const [user, hero] = await Promise.all([getUser(), getContent("home.hero")]);
  if (user) redirect(isStaff(user) ? "/admin" : "/account");
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center px-6 pb-16 pt-32 sm:px-16"><div className="mx-auto w-full max-w-md">
        <p className="eyebrow">Create account</p><h1 className="h-display mt-4 text-5xl">Join the trail.</h1><p className="mb-10 mt-4 text-charcoal/70">Create an account to book experiences and share your photos.</p>
        <Suspense><AuthForm mode="register" /></Suspense></div></div>
      <div className="relative m-6 hidden overflow-hidden mask-leaf-rev lg:block"><Image src={hero.image} alt="" fill sizes="50vw" className="object-cover" /></div>
    </div>
  );
}
