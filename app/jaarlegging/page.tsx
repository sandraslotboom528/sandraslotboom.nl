import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Jouw jaar in kaarten',
  description:
    'Workshop jaarlegging op zondag 3 januari 2027 in Delft: met meditatie, zelfacupressuur en orakelkaarten maak je je eigen jaarlegging voor 2027.',
};

// Tijdelijk via het contactformulier, zolang het Laposta-formulier aanmeldingen niet verwerkt.
// Terugzetten naar: 'https://laposta.nl/f/ssgx4sntuu6k'
const AANMELD_URL = '/contact?aanmelding=jaarlegging';

const stappen = [
  {
    titel: '1. Je trekt jouw jaarkaart voor 2027',
    tekst: [
      <>
        We beginnen met een meditatie rond je intentie voor het nieuwe jaar. Je maakt kennis met{' '}
        <strong className="text-primair">Pericard 6</strong>, de Innerlijke Poort, en houdt dit acupressuurpunt
        zacht vast terwijl je aandacht geeft aan hoe jij 2027 wilt beleven.
      </>,
      <>
        Daarna trek je één kaart. Welke kwaliteit mag jou dit jaar begeleiden? Deze kaart krijgt straks een plek in
        het midden van je jaarlegging.
      </>,
    ],
  },
  {
    titel: '2. Je verkent wat je loslaat, meeneemt en uitnodigt',
    tekst: [
      <>
        In de tweede meditatie begeleid ik je met drie acupressuurpunten. Je neemt even de tijd om iets neer te
        zetten, te voelen wat jou het afgelopen jaar heeft gedragen en ruimte te maken voor wat zich in 2027 mag
        ontwikkelen.
      </>,
      <>
        Na de meditatie trek je drie kaarten. Eén voor wat je mag loslaten, één voor wat je wilt meenemen en één
        voor wat je wilt uitnodigen.
      </>,
    ],
  },
  {
    titel: '3. Je maakt jouw jaarlegging met twaalf maandkaarten',
    tekst: [
      <>
        In de laatste ronde neem ik je in een meditatie mee door de{' '}
        <strong className="text-primair">vijf elementen</strong>. Van de stilte van Water en de groei van Hout naar
        de warmte van Vuur, de voeding van Aarde en de helderheid van Metaal.
      </>,
      <>
        Daarna trek je voor iedere maand van 2027 één kaart. Je legt de maanden in een cirkel om je jaarkaart heen
        en schrijft bij elke kaart je eerste indruk op. In januari kun je bij je eerste maandkaart beginnen. In
        februari kom je terug bij de volgende. Zo kun je je legging het hele jaar blijven gebruiken.
      </>,
      <>
        We sluiten af met een korte meditatie waarin je terugkomt bij je jaarkaart en je intentie. Je kiest één zin
        die je wilt onthouden, zodat je die in een gewone, drukke week ook weer makkelijk kunt terugvinden.
      </>,
    ],
  },
];

const knop =
  'inline-block bg-primair text-wit font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity reveal';

export default function JaarleggingPage() {
  return (
    <>
      <div className="hero-section" style={{ backgroundImage: "url('/fotos/header-jaarlegging.jpg')" }}>
        <div className="hero-overlay">
          <h1 className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
            Jouw jaar in kaarten
          </h1>
        </div>
      </div>

      <div className="hero-cover">
        {/* Intro */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <p className="text-lg font-bold text-primair/90 leading-relaxed mb-2 reveal">
            Workshop met meditatie, zelfacupressuur en orakelkaarten op 3 januari 2027
          </p>
          <p className="text-tekst/60 mb-8 reveal">
            Zondag 3 januari 2027 · 10.00 uur tot ongeveer 11.30 uur, met uitloop tot 12.00 uur · Omanstraat 58 ·
            € 27,50
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Het nieuwe jaar is net begonnen. Misschien heb je al van alles bedacht wat je wilt doen.
          </p>
          <p className="font-bold text-primair mb-6 reveal">
            Maar heb je ook even stilgestaan bij hoe je je dagen eigenlijk wilt beleven?
          </p>
          <p className="text-tekst/80 leading-relaxed mb-8 reveal">
            Tijdens deze workshop neem je daar een ochtend de tijd voor. Je staat stil bij wat je uit 2026 wilt
            meenemen en waar je in 2027 meer ruimte voor wilt maken. Met begeleide meditaties, zachte zelfacupressuur
            en orakelkaarten maak je je eigen jaarlegging. Aan het einde heb je één centrale jaarkaart, drie kaarten
            voor de overgang naar het nieuwe jaar en twaalf maandkaarten waar je in de loop van 2027 bij kunt
            terugkomen.
          </p>
          <a href={AANMELD_URL} className={knop}>
            Ik wil meedoen →
          </a>
        </section>

        {/* Hoe werken orakelkaarten */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-bold text-primair mb-6 reveal">Hoe werken orakelkaarten?</h2>
            <p className="text-tekst/80 leading-relaxed mb-4 reveal">
              Een orakelkaart geeft je iets om bij stil te staan. Je trekt een kaart bij een vraag en kijkt eerst naar
              het beeld. Misschien valt je oog meteen op een kleur, een woord of een klein detail. Wat jij daarin
              ziet, kan je helpen om anders naar je vraag te kijken of woorden te geven aan iets wat je al voelde.
            </p>
            <p className="text-tekst/80 leading-relaxed mb-4 reveal">
              Stel dat je jezelf afvraagt waar je in 2027 meer ruimte voor wilt maken. Je trekt een kaart met een open
              deur. Misschien denk jij meteen aan vaker naar buiten gaan. Iemand anders ziet in diezelfde deur de
              uitnodiging om eindelijk ergens binnen te stappen.
            </p>
            <p className="font-bold text-primair mb-4 reveal">
              Het beeld is hetzelfde. Wat het bij je oproept, is persoonlijk.
            </p>
            <p className="text-tekst/80 leading-relaxed reveal">
              Tijdens de workshop gebruiken we de kaarten als aanleiding voor reflectie. De tekst in het boekje kan je
              daarna nog een invalshoek geven. Je eigen eerste indruk krijgt alle ruimte.
            </p>
          </div>
        </section>

        {/* Dit gaan we doen */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-8 reveal">Dit gaan we doen</h2>
          <ul id="stappen-lijst" className="space-y-8">
            {stappen.map((s) => (
              <li key={s.titel} className="border-l-2 border-primair/20 pl-5">
                <p className="font-bold text-primair mb-2">{s.titel}</p>
                {s.tekst.map((t, i) => (
                  <p key={i} className="text-tekst/80 leading-relaxed mb-3 last:mb-0">
                    {t}
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </section>

        {/* Voor wie */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-bold text-primair mb-6 reveal">Is deze workshop iets voor jou?</h2>
            <p className="text-tekst/80 leading-relaxed mb-4 reveal">
              Deze ochtend past bij je als je het jaar graag bewust wilt beginnen, nieuwsgierig bent naar
              orakelkaarten of het fijn vindt om eens rustig stil te staan bij wat jij belangrijk vindt.
            </p>
            <p className="text-tekst/80 leading-relaxed mb-4 reveal">
              Ook als je voor het eerst mediteert, een kaart trekt of zelfacupressuur probeert, kun je gewoon
              meedoen.
            </p>
            <p className="font-bold text-primair reveal">Ik begeleid je stap voor stap.</p>
          </div>
        </section>

        {/* Praktische informatie */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-6 reveal">Praktische informatie</h2>
          <div className="bg-wit rounded-2xl p-8 space-y-2 text-tekst/80 leading-relaxed reveal">
            <p><strong className="text-primair">Datum:</strong> zondag 3 januari 2027</p>
            <p><strong className="text-primair">Tijd:</strong> 10.00–11.30 uur, met mogelijke uitloop tot 12.00 uur</p>
            <p><strong className="text-primair">Locatie:</strong> Omanstraat 58 in Delft</p>
            <p><strong className="text-primair">Prijs:</strong> € 27,50 per persoon (maximaal 4 deelnemers)</p>
          </div>
        </section>

        {/* Afsluiting */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-16 text-center">
            <p className="text-tekst/80 leading-relaxed mb-4 reveal">
              Wil je het nieuwe jaar beginnen met een ochtend voor jezelf en een persoonlijke jaarlegging om later bij
              terug te komen?
            </p>
            <p className="font-bold text-primair mb-8 reveal">Dan zie ik je graag op 3 januari.</p>
            <a href={AANMELD_URL} className={knop}>
              Ja, ik doe mee voor € 27,50 →
            </a>
          </div>
        </section>
      </div>

      <ScrollReveal singles={['.reveal']} grids={['#stappen-lijst']} />
    </>
  );
}
