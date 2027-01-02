import Link from "next/link";
import Image from "next/image";
import { cn, inr } from "@/lib/utils";

/** The one card layout: tall picture, label, title, one line, price. The whole card is the link. */
export default function PosterCard({ href, image, label, title, text, price, className }: {
  href: string; image: string; label: string; title: string; text?: string | null; price?: number; className?: string;
}) {
  return (
    <article className={cn("group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/10 transition duration-500 hover:-translate-y-2 hover:shadow-[0_34px_60px_-30px_rgba(20,24,22,.4)]", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <Image src={image} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" quality={85} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow">{label}</p>
        <h3 className="mt-3 font-display text-2xl font-bold leading-snug">
          <Link href={href} className="after:absolute after:inset-0">{title}</Link>
        </h3>
        {text && <p className="mt-2 line-clamp-2 text-sm text-charcoal/70">{text}</p>}
        {!!price && <p className="mt-auto pt-5 font-display text-3xl font-bold">{inr(price)}<span className="ml-3 text-base font-medium text-charcoal/55">per head</span></p>}
      </div>
    </article>
  );
}
