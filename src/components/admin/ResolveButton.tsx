"use client";
import { useRouter } from "next/navigation";
import { api } from "@/lib/client";
export default function ResolveButton({ id, resolved }: { id: string; resolved: boolean }) {
  const r = useRouter();
  return <button className="btn btn-line !py-2" onClick={async () => { await api(`/api/admin/messages/${id}`, "PATCH"); r.refresh(); }}>{resolved ? "Reopen" : "Mark resolved"}</button>;
}
