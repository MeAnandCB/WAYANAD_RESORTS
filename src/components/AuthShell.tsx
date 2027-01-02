import Image from "next/image";
import HeroLogo from "./HeroLogo";

/** Sign-in and register screens: the form beside a camp at sunset with the animated logo. */
export default function AuthShell({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen content-start lg:grid-cols-2 lg:content-stretch">
      <div className="relative mx-4 mt-24 h-64 overflow-hidden rounded-[32px] sm:h-80 lg:order-last lg:m-6 lg:mt-28 lg:h-auto">
        <Image src="/images/hero-sunset-camp.jpg" alt="A lit tent and campfire above misty Wayanad hills at sunset" fill priority sizes="(min-width:1024px) 100vw, 160vw" quality={85} className="object-cover object-[80%_center]" />
        <div className="absolute inset-0 bg-ink/30" />
        <HeroLogo className="absolute left-1/2 top-1/2 w-56 -translate-x-1/2 -translate-y-1/2 sm:w-72 lg:w-[min(75%,26rem)]" />
      </div>
      <div className="flex items-center px-6 pb-16 pt-10 sm:px-16 lg:pt-32">
        <div className="mx-auto w-full max-w-md">
          <p className="eyebrow">{eyebrow}</p><h1 className="h-display mt-4 text-5xl">{title}</h1><p className="mb-10 mt-4 text-charcoal/70">{intro}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
