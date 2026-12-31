import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent, listEvents } from "@/lib/queries";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate, fmtRange, inr } from "@/lib/utils";
import { ParallaxImage, Reveal } from "@/components/ui/motion";
import MediaGrid from "@/components/MediaGrid";
import GoogleMap from "@/components/GoogleMap";
import FavoriteButton from "@/components/FavoriteButton";
import EventCard from "@/components/EventCard";
import ProgramDetail from "@/components/ProgramDetail";
import { Cal, Check, Pin, Star, Users } from "@/components/icons";
import { getContent } from "@/lib/content";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  return e ? { title: e.title, description: e.summary, openGraph: { images: [e.coverImage] } } : {};
}

export default async function EventPage({ params }: P) {
  const { slug } = await params;
  const e = await getEvent(slug);
  if (!e) notFound();
  if (e.isComingSoon) {
    const [hero, contact] = await Promise.all([getContent("home.hero"), getContent("site.contact")]);
    return <ProgramDetail program={e} image={hero.image} contact={contact} />;
  }
  const [user, policy, more] = await Promise.all([getUser(), getContent("site.policy"), listEvents({ category: undefined }, 4)]);
  const saved = user ? !!(await db.favorite.findUnique({ where: { userId_eventId: { userId: user.id, eventId: e.id } } })) : false;
  const canReview = user ? !!(await db.booking.findFirst({ where: { userId: user.id, eventId: e.id, status: "CONFIRMED" } })) && e.startDate < new Date() : false;
  const open = e.status === "PUBLISHED" && e.available > 0 && e.startDate > new Date() && (!e.bookingDeadline || e.bookingDeadline > new Date());
  const closedReason = e.status === "COMPLETED" ? "This event has taken place" : e.available <= 0 ? "Sold out" : "Booking closed";
  const avg = e.reviews.length ? e.reviews.reduce((a, r) => a + r.rating, 0) / e.reviews.length : 0;
  const schedule = (e.schedule as { day: string; time: string; title: string; detail: string }[]) ?? [];
  const faqs = (e.faqs as { q: string; a: string }[]) ?? [];
  const days = [...new Set(schedule.map((s) => s.day))];
  const gallery = e.media.filter((m) => !m.isCommunity || m.status === "APPROVED");

  return (
    <article>
      <header className="relative h-[78svh] min-h-[520px] overflow-hidden bg-forest-dark text-paper">
        {e.coverVideo ? <video src={e.coverVideo} poster={e.coverImage} autoPlay muted loop playsInline className="h-full w-full object-cover" aria-hidden /> : <Image src={e.coverImage} alt="" fill priority sizes="100vw" className="object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/30" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-14">
          <p className="eyebrow !text-paper/75">{e.category.name} · {e.difficulty ? e.difficulty.charAt(0) + e.difficulty.slice(1).toLowerCase() : "All levels"}</p>
          <h1 className="h-display mt-4 max-w-4xl text-5xl sm:text-7xl">{e.title}</h1>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-paper/85">
            <span className="flex items-center gap-2"><Cal width={17} height={17} />{fmtRange(e.startDate, e.durationDays)} · {e.durationNights}N/{e.durationDays}D</span>
            <Link href={`/resorts/${e.resort.slug}`} className="flex items-center gap-2 link-u"><Pin width={17} height={17} />{e.resort.name}, {e.resort.location}</Link>
            {avg > 0 && <span className="flex items-center gap-2"><Star width={16} height={16} />{avg.toFixed(1)} ({e.reviews.length})</span>}
          </div>
        </div>
        <FavoriteButton eventId={e.id} saved={saved} className="absolute right-6 top-24" />
      </header>

      <div className="container-x grid gap-14 py-20 lg:grid-cols-[1fr_380px] lg:gap-24">
        <div className="space-y-24">
          <Reveal><p className="eyebrow">The experience</p><p className="h-display mt-4 text-3xl sm:text-4xl">{e.summary}</p>
            <div className="prose-ww mt-8 max-w-2xl">{e.description.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}</div></Reveal>

          {e.activities.length > 0 && <section><p className="eyebrow">Activities</p>
            <ul className="mt-6 flex flex-wrap gap-3">{e.activities.map((a) => <li key={a} className="rounded-full border border-forest/25 bg-forest-tint px-5 py-2.5 text-sm text-forest-dark">{a}</li>)}</ul></section>}

          {schedule.length > 0 && <section><p className="eyebrow">Schedule</p>
            <div className="mt-8 space-y-10">{days.map((d) => (
              <div key={d}><h3 className="font-display text-2xl">{d}</h3>
                <ol className="mt-4 border-l border-forest/30">{schedule.filter((s) => s.day === d).map((s, i) => (
                  <li key={i} className="relative pb-7 pl-8 last:pb-0"><span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-forest" />
                    <p className="text-xs uppercase tracking-widest text-stone">{s.time}</p><p className="mt-1 font-medium">{s.title}</p><p className="text-sm text-charcoal/70">{s.detail}</p></li>))}</ol></div>))}</div></section>}

          <section className="grid gap-10 sm:grid-cols-2">
            {e.accommodation && <div><p className="eyebrow">Stay</p><p className="mt-4 leading-relaxed text-charcoal/85">{e.accommodation}</p></div>}
            {e.food && <div><p className="eyebrow">Food</p><p className="mt-4 leading-relaxed text-charcoal/85">{e.food}</p></div>}
            {e.amenities.length > 0 && <div className="sm:col-span-2"><p className="eyebrow">Included</p><ul className="mt-5 grid gap-3 sm:grid-cols-2">{e.amenities.map((a) => <li key={a} className="flex items-center gap-3 text-sm"><Check width={18} height={18} className="text-forest" />{a}</li>)}</ul></div>}
          </section>

          {gallery.length > 0 && <section><p className="eyebrow mb-8">Gallery</p><MediaGrid items={gallery.map((m) => ({ id: m.id, type: m.type, url: m.url, thumbnailUrl: m.thumbnailUrl, caption: m.caption }))} /></section>}

          <section><p className="eyebrow mb-6">Where</p>
            <div className="mb-6 grid items-center gap-6 sm:grid-cols-[200px_1fr]"><ParallaxImage src={e.resort.coverImage} alt={e.resort.name} className="mask-blob aspect-square" sizes="200px" />
              <div><h3 className="font-display text-3xl">{e.resort.name}</h3><p className="mt-2 text-charcoal/70">{e.resort.tagline}</p><Link href={`/resorts/${e.resort.slug}`} className="link-u mt-3 inline-block text-sm">About the resort →</Link></div></div>
            <GoogleMap lat={e.resort.latitude} lng={e.resort.longitude} query={e.resort.mapQuery} title={e.resort.name} /></section>

          {faqs.length > 0 && <section><p className="eyebrow mb-6">Good to know</p>
            <div className="divide-y divide-ink/10 border-y border-ink/10">{faqs.map((f, i) => (
              <details key={i} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl">{f.q}<span className="text-2xl text-forest transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-charcoal/75">{f.a}</p></details>))}
              <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl">Cancellation policy<span className="text-2xl text-forest transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-charcoal/75">{policy.text}</p></details></div></section>}

          <section><div className="mb-8 flex items-end justify-between"><p className="eyebrow">Reviews</p>{avg > 0 && <p className="font-display text-3xl">{avg.toFixed(1)} <span className="text-base text-stone">/ 5</span></p>}</div>
            {e.reviews.length === 0 ? <p className="text-charcoal/60">No reviews yet.</p> : <div className="grid gap-6 sm:grid-cols-2">{e.reviews.map((r) => (
              <figure key={r.id} className="rounded-[28px] bg-mist/70 p-7"><div className="flex gap-0.5 text-forest">{Array.from({ length: 5 }, (_, k) => <Star key={k} filled={k < r.rating} width={14} height={14} />)}</div>
                {r.title && <p className="mt-3 font-medium">{r.title}</p>}<blockquote className="mt-2 text-sm leading-relaxed text-charcoal/80">{r.body}</blockquote><figcaption className="mt-4 text-xs text-stone">{r.user.name} · {fmtDate(r.createdAt, { month: "short", year: "numeric" })}</figcaption></figure>))}</div>}
            {canReview && <Link href="/account/bookings" className="btn btn-line mt-8">Write your review</Link>}</section>
        </div>

        {/* Booking panel */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="mask-tab bg-white p-8 shadow-[0_30px_80px_-30px_rgba(18,20,18,.25)] ring-1 ring-ink/5">
            <p className="font-display text-4xl font-light">{inr(e.pricePerPerson)}<span className="ml-2 text-sm text-stone">per person</span></p>
            <dl className="mt-6 space-y-4 border-t border-ink/10 pt-6 text-sm">
              <div className="flex justify-between"><dt className="text-stone">Dates</dt><dd className="text-right">{fmtRange(e.startDate, e.durationDays)}</dd></div>
              <div className="flex justify-between"><dt className="text-stone">Check-in</dt><dd>{fmtDate(e.startDate, { hour: "numeric", minute: "2-digit" })}</dd></div>
              {e.bookingDeadline && <div className="flex justify-between"><dt className="text-stone">Book by</dt><dd>{fmtDate(e.bookingDeadline)}</dd></div>}
              <div className="flex justify-between"><dt className="text-stone">Seats left</dt><dd className={e.available <= 5 ? "font-medium text-forest" : ""}>{e.available} of {e.maxParticipants}</dd></div>
            </dl>
            {open ? <Link href={`/book/${e.slug}`} className="btn btn-green mt-7 w-full">Reserve seats</Link> : <button disabled className="btn btn-dark mt-7 w-full">{closedReason}</button>}
            <p className="mt-4 flex items-center gap-2 text-xs text-stone"><Users width={15} height={15} />Secure payment via Razorpay · Pay once, we handle the rest</p>
          </div>
        </aside>
      </div>

      {more.filter((m) => m.id !== e.id).length > 0 && (
        <section className="container-x pb-10"><p className="eyebrow mb-8">You might also like</p>
          <div className="grid gap-8 sm:grid-cols-3">{more.filter((m) => m.id !== e.id).slice(0, 3).map((m, i) => <EventCard key={m.id} event={m} index={i} className="md:!mt-0" />)}</div></section>
      )}
    </article>
  );
}
