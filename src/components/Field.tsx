import { cn } from "@/lib/utils";
export function Field({ label, error, children, className, htmlFor }: { label: string; error?: string; children: React.ReactNode; className?: string; htmlFor?: string }) {
  return (<div className={className}><label className="label" htmlFor={htmlFor}>{label}</label>{children}{error && <p role="alert" className="mt-1.5 text-xs text-red-700">{error}</p>}</div>);
}
export const Alert = ({ children, tone = "err" }: { children: React.ReactNode; tone?: "err" | "ok" }) => (
  <p role={tone === "err" ? "alert" : "status"} className={cn("rounded-2xl px-4 py-3 text-sm", tone === "err" ? "bg-red-50 text-red-800" : "bg-forest-tint text-forest-dark")}>{children}</p>
);
