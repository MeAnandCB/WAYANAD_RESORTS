import { cache } from "react";
import { db } from "./db";

export const DEFAULTS: Record<string, any> = {
  "home.hero": {
    eyebrow: "Camping · Trekking · Adventure community · Wayanad",
    headline: "Find Your People. Explore New Places. Create Unforgettable Memories.",
    sub: "From peaceful camping nights to thrilling treks, discover experiences that bring people together.",
    image: "/images/hero-arch-camp.jpg", video: "", cta: "See the program",
  },
  "about.story": {
    headline: "Songs, stories and a get-together in Wayanad.",
    story: "മുക്കുറ്റി is planning its first program: a get-together in Wayanad with trekking, a campfire, music and storytelling.\n\nDates and details will be announced soon. Call or message us to know more.",
    image: "/images/hero-arch-camp.jpg",
    promise: "ഇത്തിരി നേരം ഒത്തിരി കാര്യം",
  },
  "site.contact": { email: "", phone: "+91 96057 48445", whatsapp: "919605748445", address: "Wayanad, Kerala", instagram: "mukkutti_" },
  "site.instagram": { posts: [] },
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
