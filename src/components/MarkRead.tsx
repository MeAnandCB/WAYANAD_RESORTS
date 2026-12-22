"use client";
import { useRouter } from "next/navigation";
import { api } from "@/lib/client";
export default function MarkRead({ unread }: { unread: boolean }) {
  const r = useRouter();
  if (!unread) return null;
  return <button className="link-u text-xs" onClick={async () => { await api("/api/notifications", "POST"); r.refresh(); }}>Mark all read</button>;
}
