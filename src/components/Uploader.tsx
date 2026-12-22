"use client";
import { useRef, useState } from "react";
import { uploadFile } from "@/lib/client";

export type Uploaded = { url: string; thumbnailUrl?: string; type: "IMAGE" | "VIDEO" };
export default function Uploader({ value, onChange, label = "Upload", accept = "image/*,video/mp4,video/webm,video/quicktime", compact }: { value?: string | null; onChange: (u: Uploaded | { url: string; type?: undefined }) => void; label?: string; accept?: string; compact?: boolean }) {
  const ref = useRef<HTMLInputElement>(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function pick(f?: File) {
    if (!f) return; setBusy(true); setErr("");
    try { onChange(await uploadFile(f)); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); if (ref.current) ref.current.value = ""; }
  }
  const isVideo = !!value && /\.(mp4|webm|mov)(\?|$)/i.test(value);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        {value && !compact && (isVideo ? <video src={value} className="h-16 w-24 rounded-xl object-cover" muted /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="" className="h-16 w-24 rounded-xl object-cover" />)}
        <input ref={ref} type="file" accept={accept} className="sr-only" id={`up-${label}`} onChange={(e) => pick(e.target.files?.[0])} />
        <label htmlFor={`up-${label}`} className={`btn btn-line cursor-pointer !px-5 !py-2.5 ${busy ? "pointer-events-none opacity-60" : ""}`}>{busy ? "Uploading…" : label}</label>
      </div>
      {err && <p role="alert" className="text-xs text-red-700">{err}</p>}
    </div>
  );
}
