import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();
// SEED_DEMO_DATA=false → production-safe seed: roles, admin, categories, camp sites and upcoming trips only.
// No sample guests, bookings, reviews, community photos or past trips (so a live site never shows invented guests).
const DEMO = process.env.SEED_DEMO_DATA !== "false";
const U = (id: string, w = 2400) => (id.startsWith("/") ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=88`); // "/images/…" = file in public/
const day = (n: number, h = 16) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(h, 0, 0, 0); return d; };

async function main() {
  // Fail fast, before touching the database.
  const sp = process.env.SEED_ADMIN_PASSWORD ?? "";
  if (!DEMO && (sp === "" || sp === "ChangeMe#2026" || sp.length < 12))
    throw new Error("Production seed (SEED_DEMO_DATA=false) needs SEED_ADMIN_PASSWORD set to your own strong password (12+ chars, not the README default).");
  // ---- Roles ----
  const all = ["events:write", "resorts:write", "media:write", "reviews:write", "users:write", "notifications:write", "bookings:write", "payments:read", "content:write", "reports:read"];
  const roles = {
    SUPER_ADMIN: await db.role.upsert({ where: { name: "SUPER_ADMIN" }, update: { permissions: ["*"] }, create: { name: "SUPER_ADMIN", label: "Super admin", permissions: ["*"] } }),
    ADMIN: await db.role.upsert({ where: { name: "ADMIN" }, update: { permissions: all }, create: { name: "ADMIN", label: "Admin", permissions: all } }),
    EDITOR: await db.role.upsert({ where: { name: "EDITOR" }, update: {}, create: { name: "EDITOR", label: "Content editor", permissions: ["events:write", "resorts:write", "media:write", "reviews:write", "content:write"] } }),
    USER: await db.role.upsert({ where: { name: "USER" }, update: { permissions: [] }, create: { name: "USER", label: "Guest", permissions: [] } }),
  };

  const adminEmail = (process.env.SEED_ADMIN_EMAIL ?? "admin@wayanadwild.in").toLowerCase();
  const adminPw = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe#2026";
  await db.user.upsert({ where: { email: adminEmail }, update: {}, create: { name: "Site Admin", email: adminEmail, passwordHash: await bcrypt.hash(adminPw, 12), roleId: roles.SUPER_ADMIN.id } });
  const demo = !DEMO ? null : await db.user.upsert({
    where: { email: "guest@example.com" }, update: {},
    create: { name: "Aarav Menon", email: "guest@example.com", phone: "+91 90000 11111", city: "Bengaluru", passwordHash: await bcrypt.hash("Guest#12345", 12), roleId: roles.USER.id },
  });

  // Sample bookings / reviews / media are only created on the very first run.
  // The catalogue below (categories, camp sites, trips) is synced by slug on every run,
  // so re-running `npm run db:seed` updates it in place without touching real bookings.
  const firstRun = (await db.event.count()) === 0;

  // Retire the earlier wellness / rafting / food-trail samples (only when nobody has booked, reviewed or saved them).
  await db.event.deleteMany({ where: { slug: { in: ["rope-river-rapid-weekend", "mist-and-tea-wellness-weekend", "bamboo-raft-farm-table"] }, bookings: { none: {} }, reviews: { none: {} } } });
  await db.category.deleteMany({ where: { slug: { in: ["wellness", "adventure", "culture-food"] }, events: { none: {} } } });

  // ---- Categories: camping · trekking · exploring ----
  const cats = await Promise.all([
    ["Camping", "camping", "Tents, bonfires and a sky full of stars", "/images/wayanad/cat-camping.jpg"],
    ["Trekking", "trekking", "Ridge walks and misty summits", "/images/wayanad/cat-trekking.jpg"],
    ["Waterfalls & Caves", "waterfalls-caves", "Cool plunge pools and ancient rock", "/images/wayanad/cat-waterfalls.jpg"],
    ["Jungle & Wildlife", "jungle-wildlife", "Forest trails, birds and butterflies", "photo-1448375240586-882707db888b"],
    ["Explore Wayanad", "explore", "Tea trails, viewpoints and hidden corners", "photo-1542273917363-3b1817f69a2d"],
  ].map(([name, slug, tagline, id], i) => db.category.upsert({
    where: { slug }, update: { name, tagline, imageUrl: U(id, 900), sortOrder: i }, create: { name, slug, tagline, imageUrl: U(id, 900), sortOrder: i },
  })));
  const C = Object.fromEntries(cats.map((c) => [c.slug, c.id]));

  // ---- Camp sites & base camps (+ partnerships) ----
  const resortData = [
    { name: "Cloudrest Estate", slug: "cloudrest-estate", location: "Vythiri, Wayanad", tagline: "Glamping tents above the tea mist", cover: "photo-1537225228614-56cc3556d7ed", lat: 11.5503, lng: 76.0405,
      amenities: ["Glamping tents", "Bonfire deck", "Tea-estate trail walks", "Sunrise viewpoint", "Wi-Fi in lobby", "Vegetarian & Kerala kitchen"],
      desc: "A century-old coffee estate on a Vythiri ridge, and our base for tea-trail walks and viewpoint sunrises. Sleep in a glamping tent facing the valley, or in a timber cottage if you prefer walls; mornings arrive wrapped in cloud.",
      acc: [{ name: "Glamping Tent", description: "Canvas suite with ensuite bath", sleeps: "2", priceFrom: "6,200" }, { name: "Ridge Cottage", description: "Timber cottage with valley deck", sleeps: "2–3", priceFrom: "8,500" }] },
    { name: "Banasura Lakeside Camp", slug: "banasura-lakeside-camp", location: "Padinjarathara, Wayanad", tagline: "Tents on the water's edge", cover: "photo-1510312305653-8ed496efae75", lat: 11.6667, lng: 75.9500,
      amenities: ["Lakeside tents", "Banasura trek base", "Kayaking", "Campfire circle", "Birdwatching", "Open-air kitchen"],
      desc: "Pitch beside the Banasura reservoir, where hills fold into the water. Our most elemental camp — canvas, lantern light and a ridge trek that starts from the tent door.",
      acc: [{ name: "Lake Tent", description: "Walk-in tent with cots and linen", sleeps: "2", priceFrom: "3,800" }, { name: "Family Tent", description: "Large tent with partition", sleeps: "4", priceFrom: "6,500" }] },
    { name: "Chembra Ridge Retreat", slug: "chembra-ridge-retreat", location: "Meppadi, Wayanad", tagline: "Base camp for the heart-shaped lake", cover: "photo-1551632811-561732d1e306", lat: 11.5268, lng: 76.0900,
      amenities: ["Trek guides", "Hot showers", "Library lounge", "Home-style meals", "Stargazing terrace"],
      desc: "Quietly perched at the foot of Chembra Peak, this retreat is where trekkers start and end their days with hot food and strong filter coffee. It is also our base for the Soochipara waterfalls and the Edakkal caves.",
      acc: [{ name: "Peak View Room", description: "Warm rooms facing the summit", sleeps: "2", priceFrom: "4,800" }, { name: "Dorm Loft", description: "Shared loft, six bunks", sleeps: "6", priceFrom: "1,400 / bed" }] },
    { name: "Kuruva Island Farmstay", slug: "kuruva-island-farmstay", location: "Pulpally, Wayanad", tagline: "Forest trails and farm-fire dinners", cover: "photo-1448375240586-882707db888b", lat: 11.8200, lng: 76.0800,
      amenities: ["Guided jungle walks", "Birdwatching", "Bamboo rafting nearby", "Spice-garden walk", "Organic farm meals"],
      desc: "A working spice farm near Kuruva Island, on the edge of the forest. Walk the river-island trails with a naturalist by day; eat what you pick, around the fire, by night.",
      acc: [{ name: "Farm Cottage", description: "Mud-and-bamboo cottage", sleeps: "2", priceFrom: "5,200" }] },
  ];
  const resorts: Record<string, string> = {};
  for (const [i, r] of resortData.entries()) {
    const content = { name: r.name, tagline: r.tagline, description: r.desc, location: r.location, coverImage: U(r.cover, 2000), amenities: r.amenities, accommodations: r.acc,
      latitude: r.lat, longitude: r.lng, mapQuery: `${r.name}, ${r.location}` };
    const row = await db.resort.upsert({ where: { slug: r.slug }, update: content, create: { ...content, slug: r.slug,
      contactName: "Reservations", contactEmail: `stay@${r.slug}.example`, contactPhone: "+91 94000 0000" + i, isFeatured: i < 3, isPublished: true } });
    resorts[r.slug] = row.id;
    await db.partnership.upsert({ where: { resortId: row.id }, update: {}, create: { resortId: row.id, status: "APPROVED", agreementRef: `WW-AGR-2026-0${i + 1}`, permissionNotes: "Written permission to host organised group events and overnight camping on premises.", validFrom: day(-60), validUntil: day(365), approvedAt: new Date() } });
  }
  // An unapproved site — demonstrates the "only approved resorts are published" rule.
  const pending = await db.resort.upsert({ where: { slug: "pookode-hillside" }, update: {}, create: { name: "Pookode Hillside (pending)", slug: "pookode-hillside", location: "Pookode, Wayanad", description: "Awaiting agreement.", coverImage: U("photo-1469474968028-56623f02e42e", 1600), amenities: [], isPublished: false } });
  await db.partnership.upsert({ where: { resortId: pending.id }, update: {}, create: { resortId: pending.id, status: "PENDING", permissionNotes: "Draft agreement shared on 2 Dec." } });

  // ---- Trips ----
  // Synced by slug. Dates, seat counts and status are only set when a trip is first created, so live bookings are never disturbed.
  const ev = (o: any) => {
    const data = { status: "PUBLISHED", durationDays: 2, durationNights: 1, ...o };
    const { startDate, bookedSlots, bookingDeadline, status, isFeatured, ...content } = data;
    return db.event.upsert({ where: { slug: o.slug }, create: data, update: content });
  };
  const sched = (items: [string, string, string, string][]) => items.map(([d, t, title, detail]) => ({ day: d, time: t, title, detail }));
  const faq = [{ q: "What should I bring?", a: "Comfortable layers, a rain jacket, sturdy shoes, a torch and any personal medication. Tents and bedding are provided on camping trips." }, { q: "Is it suitable for beginners?", a: "Yes. Our guides lead every activity and you set your own pace." }, { q: "What if it rains?", a: "Wayanad is green for a reason. Plans adapt, and a covered fire area is always available. We only cancel for safety reasons, with a full refund." }];
  const trekFaq = [{ q: "How fit do I need to be?", a: "If you can walk steadily uphill for a few hours with breaks, you'll manage. Guides set the pace for the slowest walker and we turn back if the weather turns." }, ...faq];

  await ev({ title: "Lakeside Starlight Camp", slug: "lakeside-starlight-camp", summary: "Two nights under canvas beside the Banasura reservoir.", description: "Arrive in the afternoon, pitch into a lakeside tent and let the evening unfold: a guided sunset kayak, a long bonfire dinner and a night sky with no city in it.\n\nSaturday begins with chai on the shore, followed by a birding walk and an unhurried lunch. This is camping designed for people who want the wild without the logistics.", coverImage: U("/images/wayanad/camp-lakeside.jpg"), startDate: day(18), durationDays: 3, durationNights: 2, categoryId: C.camping, resortId: resorts["banasura-lakeside-camp"], difficulty: "EASY", isFeatured: true, pricePerPerson: 7499, maxParticipants: 24, bookedSlots: 9, bookingDeadline: day(14),
    activities: ["Sunset kayaking", "Bonfire & storytelling", "Guided birding walk", "Stargazing"], amenities: ["Tents & bedding", "All meals", "Campfire", "Guides", "First aid"], accommodation: "Shared twin tents on raised platforms with cots, linen and lantern lighting. Clean common washrooms with hot water.", food: "Kerala breakfast, packed trail lunch, barbecue dinner. Vegetarian and vegan options on request.",
    schedule: sched([["Day 1", "3:00 PM", "Arrive & settle in", "Check-in, tent allocation, welcome tea"], ["Day 1", "5:30 PM", "Sunset kayak", "Guided paddle on the reservoir"], ["Day 1", "8:00 PM", "Bonfire dinner", "Barbecue, stories and music"], ["Day 2", "6:30 AM", "Birdwatch walk", "Dawn walk with a naturalist"], ["Day 2", "9:00 PM", "Stargazing", "Constellations with a guide"], ["Day 3", "11:00 AM", "Farewell brunch", "Check-out and goodbyes"]]), faqs: faq });
  await ev({ title: "Chembra Peak Dawn Trek", slug: "chembra-peak-dawn-trek", summary: "Climb to the heart-shaped lake before the clouds lift.", description: "A pre-dawn start from our ridge retreat, a steady 4-hour climb with a certified guide, and the famous heart-shaped Hridaya Saras lake at the top. Return for a hot breakfast and a long, earned sleep.", coverImage: U("/images/wayanad/trek-chembra.jpg"), startDate: day(9, 5), durationDays: 2, durationNights: 1, categoryId: C.trekking, resortId: resorts["chembra-ridge-retreat"], difficulty: "CHALLENGING", isFeatured: true, pricePerPerson: 4999, maxParticipants: 16, bookedSlots: 14, bookingDeadline: day(6),
    activities: ["Guided summit trek", "Lake visit", "Evening campfire"], amenities: ["Trek guide", "Forest permit", "Meals", "Rooms/dorm", "First aid"], accommodation: "Peak View rooms (twin sharing) or Dorm Loft bunks.", food: "Dinner, trail snacks, hot breakfast after the descent.", schedule: sched([["Day 1", "6:00 PM", "Briefing & dinner", "Route briefing, gear check"], ["Day 2", "4:30 AM", "Summit start", "Torch-lit ascent"], ["Day 2", "9:30 AM", "Heart Lake", "Summit time"], ["Day 2", "1:00 PM", "Return & brunch", "Hot meal at the retreat"]]), faqs: trekFaq });
  await ev({ title: "Banasura Hills Trek & Night Camp", slug: "banasura-hills-trek-night-camp", summary: "Climb the Banasura ridge by day, sleep in a lakeside tent by night.", description: "A guided climb through open hill grassland and rocky ridge with long views over the Banasura reservoir, followed by a night at our lakeside camp. Come down to hot tea, a bonfire and a tent with your name on it.\n\nThe climb is moderate — a steady uphill of a few hours with plenty of rest stops — and our guides set the pace for the whole group.", coverImage: U("photo-1470071459604-3b5ec3a7fe05", 2000), startDate: day(24, 7), durationDays: 2, durationNights: 1, categoryId: C.trekking, resortId: resorts["banasura-lakeside-camp"], difficulty: "MODERATE", isFeatured: true, pricePerPerson: 5999, maxParticipants: 20, bookedSlots: 6, bookingDeadline: day(19),
    activities: ["Guided ridge trek", "Summit viewpoint", "Lakeside night camp", "Bonfire dinner"], amenities: ["Trek guide", "Forest permit", "Tents & bedding", "Dinner & breakfast", "First aid"], accommodation: "Twin-sharing tents on raised platforms beside the reservoir, with cots, linen and lantern lighting. Common washrooms with hot water.", food: "Packed trail lunch, barbecue dinner and a hot Kerala breakfast. Vegetarian and vegan options on request.",
    schedule: sched([["Day 1", "8:00 AM", "Meet at the trailhead", "Briefing, gear check and a guided start"], ["Day 1", "8:30 AM", "Ridge climb", "Steady ascent with rest stops"], ["Day 1", "12:30 PM", "Summit lunch", "Packed lunch with the view"], ["Day 1", "4:30 PM", "Back at camp", "Hot tea and tent allocation"], ["Day 1", "7:30 PM", "Bonfire dinner", "Barbecue, stories and music"], ["Day 2", "7:00 AM", "Lake-edge walk", "Easy morning walk, birdsong and mist"], ["Day 2", "10:00 AM", "Breakfast & departure", "Check-out and goodbyes"]]), faqs: trekFaq });
  await ev({ title: "Soochipara Waterfalls & Edakkal Caves Explorer", slug: "soochipara-waterfalls-edakkal-caves", summary: "Three days of waterfalls, forest paths and Wayanad's ancient rock carvings.", description: "Base yourself at Chembra Ridge Retreat and spend three days on foot: a guided forest walk to the Soochipara waterfalls, a dip in the cool pool below, a climb to the prehistoric rock carvings of Edakkal Caves, and a slow evening at a village viewpoint.\n\nIt's the 'explore' trip for people who want waterfalls, caves and big views without a punishing summit day.", coverImage: U("/images/wayanad/falls-soochipara.jpg"), startDate: day(38, 7), durationDays: 3, durationNights: 2, categoryId: C["waterfalls-caves"], resortId: resorts["chembra-ridge-retreat"], difficulty: "MODERATE", isFeatured: false, pricePerPerson: 6999, maxParticipants: 18, bookedSlots: 4, bookingDeadline: day(33),
    activities: ["Soochipara waterfall walk", "Plunge-pool dip", "Edakkal Caves climb", "Village viewpoint sunset"], amenities: ["Trail guide", "Entry tickets", "Room or dorm stay", "All meals", "First aid"], accommodation: "Peak View rooms (twin sharing) or Dorm Loft bunks at Chembra Ridge Retreat.", food: "Home-style Kerala meals, trail lunches and strong filter coffee.",
    schedule: sched([["Day 1", "3:00 PM", "Arrive & tea", "Settle in, route briefing"], ["Day 1", "6:30 PM", "Dinner & stargazing", "On the retreat terrace"], ["Day 2", "8:00 AM", "Soochipara forest walk", "Guided approach to the falls"], ["Day 2", "11:00 AM", "Plunge pool", "A dip, only where guides say it is safe"], ["Day 2", "3:00 PM", "Rest & coffee", "Back at the retreat"], ["Day 3", "8:00 AM", "Edakkal Caves", "Climb to the ancient rock carvings"], ["Day 3", "1:00 PM", "Lunch & farewell", "Check-out and goodbyes"]]),
    faqs: [{ q: "Can I swim at the waterfall?", a: "Only where and when our guides say it is safe. Water levels change fast in Wayanad, and we skip the dip entirely if the flow is high." }, ...faq] });
  await ev({ title: "Kuruva Island Jungle Trail & Birdwatching", slug: "kuruva-island-jungle-trail", summary: "Walk the forest islands of Kuruva with a naturalist, then eat by the farm fire.", description: "A gentle introduction to Wayanad's forests. Walk the river-island trails of Kuruva with a naturalist guide, listen for hornbills, spot orchids and butterflies, then drift the shallows on a bamboo raft. Back at the farmstay we cook dinner over a fire from what we picked that afternoon.\n\nKuruva is a protected forest area: entry is controlled by the forest department and it is occasionally closed after heavy rain. If that happens we walk an alternative forest trail with the same guide.", coverImage: U("photo-1441974231531-c6227db76b6e", 2000), startDate: day(30, 7), durationDays: 2, durationNights: 1, categoryId: C["jungle-wildlife"], resortId: resorts["kuruva-island-farmstay"], difficulty: "EASY", isFeatured: false, pricePerPerson: 4999, maxParticipants: 16, bookedSlots: 3, bookingDeadline: day(25),
    activities: ["Guided jungle walk", "Birdwatching", "Bamboo rafting", "Spice-garden stroll", "Farm-fire dinner"], amenities: ["Naturalist guide", "Forest entry", "Farm cottage", "All meals"], accommodation: "Mud-and-bamboo farm cottages, twin sharing.", food: "Farm-fire dinner, spice-garden breakfast.",
    schedule: sched([["Day 1", "7:00 AM", "Meet at the farmstay", "Tea and briefing"], ["Day 1", "8:00 AM", "Kuruva forest trail", "Naturalist-led walk"], ["Day 1", "1:00 PM", "Bamboo raft", "A slow drift on the shallows"], ["Day 1", "4:00 PM", "Spice-garden stroll", "Pick and learn"], ["Day 1", "7:00 PM", "Farm-fire dinner", "Cook and eat outdoors"], ["Day 2", "6:00 AM", "Dawn birding", "Hornbills and early risers"], ["Day 2", "9:00 AM", "Farm breakfast", "Departure"]]),
    faqs: [{ q: "What if Kuruva Island is closed?", a: "Access is set by the forest department and can close after heavy rain. We then walk an alternative forest trail with the same guide — or reschedule you with a full refund." }, ...faq] });
  await ev({ title: "Vythiri Tea Trails & Viewpoint Explorer", slug: "vythiri-tea-trails-viewpoint-explorer", summary: "Sunrise viewpoints, tea-estate trails and two glamping nights above Vythiri.", description: "Three slow days exploring the hills around Vythiri on foot: sunrise from a ridge viewpoint, a guided walk through a working tea estate, a stop at Pookode Lake and the Lakkidi viewpoint, and two nights in glamping tents on the Cloudrest ridge.\n\nThis is for explorers who want the real Wayanad — tea pluckers, valley mist and big views — without a hard trek.", coverImage: U("photo-1542273917363-3b1817f69a2d", 2000), startDate: day(45, 6), durationDays: 3, durationNights: 2, categoryId: C.explore, resortId: resorts["cloudrest-estate"], difficulty: "EASY", isFeatured: false, pricePerPerson: 7999, maxParticipants: 20, bookedSlots: 5, bookingDeadline: day(40),
    activities: ["Sunrise viewpoint walk", "Tea-estate trail", "Pookode Lake stop", "Lakkidi viewpoint", "Glamping nights"], amenities: ["Glamping tent", "All meals", "Local guide", "Estate entry", "Bonfire"], accommodation: "Twin-sharing glamping tents on the ridge with beds, linen and an ensuite bath.", food: "Plant-forward Kerala cuisine, estate coffee and a bonfire dinner.",
    schedule: sched([["Day 1", "4:00 PM", "Arrive & settle in", "Welcome tea and tent allocation"], ["Day 1", "7:30 PM", "Bonfire dinner", "Under the estate canopy"], ["Day 2", "5:45 AM", "Sunrise viewpoint", "Short walk up the ridge"], ["Day 2", "10:00 AM", "Tea-estate trail", "Guided walk through the estate"], ["Day 2", "3:00 PM", "Pookode Lake", "An easy lakeside stop"], ["Day 3", "7:00 AM", "Lakkidi viewpoint", "Morning mist over the valley"], ["Day 3", "11:00 AM", "Brunch & farewell", "Check-out and goodbyes"]]), faqs: faq });
  await ev({ title: "Monsoon Hill Camp (draft)", slug: "monsoon-edge-camp", summary: "Work in progress.", description: "Draft trip to show the admin workflow.", coverImage: U("photo-1517824806704-9040b037703b", 1600), startDate: day(80), categoryId: C.camping, resortId: resorts["cloudrest-estate"], pricePerPerson: 6999, maxParticipants: 20, status: "DRAFT", activities: [], amenities: [], schedule: [], faqs: [] });

  // ---- Past trips (highlights) ----
  const past1 = !DEMO ? null : await ev({ title: "Winter Solstice Bonfire Camp", slug: "winter-solstice-bonfire-camp", summary: "Our longest night, by the lake.", description: "A sold-out night of bonfire stories, live folk music and sunrise chai.", coverImage: U("photo-1475483768296-6163e08872a1", 2000), startDate: day(-40), categoryId: C.camping, resortId: resorts["banasura-lakeside-camp"], pricePerPerson: 6999, maxParticipants: 24, bookedSlots: 24, status: "COMPLETED", activities: ["Bonfire", "Live folk music"], amenities: [], schedule: [], faqs: [] });
  const past2 = !DEMO ? null : await ev({ title: "Chembra Monsoon Trek", slug: "chembra-monsoon-trek", summary: "A misty ascent in the rains.", description: "The green season, as it should be seen.", coverImage: U("photo-1551632811-561732d1e306", 2000), startDate: day(-95), categoryId: C.trekking, resortId: resorts["chembra-ridge-retreat"], pricePerPerson: 4499, maxParticipants: 16, bookedSlots: 16, status: "COMPLETED", activities: [], amenities: [], schedule: [], faqs: [] });

  if (!firstRun || !DEMO) { console.log("Catalogue synced (camping · trekking · exploring). Existing bookings, reviews and media left untouched."); return; }

  // ---- Bookings, payments & reviews for the demo guest ----
  const paid = await db.booking.create({ data: { reference: "WW-DEMO0001", userId: demo!.id, eventId: past1!.id, seats: 2, amount: past1!.pricePerPerson * 2, status: "CONFIRMED",
    participants: { create: [{ fullName: "Aarav Menon", age: 29, gender: "Male", phone: "9000011111" }, { fullName: "Diya Menon", age: 27, gender: "Female" }] } } });
  await db.payment.create({ data: { bookingId: paid.id, razorpayOrderId: "order_seed_0001", razorpayPaymentId: "pay_seed_0001", amount: paid.amount, status: "PAID", method: "upi" } });
  await db.review.create({ data: { userId: demo!.id, eventId: past1!.id, rating: 5, title: "The best night sky of my life", body: "Perfectly run — the fire, the food, the quiet. We never once felt like we were on a 'tour'. Already booked the next one.", status: "APPROVED", featured: true } });
  const guests = await Promise.all(["Meera Nair", "Rohan Das", "Sana Iqbal"].map(async (name, i) => db.user.create({ data: { name, email: `guest${i}@example.com`, passwordHash: await bcrypt.hash("Guest#12345", 10), roleId: roles.USER.id } })));
  const quotes = ["Slow mornings, hot chai, and a trek guide who knew every bird. Unforgettable.", "Everything — tents, food, safety — was handled so well. Felt like a boutique expedition.", "I came to switch off. The lake, the fire and the people did the rest."];
  for (const [i, g] of guests.entries()) {
    const b = await db.booking.create({ data: { reference: `WW-DEMO000${i + 2}`, userId: g.id, eventId: [past1!.id, past2!.id, past1!.id][i], seats: 1, amount: 5000, status: "CONFIRMED", participants: { create: [{ fullName: g.name, age: 30 }] } } });
    await db.payment.create({ data: { bookingId: b.id, razorpayOrderId: `order_seed_000${i + 2}`, razorpayPaymentId: `pay_seed_000${i + 2}`, amount: 5000, status: "PAID" } });
    await db.review.create({ data: { userId: g.id, eventId: [past1!.id, past2!.id, past1!.id][i], rating: 5 - (i === 1 ? 1 : 0), body: quotes[i], status: "APPROVED", featured: true } });
  }

  // ---- Media ----
  const community: [string, string][] = [
    ["photo-1510312305653-8ed496efae75", "First light at the ridge"], ["photo-1475483768296-6163e08872a1", "Chai by the fire"], ["photo-1469474968028-56623f02e42e", "Valley after the rain"], ["photo-1432405972618-c60b0225b8f9", "Cooling off at the falls"],
    ["photo-1537225228614-56cc3556d7ed", "Hammock hour at camp"], ["photo-1448375240586-882707db888b", "Into the misty forest"], ["photo-1551632811-561732d1e306", "On the trail to the summit"], ["photo-1517824806704-9040b037703b", "Tent under the Milky Way"],
  ];
  for (const [i, [id, caption]] of community.entries())
    await db.media.create({ data: { type: "IMAGE", url: U(id, 1400), caption, isCommunity: true, submitterId: i % 2 ? demo!.id : guests[0].id, eventId: i % 3 === 0 ? past1!.id : null, status: "APPROVED" } });
  await db.media.create({ data: { type: "IMAGE", url: U("photo-1504280390367-361c6d9f38f4", 1400), caption: "Pending moderation example", isCommunity: true, submitterId: demo!.id, status: "PENDING" } });
  // Videos (open-licence sample clips) — replace with your own from the admin Gallery.
  const vids = [
    ["https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", "Highlights · Solstice Camp", past1!.id],
    ["https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", "Trail notes · Chembra", past2!.id],
  ] as const;
  for (const [url, caption, eventId] of vids) await db.media.create({ data: { type: "VIDEO", url, thumbnailUrl: U("photo-1478131143081-80f7f84ca84d", 1200), caption, eventId, isHighlight: true, status: "APPROVED" } });
  for (const [i, id] of ["photo-1475483768296-6163e08872a1", "photo-1478131143081-80f7f84ca84d", "photo-1537905569824-f89f14cceb68"].entries())
    await db.media.create({ data: { type: "IMAGE", url: U(id, 1400), caption: `Solstice Camp ${i + 1}`, eventId: past1!.id, isHighlight: true } });

  await db.notification.create({ data: { title: "Welcome", body: "Thanks for joining Wayanad Wild. Your first trip is one booking away.", userId: demo!.id } });
  console.log(`Seeded. Admin: ${adminEmail} / ${adminPw}   ·   Demo guest: guest@example.com / Guest#12345`);
}
main().finally(() => db.$disconnect());
