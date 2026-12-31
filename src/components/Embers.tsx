/** Campfire sparks. Positions are derived from the index so server and client render the same markup. */
export default function Embers({ count = 26, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="ember-dot" style={{
          left: `${(i * 37 + 11) % 100}%`,
          width: 2 + (i % 3), height: 2 + (i % 3),
          animationDuration: `${7 + (i % 7)}s`,
          animationDelay: `${(i * 0.73) % 9}s`,
          ["--drift" as string]: `${((i * 23) % 90) - 45}px`,
        }} />
      ))}
    </div>
  );
}
