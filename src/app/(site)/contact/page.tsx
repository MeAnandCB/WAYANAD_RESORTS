import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/ui/motion";
import { getContent } from "@/lib/content";
export const metadata = { title: "Contact" };
export default async function Contact() {
  const c = await getContent("site.contact");
  return (
    <div className="container-x grid gap-16 pb-10 pt-36 lg:grid-cols-[1fr_1.2fr]">
      <Reveal>
        <p className="eyebrow">Contact</p><h1 className="h-display mt-4 text-5xl sm:text-7xl">Let's plan <em className="text-forest">your escape.</em></h1>
        <dl className="mt-12 space-y-7 text-sm">
          {c.email && <div><dt className="eyebrow">Email</dt><dd className="mt-2 text-lg"><a className="link-u" href={`mailto:${c.email}`}>{c.email}</a></dd></div>}
          <div><dt className="eyebrow">Phone</dt><dd className="mt-2 text-lg"><a className="link-u" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></dd></div>
          <div><dt className="eyebrow">WhatsApp</dt><dd className="mt-2 text-lg"><a className="link-u" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${c.whatsapp}`}>Message us</a></dd></div>
          <div><dt className="eyebrow">Base</dt><dd className="mt-2 text-lg text-charcoal/80">{c.address}</dd></div>
        </dl>
      </Reveal>
      <Reveal delay={0.15}><div className="mask-tab bg-white p-8 ring-1 ring-ink/5 sm:p-12"><ContactForm /></div></Reveal>
    </div>
  );
}
