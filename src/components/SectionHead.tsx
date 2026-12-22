import Link from "next/link";
import { Reveal } from "./ui/motion";
import { Arrow } from "./icons";

export default function SectionHead({ eyebrow, title, href, cta, className = "" }: { eyebrow: string; title: React.ReactNode; href?: string; cta?: string; className?: string }) {
  return (
    <div className={`flex flex-col justify-between gap-6 sm:flex-row sm:items-end ${className}`}>
      <Reveal><p className="eyebrow">{eyebrow}</p><h2 className="h-display mt-4 max-w-2xl text-4xl sm:text-5xl lg:text-6xl">{title}</h2></Reveal>
      {href && <Reveal delay={0.1}><Link href={href} className="group inline-flex items-center gap-2 text-sm link-u">{cta ?? "View all"}<Arrow width={17} height={17} className="transition-transform group-hover:translate-x-1" /></Link></Reveal>}
    </div>
  );
}
