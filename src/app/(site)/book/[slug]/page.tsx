import { notFound, redirect } from "next/navigation";
import BookingFlow from "@/components/BookingFlow";
import { getEvent } from "@/lib/queries";
import { getUser } from "@/lib/auth";

export const metadata = { title: "Book", robots: { index: false } };
export default async function Book({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [e, user] = await Promise.all([getEvent(slug), getUser()]);
  if (!e) notFound();
  if (!user) redirect(`/login?next=/book/${slug}`);
  if (e.isComingSoon || e.status !== "PUBLISHED" || e.available <= 0 || e.startDate <= new Date() || (e.bookingDeadline && e.bookingDeadline <= new Date())) redirect(`/events/${slug}`);
  return (
    <div className="container-x pb-10 pt-36">
      <p className="eyebrow">Reserve</p><h1 className="h-display mb-12 mt-3 text-5xl">Almost there.</h1>
      <BookingFlow user={{ name: user.name, email: user.email, phone: user.phone ?? "" }} event={{ id: e.id, title: e.title, slug: e.slug, price: e.pricePerPerson, available: e.available, startDate: e.startDate.toISOString(), durationDays: e.durationDays, resort: e.resort.name, cover: e.coverImage }} />
    </div>
  );
}
