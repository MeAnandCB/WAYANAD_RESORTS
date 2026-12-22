import ContentEditor from "@/components/admin/ContentEditor";
import { requirePageAdmin } from "@/lib/admin-guard";
import { CMS_KEYS } from "@/lib/admin-config";
import { getContent } from "@/lib/content";
export const metadata = { title: "Website content" };
export default async function Page() {
  await requirePageAdmin("content:write");
  const entries = await Promise.all(CMS_KEYS.map(async (k) => [k.key, await getContent(k.key)] as const));
  return <ContentEditor initial={Object.fromEntries(entries)} />;
}
