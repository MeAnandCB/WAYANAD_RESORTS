import Image from "next/image";
import Embers from "@/components/Embers";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { Insta } from "@/components/icons";
import { inr } from "@/lib/utils";

// Line icons on a 48×48 grid, in the same order as the activities on the posters.
const icons = [
  "M12 14h24l-4 26H16Z M14 22h20 M24 22 30 6h7",
  "M24 9a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M15 36c0-7 4-11 9-11s9 4 9 11 M10 17a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M38 17a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M3 38c0-5 3-8 7-8 M45 38c0-5-3-8-7-8",
  "M10 22h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10Z M34 25h3a5 5 0 0 1 0 10h-4 M17 15c-3-3 3-5 0-9 M26 15c-3-3 3-5 0-9",
  "M27 5a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M24 17l-4 13 8 6 1 9 M21 27l-7 16 M24 18l6 8 6 2 M38 18v27 M19 17l-6 5-1 8",
  "M24 5c2 8 10 11 10 19a10 10 0 0 1-20 0c0-5 3-7 4-11 2 3 3 4 4 4 2-4 0-8 2-12Z M10 36l28 8 M38 36l-28 8",
  "M24 14c-5-4-11-4-18-2v26c7-2 13-2 18 2 5-4 11-4 18-2V12c-7-2-13-2-18 2Z M24 14v26",
  "M18 36V12l20-4v24 M12 31a6 5 0 1 0 0 10 6 5 0 1 0 0-10Z M32 27a6 5 0 1 0 0 10 6 5 0 1 0 0-10Z M18 19l20-4",
  "M13 6v36 M8 6v9a5 5 0 0 0 10 0V6 M34 42V6c-5 3-7 9-7 17h7",
];

// Malayalam name and a line in both languages, looked up by the activity name set in Admin.
const about: Record<string, [ml: string, mlLine: string, enLine: string]> = {
  "Welcome drink": ["സ്വാഗത പാനീയം", "എത്തുമ്പോൾ തന്നെ സ്നേഹത്തോടെ ഒരു സ്വീകരണം.", "A warm welcome the moment you arrive."],
  "Group gathering sessions": ["കൂട്ടായ്മ", "പേരും നാടും പറഞ്ഞ് പരസ്പരം അറിയാം.", "Get to know each other, names, hometowns and all."],
  "Tea and snacks": ["ചായയും പലഹാരവും", "ചൂടുചായയ്‌ക്കൊപ്പം നാട്ടുവർത്തമാനം.", "Hot tea and easy conversation."],
  "Trekking and exploration": ["ട്രെക്കിങ്ങും കാഴ്ചകളും", "കുന്നുകളും കാട്ടുവഴികളും നടന്നു കാണാം.", "Walk the hills and trails and take in the views."],
  "Campfire and music": ["ക്യാമ്പ് ഫയറും സംഗീതവും", "തീയ്ക്ക് ചുറ്റും ഇരുന്ന് പാട്ടും താളവും.", "Songs and rhythm around the fire."],
  "Storytelling sessions": ["കഥപറച്ചിൽ", "എല്ലാവർക്കുമുണ്ട് പറയാൻ ഒരു കഥ.", "Everyone has a story to tell."],
  "Night jamming": ["രാത്രി ജാമിങ്", "ഉറക്കം മറന്ന് പാടാം, ആടാം.", "Sing and dance late into the night."],
  "Dinner and breakfast": ["അത്താഴവും പ്രഭാതഭക്ഷണവും", "ഒരുമിച്ചുണ്ണാം, ഒരുമിച്ച് പുലരി കാണാം.", "Eat together and greet the morning together."],
};

const concept = [
  ["പുതിയ മനുഷ്യർ", "New people", "പരിചയമില്ലാത്തവരോട് മിണ്ടിത്തുടങ്ങാം.", "Meet strangers and start talking."],
  ["പുതിയ സൗഹൃദങ്ങൾ", "New friendships", "യാത്ര കഴിഞ്ഞാലും തുടരുന്ന കൂട്ട്.", "Friendships that carry on after the trip."],
  ["അറിയാത്ത ഇടങ്ങൾ", "Hidden places", "അധികമാരും കാണാത്ത കാഴ്ചകൾ തേടി.", "Go looking for views few people see."],
  ["മറക്കാത്ത ഓർമ്മകൾ", "Lasting memories", "കാലങ്ങളോളം കൂടെ നിൽക്കുന്ന നിമിഷങ്ങൾ.", "Moments that stay with you."],
];

/** A section title in Malayalam with its English line underneath. */
function Title({ ml, en, light }: { ml: string; en: string; light?: boolean }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <h2 lang="ml" className={`font-ml text-4xl font-extrabold leading-snug sm:text-6xl ${light ? "text-sun" : "text-forest-dark"}`}>{ml}</h2>
      <p className={`mt-2 font-accent text-2xl italic sm:text-3xl ${light ? "text-cream" : "text-forest"}`}>{en}</p>
    </Reveal>
  );
}

type Program = { title: string; coverImage: string; pricePerPerson: number; activities: string[]; media: { type: string; url: string }[] };

/** Detail page for a program that is announced but not yet open for booking. */
export default function ProgramDetail({ program: p, image, contact }: { program: Program; image: string; contact: { phone: string; whatsapp: string; instagram: string } }) {
  const price = p.pricePerPerson;
  const tel = contact.phone.replace(/\s/g, "");
  const wa = `https://wa.me/${contact.whatsapp}`;
  const second = p.media.find((m) => m.type === "IMAGE")?.url ?? p.coverImage;
  const poster = (src: string, alt: string, className: string, priority = false) => (
    <a href={src} target="_blank" rel="noopener noreferrer" className={`block overflow-hidden rounded-[32px] shadow-2xl ring-1 ring-cream/20 transition duration-500 hover:rotate-0 ${className}`}>
      <Image src={src} alt={alt} width={1080} height={1350} priority={priority} sizes="(min-width:1024px) 38vw, 90vw" className="h-auto w-full" />
    </a>
  );

  return (
    <article className="bg-cream">
      {/* Opening: title, price and poster */}
      <header className="relative overflow-hidden bg-forest-dark text-cream">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/50 to-forest-dark" />
        <Embers />
        <div className="container-x relative grid items-center gap-14 pb-24 pt-32 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <p className="inline-flex flex-wrap items-center gap-3 rounded-full bg-sun px-5 py-2 text-sm font-bold text-forest-dark"><span lang="ml" className="font-ml">ഉടൻ വരുന്നു</span><span aria-hidden>•</span>Coming soon</p>
            <h1 lang="ml" className="mt-7 font-ml text-5xl font-extrabold leading-[1.25] sm:text-7xl lg:text-8xl">{p.title}</h1>
            <p lang="ml" className="mt-4 font-ml text-xl font-medium text-sun sm:text-2xl">പാട്ടും കഥകളുമായി വയനാട്ടിൽ കൂടിയാലോ?</p>
            <p className="mt-2 font-accent text-xl italic text-cream/90 sm:text-2xl">A little escape. A lot of memories.</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-6">
              {price > 0 && <div><p className="font-display text-5xl font-extrabold text-sun">{inr(price)}</p><p className="mt-1 text-sm text-cream/80"><span lang="ml" className="font-ml">ഒരാൾക്ക്</span> · per head</p></div>}
              <div className="border-l border-cream/25 pl-10"><p lang="ml" className="font-ml text-3xl font-bold">വയനാട്</p><p className="mt-1 text-sm text-cream/80">Wayanad, Kerala</p></div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-sun text-forest-dark hover:bg-sun-dark">Ask on WhatsApp</a>
              <a href={`tel:${tel}`} className="btn border border-cream/40 hover:bg-cream hover:text-forest-dark">Call {contact.phone}</a>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="mx-auto w-full max-w-md">{poster(p.coverImage, `${p.title} poster`, "rotate-2", true)}</Reveal>
        </div>
      </header>

      {/* The story */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <Title ml="ചെറിയൊരു യാത്ര, ഒത്തിരി ഓർമ്മകൾ" en="A small journey, so many memories." />
          <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            <Reveal className="rounded-[32px] bg-white p-8 ring-1 ring-forest/10 sm:p-10">
              <div lang="ml" className="space-y-5 font-ml text-lg leading-[1.9] text-charcoal">
                <p>തിരക്കും ബഹളവും പിന്നിൽ വിടാം. മഞ്ഞും മലയും കാടും കാത്തിരിക്കുന്ന വയനാട്ടിലേക്ക് ഒരു യാത്ര.</p>
                <p>പകൽ കുന്നുകളിലൂടെ നടക്കാം. രാത്രി തീ കാഞ്ഞ്, പാട്ടു പാടി, കഥകൾ പറഞ്ഞിരിക്കാം.</p>
                <p>ഒറ്റയ്ക്കാണോ വരുന്നത്? ഒട്ടും മടിക്കേണ്ട. പരിചയമില്ലാത്തവരായി വരാം, കൂട്ടുകാരായി മടങ്ങാം.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[32px] bg-white p-8 ring-1 ring-forest/10 sm:p-10">
              <div className="space-y-5 leading-[1.9] text-charcoal/85">
                <p>Leave the noise behind and travel to Wayanad, where the mist, the hills and the forest are waiting.</p>
                <p>Walk the hills by day. At night, sit by the fire, sing and trade stories.</p>
                <p>Coming alone? Don&apos;t hesitate. Arrive as strangers and head home as friends.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What is included */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container-x">
          <Title ml="നിങ്ങളെ കാത്തിരിക്കുന്നത്" en="What awaits you?" />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {p.activities.map((name, i) => {
              const more = about[name];
              return (
                <StaggerItem key={name} className="h-full">
                  <div className="group flex h-full flex-col rounded-[28px] bg-cream p-7 transition duration-500 hover:-translate-y-1 hover:bg-forest hover:text-cream hover:shadow-xl">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-forest text-sun group-hover:bg-sun group-hover:text-forest-dark">
                      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[i % icons.length]} /></svg>
                    </span>
                    {more && <h3 lang="ml" className="mt-6 font-ml text-xl font-bold leading-snug">{more[0]}</h3>}
                    <p className={more ? "text-sm font-semibold opacity-70" : "mt-6 font-display text-lg font-bold"}>{name}</p>
                    {more && <><p lang="ml" className="mt-4 font-ml leading-relaxed">{more[1]}</p><p className="mt-2 text-sm leading-relaxed opacity-70">{more[2]}</p></>}
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Concept */}
      <section className="bg-forest-dark py-24 text-cream lg:py-32">
        <div className="container-x">
          <Title light ml="വെറുമൊരു ക്യാമ്പിങ് ട്രിപ്പല്ല" en="More than just a camping trip." />
          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
            <Reveal className="mx-auto w-full max-w-md">{poster(second, "പാട്ടും കഥകളുമായി വയനാട്ടിൽ കൂടിയാലോ poster", "-rotate-2")}</Reveal>
            <Stagger className="divide-y divide-cream/15 border-y border-cream/15">
              {concept.map(([ml, en, mlLine, enLine]) => (
                <StaggerItem key={en}>
                  <div className="grid gap-3 py-8 sm:grid-cols-[14rem_1fr] sm:gap-8">
                    <div><h3 lang="ml" className="font-ml text-2xl font-bold text-sun">{ml}</h3><p className="font-accent text-lg italic">{en}</p></div>
                    <div><p lang="ml" className="font-ml text-lg leading-relaxed">{mlLine}</p><p className="mt-1 text-sm text-cream/70">{enLine}</p></div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Price, as a ticket */}
      {price > 0 && (
        <section className="px-5 py-24 lg:py-32">
          <Reveal className="mx-auto grid max-w-4xl overflow-hidden rounded-[36px] bg-forest text-cream shadow-2xl md:grid-cols-[1.2fr_1fr]">
            <div className="p-9 sm:p-12">
              <p lang="ml" className="font-ml text-lg text-cream/85">ക്യാമ്പിങ് അനുഭവം തുടങ്ങുന്നത്</p>
              <p className="text-sm text-cream/70">Your camping experience starts at</p>
              <p className="mt-4 font-display text-7xl font-extrabold tracking-tight text-sun sm:text-8xl">{inr(price)}</p>
              <p className="mt-2 font-bold"><span lang="ml" className="font-ml">ഒരാൾക്ക്</span> · Per head</p>
            </div>
            <div className="flex flex-col justify-center border-t-2 border-dashed border-cream/30 p-9 sm:p-12 md:border-l-2 md:border-t-0">
              <p lang="ml" className="font-ml text-2xl font-bold leading-snug">ഒറ്റ വില.<br />എണ്ണമറ്റ ഓർമ്മകൾ.</p>
              <p className="mt-2 font-accent text-xl italic text-cream/85">One price. Countless memories.</p>
              <p className="mt-7 self-start rounded-full border border-sun px-5 py-2 text-sm font-bold text-sun">Coming soon</p>
            </div>
          </Reveal>
        </section>
      )}

      {/* Announcement and contact */}
      <section className="-mb-32 bg-sun px-5 py-24 text-center text-forest-dark">
        <Reveal className="mx-auto max-w-3xl">
          <h2 lang="ml" className="font-ml text-4xl font-extrabold leading-snug sm:text-6xl">കാത്തിരിക്കൂ, ഉടൻ വരുന്നു!</h2>
          <p lang="ml" className="mt-4 font-ml text-lg font-medium">ക്യാമ്പിങ്, ട്രെക്കിങ്, യാത്രകൾ എന്നിവയിലൂടെ ആളുകളെ ഒന്നിപ്പിക്കാൻ മുക്കുറ്റി ഒരുങ്ങുകയാണ്. അടുത്ത സാഹസിക യാത്ര അരികിലെത്തി.</p>
          <p className="mt-3">Mukkutti is getting ready to bring people together through camping, trekking and exploration. Your next adventure is almost here.</p>
          <p className="mt-12 font-bold"><span lang="ml" className="font-ml">കൂടുതൽ വിവരങ്ങൾക്ക്</span> · For more info</p>
          <a href={`tel:${tel}`} className="mt-2 block font-display text-4xl font-extrabold tracking-tight sm:text-6xl">{contact.phone}</a>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-forest-dark text-cream hover:bg-forest">Ask on WhatsApp</a>
            <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener noreferrer" className="btn border border-forest-dark/40 hover:bg-cream"><Insta width={18} height={18} />@{contact.instagram}</a>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
