import clsx, { type ClassValue } from "clsx";
export const cn = (...i: ClassValue[]) => clsx(i);

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-");

export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const fmtDate = (d: Date | string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-IN", { ...opts, timeZone: "Asia/Kolkata" }).format(new Date(d));

export const fmtRange = (start: Date | string, days: number) => {
  const s = new Date(start);
  const e = new Date(s.getTime() + (days - 1) * 86400000);
  const sm = fmtDate(s, { month: "short" }), em = fmtDate(e, { month: "short" });
  const sd = fmtDate(s, { day: "numeric" }), ed = fmtDate(e, { day: "numeric" });
  return days <= 1 ? `${sd} ${sm}` : sm === em ? `${sd}–${ed} ${sm}` : `${sd} ${sm} – ${ed} ${em}`;
};

export const refCode = () =>
  "WW-" + Array.from({ length: 8 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");

export const img = (id: string, w = 2400, q = 88) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
