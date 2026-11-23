import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Gratis masterclass: Waar het stroomt, verdwijnt de pijn',
  description:
    'Gratis online masterclass op dinsdag 1 december om 10.00 uur. Ontdek hoe de Chinese geneeskunde naar pijn kijkt en leer een acupressuurpunt dat je dezelfde dag nog zelf kunt gebruiken.',
};

const AANMELD_URL = 'https://laposta.nl/f/ssxoc8xhjebj';

function AanmeldKnop() {
  return (
    <a href={AANMELD_URL} target="_blank" rel="noopener noreferrer"
      className="inline-block bg-primair text-wit font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity reveal">
      Ja, ik meld me gratis aan →
    </a>
  );
}

export default function GratisMasterclassPijnPage() {
  return (
    <>
      {/* Hero */}
      <div className="hero-section" style={{ backgroundImage: "url('/fotos/herosectie-gratis.jpg')" }}>
        <div className="hero-overlay">
          <p className="text-sm md:text-base font-bold uppercase tracking-wider text-white/90 mb-4">
            Gratis masterclass · dinsdag 1 december · 10.00 uur
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
            Waar het stroomt, verdwijnt de pijn
          </h1>
          <p className="text-lg text-white/90 max-w-xl mt-4 mb-8">
            Ontdek hoe de Chinese geneeskunde naar pijn kijkt, en leer een punt dat je dezelfde dag nog zelf
            kunt gebruiken.
          </p>
          <a href={AANMELD_URL} target="_blank" rel="noopener noreferrer" className="hero-btn">
            Ja, ik meld me gratis aan →
          </a>
        </div>
      </div>

      <div className="hero-cover">
        {/* Herken je dit? */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="two-col">
            <div className="col-text">
              <h2 className="text-2xl font-bold text-primair mb-6 reveal">Herken je dit?</h2>
              <p className="text-tekst/80 leading-relaxed mb-6 reveal">
                Je hoofd staat altijd &lsquo;aan&rsquo;. Je zorgt, regelt, denkt vooruit. En ergens onderweg is je
                lichaam gaan protesteren.
              </p>
              <ul id="herken-lijst" className="space-y-2 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5 mb-6">
                <li>Een hoofdpijn die steeds terugkomt.</li>
                <li>Schouders die strak staan, een kaak die je niet kunt ontspannen.</li>
                <li>Menstruatiepijn, een gespannen buik.</li>
                <li>Het gevoel dat er iets vastzit, maar je weet niet goed wat.</li>
              </ul>
              <p className="text-tekst/80 leading-relaxed mb-6 reveal">
                Misschien heb je al van alles geprobeerd. Misschien heb je het gewoon geaccepteerd.
              </p>
              <p className="text-lg font-bold text-primair/90 leading-relaxed reveal">
                In de Chinese geneeskunde is pijn geen vijand. Het is een boodschap: ergens stroomt iets niet meer
                vrij. En met zachte aanraking kun je die stroom weer op gang helpen.
              </p>
            </div>
            <div className="col-image">
              <img src="/fotos/website-lever3.jpg" alt="Acupressuur op het punt Lever 3 op de voet" />
            </div>
          </div>
        </section>

        {/* In deze masterclass ontdek je */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-bold text-primair mb-6 reveal">In deze masterclass ontdek je</h2>
            <ul id="ontdekken-lijst" className="space-y-4 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
              <li>
                <strong className="text-primair">Wat pijn je vertelt</strong> — hoe de Chinese geneeskunde pijn
                leest, en wat het verschil is tussen Voltepijn en Leegtepijn.
              </li>
              <li>
                <strong className="text-primair">Qi, Yin en Yang</strong> — de basis, zodat je nog beter gaat
                begrijpen hoe je pijn met acupressuur kunt behandelen.
              </li>
              <li>
                <strong className="text-primair">De 5 elementen</strong> — hoe Hout, Vuur, Aarde, Metaal en Water
                zich laten zien in de natuur en in je lichaam.
              </li>
              <li>
                <strong className="text-primair">Waar pijn vandaan komt</strong> — de invloed van klimaatfactoren,
                je emoties en je leefstijl.
              </li>
              <li>
                <strong className="text-primair">De Levermeridiaan</strong> — de meridiaan die zorgt dat alles in je
                lichaam vrij kan stromen, met zijn 5 elementenpunten.
              </li>
            </ul>
            <div className="mt-10">
              <AanmeldKnop />
            </div>
          </div>
        </section>

        {/* Praktisch */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-6 reveal">Praktisch</h2>
          <ul id="praktisch-lijst" className="space-y-2 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
            <li><strong className="text-primair">Wanneer:</strong> dinsdag 1 december, 10.00 – 11.00 uur</li>
            <li><strong className="text-primair">Waar:</strong> online, via Zoom</li>
            <li><strong className="text-primair">Kosten:</strong> gratis</li>
            <li><strong className="text-primair">Voorkennis:</strong> niet nodig</li>
            <li><strong className="text-primair">Neem mee:</strong> een rustige plek, eventueel pen en papier</li>
          </ul>
          <p className="text-tekst/80 leading-relaxed mt-8 reveal">
            Kun je er niet live bij? Meld je toch aan: je ontvangt na afloop de opname. Deze blijft tot en met
            5 december beschikbaar.
          </p>
        </section>

        {/* Wie ben ik? */}
        <section className="bg-wit">
          <div className="max-w-5xl mx-auto px-6 py-16">
            <div className="two-col flip">
              <div className="col-text">
                <h2 className="text-2xl font-bold text-primair mb-6 reveal">Wie ben ik?</h2>
                <p className="text-tekst/80 leading-relaxed mb-4 reveal">
                  Ik ben Sandra Slotboom, acupuncturist en oprichter van praktijk Salacia.
                </p>
                <p className="text-tekst/80 leading-relaxed reveal">
                  In mijn praktijk zie ik elke dag hoeveel er kan veranderen als je lichaam weer mag stromen. Met
                  acupressuur kun je dat zelf leren: met je eigen handen, op je eigen moment.
                </p>
              </div>
              <div className="col-image">
                <img src="/fotos/website-portret.jpg" alt="Portret van Sandra Slotboom" />
              </div>
            </div>
          </div>
        </section>

        {/* Aanmelden */}
        <section className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-bold text-primair mb-6 reveal">Gun jezelf dit uur</h2>
          <p className="text-tekst/80 leading-relaxed mb-2 reveal">
            Even uit je hoofd, terug in je lichaam. En ontdekken wat zachte aanraking voor jou kan doen.
          </p>
          <p className="font-bold text-primair/90 leading-relaxed mb-8 reveal">
            Gratis masterclass · dinsdag 1 december · 10.00 uur
          </p>
          <AanmeldKnop />
          <p className="text-sm text-tekst/60 leading-relaxed mt-6 reveal">
            Na je aanmelding ontvang je direct een e-mail met de Zoomlink. Je e-mailadres gebruik ik alleen om je
            over deze masterclass en mijn aanbod te informeren. Afmelden kan altijd. Lees ook mijn{' '}
            <a href="/documenten/privacy-statement.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-primair">
              privacyverklaring
            </a>.
          </p>
        </section>

        {/* Disclaimer */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-12">
            <p className="text-sm text-tekst/60 leading-relaxed reveal">
              Acupressuur is een aanvulling op en geen vervanging van medische zorg. Heb je onverklaarde of
              aanhoudende pijn, ga dan eerst naar je huisarts.
            </p>
          </div>
        </section>
      </div>

      <ScrollReveal
        singles={['.reveal']}
        grids={['#herken-lijst', '#ontdekken-lijst', '#praktisch-lijst']}
      />
    </>
  );
}
