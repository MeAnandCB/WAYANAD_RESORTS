"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { Counter, Magnetic } from "./ui/motion";
import { Arrow } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;
type Cat = { slug: string; name: string };

export default function Hero({ c, next, cats = [], stats }: {
  c: { eyebrow: string; headline: string; sub: string; image: string; video?: string; cta: string };
  next?: { title: string; slug: string; date: string } | null;
  cats?: Cat[];
  stats?: { events: number; resorts: number; guests: number };
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const router = useRouter();
  const [cat, setCat] = useState("");
  const [month, setMonth] = useState("");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const lines = c.headline.split(/(?<=[.!?])\s+/).filter(Boolean);

  function go(e: React.FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (cat) q.set("category", cat);
    if (month) { q.set("from", `${month}-01`); }
    router.push(`/events${q.size ? `?${q}` : ""}`);
  }

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[700px] overflow-hidden bg-forest-dark text-paper">
      {/* Photograph — slow Ken Burns push + scroll parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div className="absolute inset-0" initial={{ scale: 1.22 }} animate={reduce ? { scale: 1.08 } : { scale: [1.22, 1.08] }} transition={{ duration: 3.2, ease }}>
          <motion.div className="absolute inset-0" animate={reduce ? undefined : { scale: [1, 1.07, 1], x: ["0%", "-1.2%", "0%"] }} transition={{ duration: 36, repeat: Infinity, ease: "easeInOut" }}>
            {c.video
              ? <video className="h-full w-full object-cover" src={c.video} poster={c.image} autoPlay muted loop playsInline aria-hidden />
              : <Image src={c.image} alt="" fill priority quality={90} sizes="100vw" className="object-cover" />}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Drifting mist bands */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen" aria-hidden>
          <motion.div className="absolute -left-1/4 bottom-[8%] h-[38%] w-[150%] rounded-[50%] bg-white/20 blur-[90px]" animate={{ x: ["0%", "14%", "0%"] }} transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="absolute -right-1/4 bottom-[30%] h-[26%] w-[130%] rounded-[50%] bg-white/10 blur-[110px]" animate={{ x: ["0%", "-16%", "0%"] }} transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/0 to-ink/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_90%,rgba(18,20,18,.55),transparent_60%)]" />

      <motion.div style={{ opacity: fade, y: lift }} className="container-x relative flex h-full flex-col justify-end pb-10 pt-28 sm:pb-12">
        <motion.p initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 1, ease }} className="eyebrow flex items-center gap-3 !text-paper/85">
          <span className="h-px w-10 bg-paper/60" />{c.eyebrow}
        </motion.p>

        <h1 className="h-display mt-6 max-w-5xl text-[2.9rem] sm:text-7xl lg:text-[6.8rem]" aria-label={c.headline}>
          {lines.map((l, i) => (
            <span key={i} className="block overflow-hidden pb-[0.1em]" aria-hidden>
              <motion.span className={`block ${i % 2 ? "italic text-paper/90" : ""}`} initial={{ y: "108%", rotate: 3 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1.25, ease, delay: 0.45 + i * 0.16 }}>{l}</motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease }} className="lg:col-span-5">
            <p className="max-w-md text-base text-paper/85 sm:text-lg">{c.sub}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic><Link href="/events" className="btn btn-light">{c.cta} <Arrow width={18} height={18} /></Link></Magnetic>
              <Link href="/videos" className="btn border border-paper/40 text-paper backdrop-blur-sm hover:bg-paper/10">Watch the trails</Link>
            </div>
          </motion.div>

          {/* Glass quick-finder */}
          <motion.form onSubmit={go} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 1, ease }}
            className="flex flex-col gap-2 rounded-[36px] border border-paper/25 bg-ink/25 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full lg:col-span-7">
            <label className="flex-1 px-5 py-1.5"><span className="block text-[10px] font-semibold uppercase tracking-wider2 text-paper/60">I want to</span>
              <select value={cat} onChange={(e) => setCat(e.target.value)} className="w-full bg-transparent text-sm text-paper outline-none [&>option]:text-ink"><option value="">Camp, trek or explore</option>{cats.map((k) => <option key={k.slug} value={k.slug}>{k.name}</option>)}</select></label>
            <span className="hidden h-8 w-px bg-paper/20 sm:block" />
            <label className="flex-1 px-5 py-1.5"><span className="block text-[10px] font-semibold uppercase tracking-wider2 text-paper/60">From month</span>
              <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-full bg-transparent text-sm text-paper outline-none [color-scheme:dark]" /></label>
            <button className="btn btn-light sm:ml-1">Find dates <Arrow width={18} height={18} /></button>
          </motion.form>
        </div>

        {/* Live numbers + next departure */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 1 }} className="mt-8 flex items-end justify-between gap-6 border-t border-paper/20 pt-5">
          <dl className="flex gap-8 sm:gap-14">
            {stats && ([["Camps & treks", stats.events], ["Permitted camp sites", stats.resorts], ["Happy explorers", stats.guests]] as const).map(([k, v]) => (
              <div key={k}><dt className="text-[10px] uppercase tracking-wider2 text-paper/55">{k}</dt><dd className="font-display text-3xl font-light sm:text-4xl"><Counter to={v} suffix="+" /></dd></div>
            ))}
          </dl>
          {next && (
            <Link href={`/events/${next.slug}`} className="group hidden items-center gap-4 text-right sm:flex">
              <span><span className="block text-[10px] uppercase tracking-wider2 text-paper/55">Next departure</span><span className="block font-display text-lg">{next.title}</span><span className="text-xs text-paper/65">{next.date}</span></span>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-paper/40 transition group-hover:bg-paper group-hover:text-ink"><Arrow width={18} height={18} /></span>
            </Link>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
