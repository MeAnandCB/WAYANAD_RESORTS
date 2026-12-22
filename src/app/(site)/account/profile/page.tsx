import { ProfileForm, PasswordForm } from "@/components/ProfileForms";
import { getUser } from "@/lib/auth";
export const metadata = { title: "Profile & settings" };
export default async function Profile() {
  const u = (await getUser())!;
  return (
    <div className="max-w-3xl space-y-14"><div><p className="eyebrow">Settings</p><h1 className="h-display mt-3 text-5xl">Profile</h1></div>
      <ProfileForm u={{ name: u.name, email: u.email, phone: u.phone ?? "", city: u.city ?? "", emergencyContact: u.emergencyContact ?? "", marketingOptIn: u.marketingOptIn }} />
      <div className="border-t border-ink/10 pt-12"><h2 className="mb-6 font-display text-3xl">Password</h2><PasswordForm /></div></div>
  );
}
