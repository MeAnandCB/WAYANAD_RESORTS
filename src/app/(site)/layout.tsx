import Navbar from "@/components/Navbar";
import { ScrollProgress } from "@/components/ui/motion";
import Footer from "@/components/Footer";
import { getUser, isStaff } from "@/lib/auth";
import { getContent } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, contact] = await Promise.all([getUser(), getContent("site.contact")]);
  return (
    <>
      <ScrollProgress />
      <Navbar user={user ? { name: user.name, isStaff: isStaff(user) } : null} />
      <main id="main">{children}</main>
      <Footer contact={contact} />
    </>
  );
}
