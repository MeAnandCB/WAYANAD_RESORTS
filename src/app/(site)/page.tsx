import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import Embers from "@/components/Embers";
import SectionHead from "@/components/SectionHead";
import Testimonials from "@/components/Testimonials";
import SubscribeForm from "@/components/SubscribeForm";
import Upcoming from "@/components/home/Upcoming";
import Gallery from "@/components/home/Gallery";
import ExploreTeaser from "@/components/home/ExploreTeaser";
import { LineReveal, Magnetic, Marquee, ParallaxImage, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { Arrow, Insta } from "@/components/icons";
import { communityMedia, listEvents, testimonials } from "@/lib/queries";
import { getContent } from "@/lib/content";
import { instagramPosts, type InstaPost } from "@/lib/instagram";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";

const reasons = [
  ["Meet new people", "Come alone or with friends. Shared trails and fire circles make introductions easy."],
  ["Discover unexplored places", "Valleys, waterfalls and viewpoints you would not find by yourself."],
  ["Experience nature", "Wake to mist, walk through forest and sleep under an open sky."],
  ["Build friendships", "The people who climb beside you tend to stay in your life."],
  ["Escape the routine", "Swap the screen and the commute for two or three days outdoors."],
  ["Make lasting memories", "The summit, the song, the 2 a.m. conversation. Those are the things you keep."],
];

export default async function Home() {
  const [hero, events, community, insta, contact, user, shots, feed, quotes] = await Promise.all([
    getContent("home.hero"), listEvents({}, 24), communityMedia(12), getContent("site.instagram"), getContent("site.contact"), getUser(),
    db.media.findMany({ where: { isHighlight: true, status: "APPROVED" }, orderBy: { createdAt: "desc" }, take: 12 }),
    instagramPosts(), testimonials(),
  ]);
  const saved = user ? (await db.favorite.findMany({ where: { userId: user.id }, select: { eventId: true } })).map((f) => f.eventId) : [];
  const handle = contact.instagram;
  // Live posts when connected, otherwise the ones picked in Admin → Content.
  const posts: InstaPost[] = feed.length ? feed : insta.posts;

  const shot = (m: { id: string; type: "IMAGE" | "VIDEO"; url: string; thumbnailUrl: string | null; caption: string | null }) => ({ id: m.id, type: m.type, url: m.url, thumbnailUrl: m.thumbnailUrl, caption: m.caption });
  const groups = [
    { label: "From the community", items: community.map((m) => ({ ...shot(m), by: m.submitter?.name })) },
    { label: "Past trips", items: shots.map(shot) },
  ];

  return (
    <>
      <Hero c={hero} />
      <Marquee items={["Gather session", "Trekking", "Campfire & music", "Storytelling", "Night jamming", "New friends"]} />

      <section id="experiences" className="container-x scroll-mt-20 py-24 lg:py-32">
        <SectionHead eyebrow="Upcoming experiences" title={<>Pick your weekend. <em className="text-forest">Bring yourself.</em></>} href={events.length > 1 ? "/events" : undefined} cta="Full calendar" className="mb-10" />
        <Upcoming events={events} saved={saved} />
      </section>

      <ExploreTeaser />

      {/* Why join us */}
      <section className="bg-sand py-24 lg:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Why join us" title={<>Six reasons to <em className="text-forest">lace up.</em></>} className="mb-12" />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([t, d], i) => (
              <StaggerItem key={t} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-[28px] bg-white p-8 transition duration-500 hover:-translate-y-2 hover:bg-forest hover:text-white hover:shadow-2xl">
                  <span className="font-accent text-6xl italic text-ember transition-colors group-hover:text-ember-light">{i + 1}</span>
                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">{d}</p>
                  <svg viewBox="0 0 120 60" className="absolute -right-2 top-6 h-14 w-28 text-forest/15 transition duration-700 group-hover:translate-x-[-10px] group-hover:text-white/25" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M2 56 36 16l18 22 14-16 50 34" /></svg>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Gallery, once there are real photos */}
      {groups.some((g) => g.items.length) && (
        <section id="gallery" className="container-x scroll-mt-20 pt-24 lg:pt-32">
          <SectionHead eyebrow="Gallery" title={<>From camps <em className="text-forest">and trails.</em></>} href="/community" cta="Open full gallery" className="mb-10" />
          <Gallery groups={groups} />
        </section>
      )}

      {quotes.length > 0 && <section className="container-x pt-28"><Testimonials items={quotes} /></section>}

      {/* Instagram */}
      <section className="py-24">
        <div className="container-x mb-8"><p className="eyebrow">Instagram</p><a href={`https://instagram.com/${handle}`} target="_blank" rel="noopener noreferrer" className="h-display mt-3 inline-flex items-center gap-3 text-3xl link-u sm:text-4xl"><Insta width={30} height={30} />@{handle}</a></div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 sm:px-8 lg:px-14">
          {posts.map((p, i) => (
            <a key={i} href={p.link} target="_blank" rel="noopener noreferrer" className="group relative h-64 w-52 shrink-0 overflow-hidden rounded-[28px] sm:h-72 sm:w-60" aria-label={p.caption ? `View on Instagram: ${p.caption.slice(0, 100)}` : "View on Instagram"}>
              <Image src={p.image} alt="" fill sizes="240px" unoptimized={p.live} className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-forest/50 text-white opacity-0 transition group-hover:opacity-100"><Insta width={28} height={28} /></span>
              {p.isVideo && <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-bold uppercase text-white">Reel</span>}
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-x pb-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[36px] bg-mist px-7 py-12 sm:px-14 lg:flex-row lg:items-center">
          <div><p className="eyebrow">Newsletter</p><h2 className="h-display mt-3 text-3xl sm:text-4xl">First to know, first to book.</h2></div>
          <SubscribeForm />
        </div>
      </section>

      {/* Final call to action */}
      <section className="relative -mb-32 overflow-hidden bg-ink text-white">
        <ParallaxImage src={hero.image} alt="" className="!absolute inset-0 h-full w-full" sizes="100vw" strength={10} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink/85" />
        <Embers count={20} />
        <div className="container-x relative flex min-h-[80svh] flex-col items-center justify-center py-28 text-center">
          <LineReveal className="h-display text-5xl sm:text-7xl lg:text-8xl" lines={["Your Next Adventure", <em key="w" className="text-sand">Is Waiting.</em>]} />
          <Reveal delay={0.2}><p className="mx-auto mt-6 max-w-lg text-white/85">Pack light and come find your people. We will keep the fire going.</p></Reveal>
          <Reveal delay={0.3} className="mt-9 flex flex-wrap justify-center gap-3">
            <Magnetic><Link href="/events" className="btn btn-ember">See the program <Arrow width={18} height={18} /></Link></Magnetic>
            <Magnetic><Link href={user ? "/account" : "/register"} className="btn border border-white/50 text-white hover:bg-white hover:text-ink">{user ? "Go to my trips" : "Join the community"}</Link></Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}
