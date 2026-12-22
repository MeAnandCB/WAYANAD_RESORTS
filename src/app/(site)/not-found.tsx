import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container-x grid min-h-[70vh] place-items-center text-center">
      <div><p className="eyebrow">404</p><h1 className="h-display mt-4 text-6xl">Off the trail.</h1><p className="mt-4 text-charcoal/70">That page doesn't exist — but the forest does.</p><Link href="/events" className="btn btn-dark mt-8">See experiences</Link></div>
    </div>
  );
}
