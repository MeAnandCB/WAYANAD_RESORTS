export default function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center" role="status" aria-label="Loading">
      <svg width="44" height="44" viewBox="0 0 32 32" fill="none" className="animate-pulse text-forest"><path d="M16 3c6 5 9 9.5 9 14a9 9 0 0 1-18 0c0-4.500 3-9 9-14Z" stroke="currentColor" strokeWidth="1.4" /><path d="M16 29V12M16 20l5-4M16 24l-5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
    </div>
  );
}
