import { notFound } from "next/navigation";
import ResourceManager from "@/components/admin/ResourceManager";
import { RESOURCES } from "@/lib/admin-config";
import { requirePageAdmin } from "@/lib/admin-guard";

export default async function ResourcePage({ params }: { params: Promise<{ resource: string }> }) {
  const cfg = RESOURCES[(await params).resource];
  if (!cfg) notFound();
  await requirePageAdmin(cfg.permission);
  return <ResourceManager cfg={cfg} />;
}
