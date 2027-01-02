import type { Lang } from "@/lib/explore";

/** Stands in until we have a real photo of the place; never another place's picture. */
export default function NoPhoto({ lang }: { lang: Lang }) {
  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-forest-light to-forest-dark text-cream">
      <svg viewBox="0 0 120 60" className="h-14 w-28 text-cream/70" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden><path d="M2 56 36 16l18 22 14-16 50 34" /></svg>
      <span className="text-sm font-bold">{lang === "ml" ? "ഫോട്ടോ ഉടൻ" : "Photo coming soon"}</span>
    </span>
  );
}
