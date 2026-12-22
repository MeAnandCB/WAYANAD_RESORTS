import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import EventCard from "@/components/EventCard";
import SectionHead from "@/components/SectionHead";
import MediaGrid from "@/components/MediaGrid";
import Testimonials from "@/components/Testimonials";
import SubscribeForm from "@/components/SubscribeForm";
import { Counter, DriftText, HScroll, LineReveal, Magnetic, Marquee, ParallaxImage, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { Arrow, Insta, Pin, Cal, Users } from "@/components/icons";
import { communityMedia, highlights, listCategories, listEvents, listResorts, testimonials } from "@/lib/queries";
import { getContent } from "@/lib/content";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate, fmtRange, inr } from "@/lib/utils";

export default async function Home() {
  const [hero, events, resorts, cats, community, past, quotes, insta, user] = await Promise.all([
    getContent("home.hero"), listEvents({}, 12), listResorts(true), listCategories(), communityMedia(9), highlights(), testimonials(), getContent("site.instagram"), getUser(),
  ]);
  const saved = user ? new Set((await db.favorite.findMany({ where: { userId: user.id }, select: { eventId: true } })).map((f) => f.eventId)) : new Set<string>();
  const featured = events.filter((e) => e.isFeatured);
  const rail = (featured.length >= 3 ? featured : events).slice(0, 6);
  const spot = events[0];
  const handle = (await getContent("site.contact")).instagram;
  const [evCount, guestAgg] = await Promise.all([db.event.count({ where: { status: { in: ["PUBLISHED", "COMPLETED"] } } }), db.booking.aggregate({ where: { status: "CONFIRMED" }, _sum: { seats: true } }).catch(() => ({ _sum: { seats: 0 } }))]);
  const stats = { events: evCount, resorts: resorts.length, guests: Math.max(guestAgg._sum.seats ?? 0, 0) };

  return (
    <>
      <Hero c={hero} cats={cats.map((c) => ({ slug: c.slug, name: c.name }))} stats={stats} next={spot ? { title: spot.title, slug: spot.slug, date: fmtRange(spot.startDate, spot.durationDays) } : null} />
      <Marquee items={["Lakeside camping", "Summit treks", "Waterfall trails", "Bonfire nights", "Jungle walks", "Tea-estate trails", "Cave explorations"]} />

      {/* Intro — editorial, asymmetrical */}
      <section className="container-x grid items-center gap-14 py-28 lg:grid-cols-12 lg:py-40">
        <div className="lg:col-span-6 lg:pr-10">
          <Reveal><p className="eyebrow">Camp · Trek · Explore</p></Reveal>
          <LineReveal className="h-display mt-5 text-4xl sm:text-6xl lg:text-7xl" lines={["Pitch the tent.", "Climb the ridge.", <em key="x" className="text-forest">Find the hidden Wayanad.</em>]} />
          <Reveal delay={0.2}><p className="mt-8 max-w-lg leading-relaxed text-charcoal/80">We run our own guided camping nights, treks and exploration trails across Wayanad — at permitted camp sites, lakesides and trailheads. You choose a date; we bring the tents, the guide, the fire and the food.</p></Reveal>
          <Reveal delay={0.3}><Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm link-u">How our trips work <Arrow width={17} height={17} /></Link></Reveal>
        </div>
        <div className="relative lg:col-span-6">
          <ParallaxImage src={resorts[0]?.coverImage ?? hero.image} alt="Wayanad landscape" className="mask-arch ml-auto aspect-[4/5] w-[78%]" priority />
          {resorts[1] && <ParallaxImage src={resorts[1].coverImage} alt="" className="mask-blob absolute -bottom-10 left-0 aspect-square w-[44%] border-[10px] border-paper" sizes="25vw" />}
        </div>
      </section>

      {/* Featured upcoming — horizontal scroll */}
      <section className="bg-mist/60 py-24 lg:py-0">
        <div className="container-x lg:hidden"><SectionHead eyebrow="Upcoming" title="Next camps & treks" href="/events" className="mb-10" /></div>
        <HScroll className="items-center lg:items-center">
          <div className="hidden w-[420px] shrink-0 lg:block">
            <p className="eyebrow">Upcoming</p>
            <h2 className="h-display mt-5 text-6xl">Next camps &amp; treks</h2>
            <p className="mt-6 text-charcoal/75">Scroll sideways through our next camping nights, summit treks and trail days.</p>
            <Link href="/events" className="btn btn-dark mt-8">All camps &amp; treks <Arrow width={18} height={18} /></Link>
          </div>
          {rail.map((e, i) => <div key={e.id} className="w-[78vw] max-w-[340px] shrink-0 snap-center lg:w-[360px]"><EventCard event={e} index={i} saved={saved.has(e.id)} className="md:!mt-0" /></div>)}
        </HScroll>
      </section>

      {/* Creative event showcase */}
      {spot && (
        <section className="container-x py-28 lg:py-40">
          <div className="relative grid gap-10 lg:grid-cols-12">
            <ParallaxImage src={spot.coverImage} alt={spot.title} className="mask-soft aspect-[4/5] lg:col-span-6 lg:aspect-[5/6]" />
            <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
              <Reveal><p className="eyebrow">Spotlight · {spot.category.name}</p></Reveal>
              <Reveal delay={0.08}><h2 className="h-display mt-5 text-4xl sm:text-6xl">{spot.title}</h2></Reveal>
              <Reveal delay={0.16}><p className="mt-6 max-w-md leading-relaxed text-charcoal/80">{spot.summary}</p></Reveal>
              <Stagger className="mt-8 grid grid-cols-3 gap-4 border-y border-ink/10 py-6 text-sm">
                <StaggerItem><Cal width={18} height={18} className="text-forest" /><p className="mt-2">{fmtRange(spot.startDate, spot.durationDays)}</p></StaggerItem>
                <StaggerItem><Pin width={18} height={18} className="text-forest" /><p className="mt-2">{spot.resort.name}</p></StaggerItem>
                <StaggerItem><Users width={18} height={18} className="text-forest" /><p className="mt-2">{spot.available} seats left</p></StaggerItem>
              </Stagger>
              <Reveal delay={0.2}><div className="mt-8 flex items-center gap-6"><Link href={`/events/${spot.slug}`} className="btn btn-green">Reserve — {inr(spot.pricePerPerson)}</Link><Link href="/events" className="link-u text-sm">More dates</Link></div></Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Categories — flowing organic tiles */}
      <section className="container-x pb-28 lg:pb-40">
        <SectionHead eyebrow="Pick your trail" title="Camp. Trek. Explore." className="mb-14" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
          {cats.map((c, i) => {
            const lone = cats.length % 2 === 1 && i === cats.length - 1; // fill the last row on phones
            return (
              <Reveal key={c.id} delay={i * 0.07} className={lone ? "col-span-2 sm:col-span-1" : ""}>
                <Link href={`/events?category=${c.slug}`} className={`group relative block aspect-[3/4] overflow-hidden rounded-[28px] bg-mist ${lone ? "max-sm:aspect-[16/10]" : ""}`}>
                  {c.imageUrl && <Image src={c.imageUrl} alt="" fill sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent transition-colors group-hover:from-forest-dark/85" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-paper">
                    <div>
                      <p className="font-display text-xl leading-tight sm:text-2xl">{c.name}</p>
                      <p className="mt-1 text-xs text-paper/75">{c._count.events} upcoming</p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-paper/40 transition group-hover:bg-paper group-hover:text-ink"><Arrow width={16} height={16} /></span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Cinematic full-bleed interlude */}
      <section className="relative h-[90svh] min-h-[560px] overflow-hidden bg-ink text-paper">
        <ParallaxImage src="/images/wayanad/misty-valley.jpg" alt="" className="!absolute inset-0 h-full w-full" sizes="100vw" strength={14} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/50" />
        <div className="container-x relative flex h-full flex-col justify-between py-16 sm:py-24">
          <DriftText className="font-display text-[22vw] font-light italic leading-none text-paper/10">camp · climb · wander</DriftText>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <LineReveal className="h-display text-4xl sm:text-6xl lg:col-span-8 lg:text-7xl" lines={["The hills don't need", <em key="a">improving.</em>, "Just a good place to pitch a tent."]} />
            <Reveal className="lg:col-span-4"><p className="text-paper/80">Hand-vetted camp sites, trailheads and lakesides — each with written permission, each with a story.</p><Magnetic className="mt-6"><Link href="/resorts" className="btn btn-light">See the camp sites <Arrow width={18} height={18} /></Link></Magnetic></Reveal>
          </div>
        </div>
      </section>

      {/* Resorts — editorial staggered */}
      <section className="bg-forest-dark py-28 text-paper lg:py-40">
        <div className="container-x">
          <SectionHead eyebrow="Base camps" title={<>Camp sites &amp; stays,<br />hand-picked.</>} href="/resorts" cta="All camps &amp; stays" className="[&_.eyebrow]:!text-paper/60 [&_a]:text-paper" />
          <div className="mt-20 space-y-24 lg:space-y-32">
            {resorts.slice(0, 3).map((r, i) => (
              <div key={r.id} className={`grid items-center gap-8 lg:grid-cols-12 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <ParallaxImage src={r.coverImage} alt={r.name} className={`lg:col-span-7 ${i % 2 ? "mask-leaf-rev" : "mask-leaf"} aspect-[16/11]`} />
                <Reveal className={`lg:col-span-4 ${i % 2 ? "lg:col-start-2" : "lg:col-start-9"}`}>
                  <p className="eyebrow !text-paper/50">0{i + 1} · {r.location}</p>
                  <h3 className="h-display mt-4 text-4xl sm:text-5xl">{r.name}</h3>
                  <p className="mt-4 text-paper/70">{r.tagline}</p>
                  <p className="mt-2 text-sm text-paper/50">{r._count.events} upcoming trip{r._count.events === 1 ? "" : "s"}</p>
                  <Link href={`/resorts/${r.slug}`} className="mt-7 inline-flex items-center gap-2 text-sm link-u">Explore this camp <Arrow width={17} height={17} /></Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous event highlights */}
      {past.length > 0 && (
        <section className="container-x py-28 lg:py-40">
          <SectionHead eyebrow="Previously" title="Highlights from the trail" href="/videos" cta="Watch the trails" className="mb-14" />
          <Stagger className="grid gap-6 md:grid-cols-12">
            {past.slice(0, 3).map((e, i) => (
              <StaggerItem key={e.id} className={["md:col-span-7", "md:col-span-5 md:mt-20", "md:col-span-6 md:col-start-4"][i]}>
                <Link href={`/events/${e.slug}`} className="group block">
                  <div className={`relative overflow-hidden ${["aspect-[16/10] mask-soft", "aspect-[4/5] mask-arch", "aspect-[16/8] mask-pill"][i]}`}>
                    <Image src={e.coverImage} alt="" fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between px-2"><h3 className="font-display text-2xl font-light">{e.title}</h3><span className="text-xs text-charcoal/60">{fmtDate(e.startDate, { month: "short", year: "numeric" })}</span></div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* Community */}
      <section className="bg-mist/60 py-28 lg:py-36">
        <div className="container-x">
          <SectionHead eyebrow="Community" title="Seen through your lenses" href="/community" cta="Open gallery" className="mb-14" />
          <MediaGrid items={community.map((m) => ({ id: m.id, type: m.type, url: m.url, thumbnailUrl: m.thumbnailUrl, caption: m.caption, by: m.submitter?.name }))} />
        </div>
      </section>

      {/* Testimonials */}
      {quotes.length > 0 && <section className="container-x py-32 lg:py-44"><Testimonials items={quotes} /></section>}

      {/* Instagram */}
      <section className="pb-24">
        <div className="container-x mb-8 flex items-end justify-between">
          <div><p className="eyebrow">Instagram</p><a href={`https://instagram.com/${handle}`} target="_blank" rel="noopener noreferrer" className="h-display mt-3 inline-flex items-center gap-3 text-3xl link-u sm:text-4xl"><Insta width={30} height={30} />@{handle}</a></div>
        </div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 sm:px-8 lg:px-14">
          {insta.posts.map((p: { image: string; link: string }, i: number) => (
            <a key={i} href={p.link} target="_blank" rel="noopener noreferrer" className={`group relative h-64 w-52 shrink-0 overflow-hidden sm:h-80 sm:w-64 ${["mask-arch", "mask-blob", "mask-leaf", "mask-arch-rev"][i % 4]}`} aria-label="View on Instagram">
              <Image src={p.image} alt="" fill sizes="260px" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-forest/0 text-paper opacity-0 transition group-hover:bg-forest/50 group-hover:opacity-100"><Insta width={28} height={28} /></span>
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-x">
        <div className="mask-soft flex flex-col items-start justify-between gap-10 bg-forest-tint px-8 py-16 sm:px-16 lg:flex-row lg:items-center">
          <div><p className="eyebrow">Newsletter</p><h2 className="h-display mt-4 text-4xl sm:text-5xl">First to know,<br />first to book.</h2></div>
          <SubscribeForm />
        </div>
      </section>
    </>
  );
}
