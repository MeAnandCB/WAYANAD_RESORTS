import HeroLogo from "@/components/HeroLogo";
import { Reveal } from "@/components/ui/motion";
import { getContent } from "@/lib/content";
export const metadata = { title: "About us" };

const verse = ["മഞ്ഞു പുതച്ച മലകളും", "കഥ പറയുന്ന കാടുകളും", "തീ കാഞ്ഞിരിക്കുന്ന രാത്രികളും", "കൂടെ പാടാൻ കുറെ കൂട്ടുകാരും."];

export default async function About() {
  const a = await getContent("about.story");
  return (
    <>
      <section className="container-x grid items-center gap-12 pb-20 pt-36 lg:grid-cols-12">
        <div className="lg:col-span-6"><Reveal><p className="eyebrow">About us</p><h1 className="h-display mt-4 text-5xl sm:text-7xl">{a.headline}</h1></Reveal></div>
        <div className="flex aspect-[4/5] items-center justify-center rounded-t-full rounded-b-[36px] bg-forest-dark px-8 sm:px-12 lg:col-span-5 lg:col-start-8">
          <HeroLogo className="w-full max-w-md" />
        </div>
      </section>

      {/* Malayalam note */}
      <section lang="ml" className="bg-cream py-24 text-center text-forest-dark">
        <div className="container-x">
          <Reveal>
            <p className="font-ml text-xl font-bold text-ember">നമ്മുടെ കഥ</p>
            <h2 className="mt-4 font-ml text-4xl font-extrabold leading-snug sm:text-6xl">മുക്കുറ്റി പോലെ ചെറുത്,<br />ഓർമ്മകൾ പോലെ വലുത്.</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 space-y-2 font-ml text-2xl font-medium leading-relaxed sm:text-3xl">
            {verse.map((line) => <p key={line}>{line}</p>)}
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-12 max-w-2xl font-ml text-lg leading-[1.9] text-charcoal">മുറ്റത്തും വരമ്പത്തും ആരും നോക്കാതെ വിരിയുന്ന കുഞ്ഞു മഞ്ഞപ്പൂവാണ് മുക്കുറ്റി. ഒന്നു കുനിഞ്ഞു നോക്കിയാൽ മാത്രം കാണുന്ന ഭംഗി. തിരക്കിനിടയിൽ നമ്മൾ കാണാതെ പോകുന്ന അത്തരം കൊച്ചു സന്തോഷങ്ങൾ തേടിയാണ് ഈ യാത്ര.</p>
            <p className="mt-10 font-ml text-2xl font-extrabold text-forest sm:text-3xl">വരൂ, ഇത്തിരി നേരം ഒരുമിച്ചിരിക്കാം.</p>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="prose-ww mx-auto max-w-2xl text-lg">{String(a.story).split("\n\n").map((p, i) => <Reveal key={i}><p>{p}</p></Reveal>)}</div>
      </section>
      <section className="bg-forest-dark py-24 text-paper"><div className="container-x grid gap-10 lg:grid-cols-12"><Reveal className="lg:col-span-4"><p className="eyebrow !text-paper/60">Our first program</p></Reveal><Reveal delay={0.1} className="lg:col-span-8"><p className="h-display text-3xl sm:text-5xl">{a.promise}</p></Reveal></div></section>
    </>
  );
}
