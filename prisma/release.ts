// One-time release step: hide the sample catalogue from the first deployment, then the seed adds the real program.
// Nothing is deleted. To show one again, publish it from Admin.
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  const events = await db.event.updateMany({
    where: { status: "PUBLISHED", slug: { in: ["lakeside-starlight-camp", "chembra-peak-dawn-trek", "banasura-hills-trek-night-camp", "soochipara-waterfalls-edakkal-caves", "kuruva-island-jungle-trail", "vythiri-tea-trails-viewpoint-explorer"] } },
    data: { status: "DRAFT", isFeatured: false },
  });
  const resorts = await db.resort.updateMany({
    where: { isPublished: true, slug: { in: ["cloudrest-estate", "banasura-lakeside-camp", "chembra-ridge-retreat", "kuruva-island-farmstay"] } },
    data: { isPublished: false, isFeatured: false },
  });
  console.log(`Hidden sample trips: ${events.count}, camp sites: ${resorts.count}`);
}
main().finally(() => db.$disconnect());
