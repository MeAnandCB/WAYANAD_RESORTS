export default function GoogleMap({ lat, lng, query, title }: { lat?: number | null; lng?: number | null; query?: string | null; title: string }) {
  const q = lat != null && lng != null ? `${lat},${lng}` : query;
  if (!q) return null;
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  const src = key ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${encodeURIComponent(q)}&zoom=12` : `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=12&output=embed`;
  return (
    <div className="space-y-3">
      <iframe title={`Map of ${title}`} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[380px] w-full rounded-[36px] border-0 grayscale-[35%]" />
      <a className="link-u text-sm" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`}>Open in Google Maps ↗</a>
    </div>
  );
}
