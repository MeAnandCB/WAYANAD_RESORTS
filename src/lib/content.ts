import { cache } from "react";
import { db } from "./db";
import { img } from "./utils";

export const DEFAULTS: Record<string, any> = {
  "home.hero": {
    eyebrow: "Camping · Trekking · Exploring Wayanad",
    headline: "Camp under the stars. Trek above the clouds.",
    sub: "Guided camping nights, summit treks and waterfall trails across Wayanad's hills, forests and lakesides — led by local guides, on land we have permission to use.",
    image: "/images/wayanad-hero.jpg", video: "", cta: "Explore camps & treks",
  },
  "about.story": {
    headline: "We turn Wayanad's wild corners into weekends you can actually book.",
    story: "Wayanad is made for people who like to sleep outside and walk far — misty ridgelines, lakeside clearings, hidden waterfalls and forest trails. But the good spots are hard to find, hard to reach and rarely set up properly for a group. We plan and run camping nights, treks and exploration trails ourselves, with local guides who grew up on these hills.\n\nEvery trip is hosted by our own team, on land and at camp sites we have written permission and agreements to use. You pick a date and we take care of the rest: the tents, the guide, the fire, the food and the trail.",
    image: img("photo-1537905569824-f89f14cceb68", 2400),
    promise: "Every camp site and base camp on this platform is vetted, permitted and under agreement. If it isn't approved, it isn't listed.",
  },
  "site.contact": { email: "hello@wayanadwild.in", phone: "+91 98765 43210", whatsapp: "919876543210", address: "Kalpetta, Wayanad, Kerala 673121", instagram: "wayanadwild" },
  "site.instagram": { posts: [
    "photo-1448375240586-882707db888b", "photo-1432405972618-c60b0225b8f9", "photo-1475483768296-6163e08872a1",
    "photo-1523712999610-f77fbcfc3843", "photo-1517824806704-9040b037703b", "photo-1537225228614-56cc3556d7ed",
  ].map((id) => ({ image: img(id, 900), link: "https://instagram.com/wayanadwild" })) },
  "site.policy": { text: "Free cancellation up to 14 days before the event (full refund minus payment-gateway fees). 7–13 days: 50% refund. Under 7 days: non-refundable, though you may transfer your seat to another guest. If we cancel an event, you receive a full refund." },
};

export const getContent = cache(async (key: string) => {
  try {
    const row = await db.contentBlock.findUnique({ where: { key } });
    return { ...DEFAULTS[key], ...((row?.value as object) ?? {}) } as any;
  } catch {
    return DEFAULTS[key] as any;
  }
});
