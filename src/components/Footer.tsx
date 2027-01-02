import Link from "next/link";
import SubscribeForm from "./SubscribeForm";
import { Insta } from "./icons";
import Logo from "./Logo";

export default function Footer({ contact }: { contact: { email: string; phone: string; address: string; instagram: string; whatsapp: string } }) {
  return (
    <footer className="mt-32 bg-forest-dark text-paper">
      <div className="container-x grid gap-16 py-24 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="mb-10 h-24" />
          <p className="h-display text-4xl sm:text-5xl">Leave the signal.<br /><em className="text-paper/70">Keep the stories.</em></p>
          <p className="mb-5 mt-8 text-sm text-paper/70">Field notes, new dates and first access — once a month.</p>
          <SubscribeForm dark />
        </div>
        <FooterCol title="Explore" items={[["Explore Wayanad", "/explore"], ["All experiences", "/events"], ["Camp sites & stays", "/resorts"], ["Community gallery", "/community"]]} />
        <FooterCol title="Company" items={[["About us", "/about"], ["Contact", "/contact"], ["My trips", "/account"], ["Sign in", "/login"]]} />
        <div>
          <p className="eyebrow !text-paper/50">Say hello</p>
          <ul className="mt-5 space-y-3 text-sm text-paper/85">
            {contact.email && <li><a className="link-u" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            <li><a className="link-u" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>
            <li className="text-paper/60">{contact.address}</li>
            <li><a className="inline-flex items-center gap-2 link-u" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener noreferrer"><Insta width={18} height={18} />@{contact.instagram}</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-3 border-t border-paper/10 py-6 text-xs text-paper/50 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} മുക്കുറ്റി</p>
        <p>Made in Kerala</p>
      </div>
    </footer>
  );
}
const FooterCol = ({ title, items }: { title: string; items: string[][] }) => (
  <div>
    <p className="eyebrow !text-paper/50">{title}</p>
    <ul className="mt-5 space-y-3 text-sm">{items.map(([l, h]) => <li key={h}><Link className="link-u text-paper/85" href={h}>{l}</Link></li>)}</ul>
  </div>
);
