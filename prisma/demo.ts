// Sample data for previewing the site. Every record's id starts with "demo-", so it can all be removed again.
//   npm run db:demo              add (safe to run twice)
//   npm run db:demo -- --remove  delete it
// People, reviews, camp sites and bookings here are invented. It only runs against a database on this computer.
import { PrismaClient } from "@prisma/client";
import { randomBytes } from "node:crypto";

const db = new PrismaClient();
const P = "demo-";
const INSTA = "site.instagram";
const pic = (f: string) => `/images/wayanad/${f}.jpg`;
const day = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(10, 0, 0, 0); return d; };
const mine = { startsWith: P };

async function remove() {
  const bookings = { OR: [{ id: mine }, { eventId: mine }, { userId: mine }] };
  await db.$transaction([
    db.payment.deleteMany({ where: { booking: bookings } }),
    db.booking.deleteMany({ where: bookings }),
    db.review.deleteMany({ where: { OR: [{ id: mine }, { eventId: mine }] } }),
    db.favorite.deleteMany({ where: { OR: [{ eventId: mine }, { userId: mine }] } }),
    db.media.deleteMany({ where: { id: mine } }),
    db.event.deleteMany({ where: { id: mine } }),
    db.partnership.deleteMany({ where: { resortId: mine } }),
    db.resort.deleteMany({ where: { id: mine } }),
    db.category.deleteMany({ where: { id: mine } }),
    db.user.deleteMany({ where: { id: mine } }),
    db.notification.deleteMany({ where: { id: mine } }),
    // Only the sample strip; a feed saved from Admin has no "demo" flag.
    db.contentBlock.deleteMany({ where: { key: INSTA, value: { path: ["demo"], equals: true } } }),
  ]);
  console.log("Sample data removed.");
}

async function add() {
  const role = await db.role.findUniqueOrThrow({ where: { name: "USER" } });
  const put = <T extends { id: string }>(model: any, data: T) => model.upsert({ where: { id: data.id }, update: {}, create: data });

  const cats = [["camping", "Camping", "cat-camping"], ["trekking", "Trekking", "cat-trekking"], ["waterfalls", "Waterfalls & Caves", "cat-waterfalls"]];
  for (const [i, [key, name, f]] of cats.entries()) await put(db.category, { id: `${P}cat-${key}`, name, slug: key, imageUrl: pic(f), sortOrder: i + 1 });

  const resorts = [
    ["lake", "Neelambari Lakeside Camp", "Padinjarathara, Wayanad", "Tents beside still water", "camp-lakeside", 11.6693, 75.958, "A quiet lakeside clearing with the Banasura hills behind it. Evenings are for the campfire, mornings for mist on the water.", ["Lakeside tents", "Campfire circle", "Open-air kitchen", "Hot water"]],
    ["ridge", "Kurinji Ridge Base Camp", "Meppadi, Wayanad", "Start your climb from the tent door", "trek-chembra", 11.535, 76.088, "A simple base camp among tea slopes below Chembra, set up for early starts and hearty Kerala meals.", ["Trek guides", "Dorm and tents", "Home-style meals", "First aid"]],
    ["valley", "Mazhanilavu Valley Stay", "Vythiri, Wayanad", "Cloud, coffee and forest paths", "misty-valley", 11.551, 76.04, "A homestay on a coffee estate, with valley views and walking paths through pepper vines and tall shade trees.", ["Cottages", "Coffee estate walk", "Bonfire deck", "Kerala kitchen"]],
  ] as const;
  for (const [key, name, location, tagline, f, latitude, longitude, description, amenities] of resorts) {
    const id = `${P}resort-${key}`;
    await put(db.resort, { id, name, slug: `${P}${key}`, location, tagline, description, coverImage: pic(f), latitude, longitude, mapQuery: location, amenities: [...amenities], isFeatured: true, isPublished: true });
    await db.partnership.upsert({ where: { resortId: id }, update: {}, create: { id: `${P}partner-${key}`, resortId: id, status: "APPROVED", agreementRef: "SAMPLE", validFrom: day(-30), validUntil: day(365), approvedAt: new Date() } });
  }

  const faqs = [{ q: "What should I bring?", a: "Comfortable clothes, a rain jacket, shoes with good grip, a torch and your personal medicines." }, { q: "Can I come alone?", a: "Yes. Many people do, and the group activities make it easy to get to know everyone." }];
  const events = [
    // key, title, category, resort, image, days from now, price, seats, booked, difficulty, summary
    ["lakenight", "Banasura Lakeside Campfire Night", "camping", "lake", "camp-lakeside", 24, 1899, 30, 18, "EASY", "A night under canvas with music, stories and dinner by the water."],
    ["chembra", "Chembra Sunrise Trek", "trekking", "ridge", "trek-chembra", 38, 2199, 20, 16, "CHALLENGING", "Climb through tea slopes and grassland to meet the morning above the clouds."],
    ["soochipara", "Soochipara Waterfall Trail", "waterfalls", "ridge", "falls-soochipara", 52, 1799, 25, 9, "MODERATE", "A forest walk to the falls, with time to sit by the rocks and cool off."],
    ["monsoon", "Vythiri Mist Walk & Camp", "camping", "valley", "misty-valley", 66, 2499, 24, 5, "EASY", "Coffee-estate paths, valley viewpoints and a slow evening around the fire."],
    ["past-onam", "Onam Get-together Camp", "camping", "lake", "camp-lakeside", -110, 1699, 30, 30, "EASY", "Sadya, games and a long evening of songs."],
    ["past-ridge", "Monsoon Ridge Trek", "trekking", "ridge", "trek-chembra", -170, 1599, 20, 20, "MODERATE", "A green-season climb in light rain."],
  ] as const;
  for (const [key, title, cat, resort, f, offset, price, seats, booked, difficulty, summary] of events) {
    const past = offset < 0;
    await put(db.event, { id: `${P}event-${key}`, title, slug: `${P}${key}`, summary, difficulty, faqs,
      description: `${summary}\n\nOur hosts look after the food, the tents and the route. You only need to bring yourself and a warm layer.`,
      coverImage: pic(f), startDate: day(offset), durationDays: 2, durationNights: 1, categoryId: `${P}cat-${cat}`, resortId: `${P}resort-${resort}`,
      pricePerPerson: price, maxParticipants: seats, bookedSlots: booked, bookingDeadline: day(offset - 3), status: past ? "COMPLETED" : "PUBLISHED", isFeatured: !past,
      activities: ["Welcome drink", "Trekking", "Campfire & music", "Storytelling", "Dinner & breakfast"], amenities: ["Tents & bedding", "All meals", "Local guide", "First aid"],
      accommodation: "Shared tents with mats, sleeping bags and lanterns.", food: "Kerala dinner and breakfast, with tea and snacks. Vegetarian option available.",
      schedule: [{ day: "Day 1", time: "3:00 PM", title: "Arrive", detail: "Welcome drink and introductions" }, { day: "Day 1", time: "8:00 PM", title: "Campfire", detail: "Dinner, music and stories" }, { day: "Day 2", time: "6:30 AM", title: "Morning walk", detail: "Trail, viewpoint and breakfast" }] });
  }

  const people = [["anjali", "Anjali Nair", "Kozhikode"], ["fahad", "Fahad Rahman", "Kochi"], ["meera", "Meera Suresh", "Thrissur"], ["jithin", "Jithin Mathew", "Bengaluru"], ["sneha", "Sneha Menon", "Palakkad"], ["arjun", "Arjun Das", "Kannur"]];
  // Random password hash: these accounts cannot be signed in to.
  for (const [key, name, city] of people) await put(db.user, { id: `${P}user-${key}`, name, city, email: `${key}@example.com`, passwordHash: randomBytes(32).toString("hex"), roleId: role.id });

  const reviews = [
    ["anjali", "past-onam", 5, "ഒറ്റയ്ക്കാണ് പോയത്, തിരിച്ചു വന്നത് ഒരു കൂട്ടം കൂട്ടുകാരുമായി. Went alone, came back with a whole gang."],
    ["fahad", "past-onam", 5, "The campfire songs went on past midnight. Nobody wanted to sleep."],
    ["meera", "past-ridge", 4, "Tough climb in the drizzle, but the view from the ridge was worth every step."],
    ["jithin", "past-ridge", 5, "Well organised, good food and guides who know every path."],
  ] as const;
  for (const [i, [user, event, rating, body]] of reviews.entries()) await put(db.review, { id: `${P}review-${i}`, userId: `${P}user-${user}`, eventId: `${P}event-${event}`, rating, body, status: "APPROVED", featured: true });

  for (const [i, [user]] of people.entries()) {
    const event = i < 2 ? "past-onam" : i < 4 ? "past-ridge" : "lakenight";
    const amount = 2 * (event === "lakenight" ? 1899 : event === "past-onam" ? 1699 : 1599);
    const createdAt = day(-25 * (5 - i) - 3);
    await put(db.booking, { id: `${P}booking-${i}`, reference: `WW-SAMPLE0${i + 1}`, userId: `${P}user-${user}`, eventId: `${P}event-${event}`, seats: 2, amount, status: "CONFIRMED", createdAt });
    await put(db.payment, { id: `${P}payment-${i}`, bookingId: `${P}booking-${i}`, razorpayOrderId: `${P}order-${i}`, razorpayPaymentId: `${P}pay-${i}`, amount, status: "PAID", method: "upi", createdAt });
  }

  const shots = [["camp-lakeside", "Tents up by the water", "anjali"], ["trek-chembra", "Above the clouds", "meera"], ["falls-soochipara", "Cooling off at the falls", "fahad"], ["misty-valley", "Vythiri morning", "sneha"], ["cat-camping", "Camp night", "arjun"], ["cat-trekking", "On the trail", "jithin"], ["cat-waterfalls", "Forest water", "anjali"]];
  for (const [i, [f, caption, user]] of shots.entries()) await put(db.media, { id: `${P}media-${i}`, url: pic(f), caption, submitterId: `${P}user-${user}`, isCommunity: true, isHighlight: i < 4, status: "APPROVED", createdAt: day(-i) });

  const value = { demo: true, posts: ["camp-lakeside", "trek-chembra", "falls-soochipara", "misty-valley", "cat-camping", "cat-trekking"].map((f) => ({ image: pic(f), link: "https://www.instagram.com/mukkutti_/" })) };
  await db.contentBlock.upsert({ where: { key: INSTA }, update: {}, create: { key: INSTA, value } });
  console.log("Sample data added. Remove it with: npm run db:demo -- --remove");
}

async function main() {
  const host = new URL(process.env.DATABASE_URL ?? "").hostname;
  if (!["localhost", "127.0.0.1"].includes(host)) throw new Error("Sample data is only for a local database, never the live site.");
  await (process.argv.includes("--remove") ? remove() : add());
}
main().finally(() => db.$disconnect());
