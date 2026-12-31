import { cn } from "@/lib/utils";

/** Mukkutti wordmark. The PNG is used as a mask, so it takes the current text colour. Set the size with a height class. */
export default function Logo({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="മുക്കുറ്റി" className={cn("block aspect-[800/453] bg-current [mask-image:url(/images/logo.png)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]", className)} />
  );
}
