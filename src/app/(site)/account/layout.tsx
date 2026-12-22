import { redirect } from "next/navigation";
import AccountNav from "@/components/AccountNav";
import { getUser } from "@/lib/auth";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  if (!user) redirect("/login?next=/account");
  return (
    <div className="container-x grid gap-12 pb-10 pt-32 lg:grid-cols-[230px_1fr]">
      <AccountNav name={user.name} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
