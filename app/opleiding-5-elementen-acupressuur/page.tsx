import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Opleiding 5 elementen acupressuur voor lichaamswerkers',
  description:
    'Online opleiding 5 elementen acupressuur voor masseurs, reflexzonetherapeuten en andere lichaamswerkers. Leer welk punt je kiest én waarom.',
};

const TRAINING_URL = 'https://salacia.kennis.shop/pay/training-5-elementenacupressuur';

const resultaten = [
  {
    titel: 'Acupressuurpunten vinden en toepassen.',
    tekst:
      'Je leert waar de vijf-elementenpunten liggen en hoe je ze gebruikt met aandacht voor het comfort en de reactie van je cliënt.',
  },
  {
    titel: 'Een puntkeuze uitleggen.',
    tekst:
      'Je kunt benoemen of je kiest op basis van het meridiaanverloop, de traditionele functie van een punt of een relatie tussen de vijf elementen.',
  },
  {
    titel: 'Ook op afstand werken.',
    tekst:
      'Je oefent met vier routes om vanaf de plek van een pijnklacht een passend massagegebied te vinden, zonder dat je per se op de gevoelige plek werkt.',
  },
  {
    titel: 'Signalen in samenhang bekijken.',
    tekst:
      'Je leert het verschil tussen wat je ziet of hoort en wat je daar binnen de Chinese geneeskunde uit zou kunnen afleiden.',
  },
  {
    titel: 'Zelfacupressuur meegeven.',
    tekst:
      'Waar het past binnen jouw werk, kun je een cliënt laten zien hoe die een gekozen punt zelf kan vinden en zacht kan stimuleren.',
  },
];

const modules = [
  {
    titel: 'De basis: Qi, Yin en Yang en meridianen',
    tekst:
      'Je maakt kennis met de taal van de Chinese geneeskunde. Wat bedoelen we met Qi? Hoe helpen Yin en Yang je om verschillen in rust, activiteit, warmte en kou te beschrijven? En wat is het verschil tussen een meridiaan en een acupressuurpunt? Je krijgt de basis die je nodig hebt om de volgende modules te begrijpen, ook als je er nog nooit mee hebt gewerkt.',
  },
  {
    titel: 'De vijf elementen en hun onderlinge relaties',
    tekst:
      'Je leert Hout, Vuur, Aarde, Metaal en Water kennen als vijf verschillende bewegingen. Je ontdekt hoe ze elkaar voeden en begrenzen en wat we bedoelen met balans, relatief te weinig, relatief te veel en stagnatie. Met een zelfscan oefen je eerst op jezelf. Zo merk je hoe anders het is om signalen naast elkaar te leggen dan om op basis van één kenmerk een element te kiezen.',
  },
  {
    titel: 'De vijf-elementenpunten op de twaalf meridianen',
    tekst:
      'Je leert de Shu-antieke punten kennen: de vijf punten per hoofdmeridiaan die met de elementen verbonden zijn. Je krijgt per punt uitleg over de ligging, de traditionele functie en de plaats in het vijf-elementenmodel. Ook leer je hoe relaties zoals die tussen moeder- en kindpunten kunnen meewegen in je keuze. Dit is de puntenkennis waarop je in de latere praktijkmodules terugvalt.',
  },
  {
    titel: 'Wat kan bijdragen aan een disbalans?',
    tekst:
      'Je kijkt naar emoties, klimaatfactoren en andere mogelijke invloeden, zoals voeding, overbelasting, constitutie en trauma. In je praktijk helpt dit je concreter doorvragen: Wanneer begon het? Wat speelde er toen? En wat lijkt de klacht nu nog te beïnvloeden? Je oefent met het verschil tussen een mogelijke aanleiding en een conclusie die je nog niet kunt trekken.',
  },
  {
    titel: 'Pijnklachten en het verloop van de meridianen',
    tekst:
      'Je leert pijn beschrijven: waar zit die precies, hoe voelt die aan en wat verandert haar? Je maakt kennis met Volte- en Leegtepijn en volgt het externe en interne verloop van de twaalf hoofdmeridianen. Op de kaarten leer je herkennen welke meridianen langs een gebied lopen. Je sluit af met de Orgaanklok, die je in de volgende module op een praktische manier gebruikt.',
  },
  {
    titel: 'Meridianen in balans: vier manieren om op afstand te werken',
    tekst:
      'Hier staat de plek van de pijnklacht centraal. Je leert vier manieren om een meridiaan te kiezen: dezelfde meridiaan, het Yin-Yangkoppel, een directe buur op de Orgaanklok of de meridiaan die er recht tegenover ligt. Met de projectiekaarten bepaal je vervolgens welk gebied je op het gekozen traject verkent. Je werkt in deze module met een stukje van de meridiaan, niet per se met één specifiek punt.',
  },
  {
    titel: 'Wat je kunt waarnemen: zintuigen, weefsels en zielsaspecten',
    tekst:
      'Je verdiept je in de zintuigopeningen, weefsels en zichtbare uitingen van de elementen. Waarom horen bij Hout zowel de ogen als de nagels, maar staan ze in verschillende categorieën? Ook maak je kennis met Hun, Shen, Yi, Po en Zhi, aan de hand van herkenbare kwaliteiten zoals richting vinden, aandacht geven en lichamelijk gewaarworden. Je leert die verbanden gebruiken zonder uit één signaal af te leiden dat een Orgaan uit balans is.',
  },
  {
    titel: 'Van losse signalen naar een patroon van disbalans',
    tekst:
      'Je brengt je observaties, het verloop en de mogelijke ziekte-oorzaken samen. Per element vergelijk je een kleine selectie patronen van disbalans. Je ontdekt welke signalen je helpen om onderscheid te maken, welke informatie nog ontbreekt en waarom je bij het ene totaalbeeld een ander vijf-elementenpunt overweegt dan bij het andere. Je oefent met het onderbouwen van je keuze, niet met het uit je hoofd leren van vaste puntencombinaties.',
  },
  {
    titel: 'Vermoeidheid: dezelfde klacht, een ander totaalbeeld',
    tekst:
      'Iemand die vooral na het eten moe wordt, vertelt een ander verhaal dan iemand die zich de hele dag zwaar voelt of moe is maar moeilijk tot rust komt. Je leert gerichter vragen naar slaap, inspanning, herstel en maaltijden. Aan de hand van casussen vergelijk je mogelijke patronen van disbalans en oefen je met een puntkeuze.',
  },
  {
    titel: 'Spijsverteringsklachten: van observatie naar puntkeuze',
    tekst:
      'Je kijkt naar eetlust, een vol of opgeblazen gevoel en veranderingen in het ontlastingspatroon. De nadruk ligt op het verloop van de klacht, niet op voedingsadvies. Begon het na één grote maaltijd of speelt het al weken, ook na een kleine portie?',
  },
];

const vragen = [
  {
    vraag: 'Moet ik al iets weten over meridianen of de vijf elementen?',
    antwoord:
      'Nee. De opleiding start bij Qi, Yin en Yang en de meridianen. Je bouwt die kennis stap voor stap op voordat je met puntkeuze en casussen aan de slag gaat.',
  },
  {
    vraag: 'Leer ik alleen zelfacupressuur of ook hoe ik het bij cliënten inzet?',
    antwoord:
      'Je oefent de punten eerst op jezelf, zodat je leert hoe je ze vindt en hoe druk aanvoelt. Daarna vertaal je die kennis naar je eigen sessies, binnen de grenzen van je vak en met toestemming van je cliënt.',
  },
  {
    vraag: 'Leer ik een diagnose stellen?',
    antwoord:
      'Nee. Je leert signalen binnen het model van de Chinese geneeskunde ordenen en een mogelijk patroon van disbalans herkennen. Dat is geen medische diagnose. Acupressuur is een aanvulling op je lichaamswerk, geen vervanging van passende medische zorg.',
  },
  {
    vraag: 'Moet ik wachten tot alle tien de modules beschikbaar zijn?',
    antwoord:
      'Nee. Je kunt beginnen met de modules die al klaarstaan. De opleiding groeit verder en de volgende modules zijn inbegrepen bij je inschrijving.',
  },
];

export default function TrainingPage() {
  return (
    <>
      {/* Hero — herosectie-acupressuuropleiding.jpg als achtergrond */}
      <div className="hero-section" style={{ backgroundImage: "url('/fotos/herosectie-acupressuuropleiding.jpg')" }}>
        <div className="hero-overlay">
          <h1 className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
            Voeg acupressuur toe aan je praktijk. Weet welk punt je kiest én waarom.
          </h1>
        </div>
      </div>

      <div className="hero-cover">
        {/* Intro */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <p className="text-2xl font-bold text-primair leading-snug mb-6 reveal">
            De online opleiding 5 elementen acupressuur voor lichaamswerkers die verder willen dan een lijstje
            drukpunten.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Als masseur, reflexzonetherapeut of andere lichaamswerker ben je gewend om te kijken, te voelen en af te
            stemmen. Je merkt waar iemand spanning vasthoudt, hoe een klacht verandert tijdens een sessie of wanneer
            het juist prettig is om wat meer afstand te houden van een gevoelige plek.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Maar als je daar acupressuur aan wilt toevoegen, begint vaak het zoeken. Welk punt kies je? Werk je bij
            de plek van de klacht of ergens anders op het lichaam? En waarom zou je bij twee cliënten met dezelfde
            klacht niet automatisch hetzelfde doen?
          </p>
          <p className="text-tekst/80 leading-relaxed mb-8 reveal">
            In deze opleiding leer je die keuzes onderbouwen. Je gebruikt de vijf elementen, het verloop van de
            meridianen en de functies van de acupressuurpunten om te bepalen wat past bij jouw cliënt én bij de
            manier waarop jij werkt.
          </p>
          <a href={TRAINING_URL} target="_blank" rel="noopener noreferrer"
            className="inline-block bg-primair text-wit font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity reveal">
            Ik wil acupressuur leren toepassen in mijn praktijk →
          </a>
          <p className="text-tekst/60 text-sm mt-4 reveal">
            Online opleiding · In je eigen tempo · Geen voorkennis van de Chinese geneeskunde nodig
          </p>
        </section>

        {/* Weten waarom je een punt kiest */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-bold text-primair mb-6 reveal">
              Van ‘dit punt is goed voor de schouder’ naar weten waarom je het kiest
            </h2>
            <p className="text-tekst/80 leading-relaxed mb-4 reveal">
              Stel: een cliënt komt bij je met een gevoelige schouder. Rechtstreeks op die plek werken voelt voor
              deze cliënt niet prettig. In de opleiding leer je eerst kijken waar de klacht zit en welke meridiaan
              daar loopt. Daarna verken je hoe je via een meridiaanrelatie en een projectie een passend gebied op
              afstand kunt kiezen.
            </p>
            <p className="text-tekst/80 leading-relaxed mb-4 reveal">
              Bij een andere cliënt valt juist op dat de spanning wisselt, op drukke dagen toeneemt en samengaat met
              andere signalen. Dan kun je een tweede ingang gebruiken: wat valt op aan het totaalbeeld en welk
              patroon van disbalans zou daarbij kunnen passen? Vanuit die vraag kun je een specifiek
              vijf-elementenpunt kiezen en uitleggen waarom je dat overweegt.
            </p>
            <p className="text-tekst/80 leading-relaxed reveal">
              Dat zijn twee verschillende manieren van werken. Je hoeft ze niet in elke sessie allebei te gebruiken.
              Het gaat erom dat je weet welke ingang je kiest en wat die jou vertelt.
            </p>
          </div>
        </section>

        {/* Wat kun je met deze opleiding */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="two-col">
            <div className="col-text">
              <h2 className="text-2xl font-bold text-primair mb-6 reveal">
                Wat kun je met deze opleiding in je praktijk?
              </h2>
              <ul id="resultaten-lijst" className="space-y-5">
                {resultaten.map((r) => (
                  <li key={r.titel} className="border-l-2 border-primair/20 pl-5">
                    <p className="font-bold text-primair mb-1">{r.titel}</p>
                    <p className="text-tekst/80 leading-relaxed">{r.tekst}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-image">
              <img src="/fotos/website-nier1.jpg" alt="Een acupressuurpunt op de voetzool wordt gestimuleerd met een drukpen" />
            </div>
          </div>
        </section>

        {/* Lesprogramma */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-bold text-primair mb-8 reveal">
              Het lesprogramma: tien modules van basis tot praktijkcasus
            </h2>
            <ul id="modules-lijst" className="border-t border-primair/20">
              {modules.map((m, i) => (
                <li key={m.titel} className="border-b border-primair/20">
                  <details className="group" open={i === 0}>
                    <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-primair">
                      <span>
                        <span className="block text-sm font-normal text-tekst/60">Module {i + 1}</span>
                        {m.titel}
                      </span>
                      <span aria-hidden="true" className="text-2xl font-normal leading-none transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="text-tekst/80 leading-relaxed pb-5">{m.tekst}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Voor wie */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="two-col flip">
            <div className="col-text">
              <h2 className="text-2xl font-bold text-primair mb-6 reveal">Voor wie is deze opleiding?</h2>
              <p className="text-tekst/80 leading-relaxed mb-4 reveal">
                Deze opleiding is voor jou als je al met het lichaam werkt en acupressuur bewust wilt toevoegen aan
                wat je doet. Bijvoorbeeld als je masseur, sportmasseur of reflexzonetherapeut bent, of een andere
                vorm van lichaamswerk aanbiedt.
              </p>
              <p className="text-tekst/80 leading-relaxed mb-4 reveal">
                Misschien gebruik je al drukpunten, maar grijp je vaak terug op dezelfde paar punten. Of je bent
                nieuwsgierig naar de Chinese geneeskunde, maar vindt het lastig om de stap van theorie naar je
                behandeltafel te maken. In beide gevallen beginnen we bij de basis en bouwen we op naar keuzes die
                je in gewone taal kunt uitleggen.
              </p>
              <p className="font-bold text-primair reveal">
                Je hoeft je eigen werkwijze niet te vervangen. Je leert waar acupressuur iets kan toevoegen aan een
                sessie en wanneer je het juist weglaat.
              </p>
            </div>
            <div className="col-image">
              <img src="/fotos/website-nei-1.jpg" alt="De 5 elementen: Hout, Vuur, Aarde, Metaal en Water en hoe ze elkaar voeden en in evenwicht houden" />
            </div>
          </div>
        </section>

        {/* Zo leer je */}
        <section className="bg-wit">
          <div className="max-w-5xl mx-auto px-6 py-16">
            <div className="two-col">
              <div className="col-text">
                <h2 className="text-2xl font-bold text-primair mb-6 reveal">Zo leer je</h2>
                <p className="text-tekst/80 leading-relaxed mb-4 reveal">
                  Je volgt de opleiding online, in je eigen tempo. Je kunt de theorie eerst rustig doornemen, de
                  ligging van punten op jezelf oefenen en de meridiaankaarten erbij pakken wanneer je iets wilt
                  terugzoeken. Later gebruik je de casussen om je keuzes te oefenen voordat je ze in je eigen
                  praktijk toepast.
                </p>
                <p className="text-tekst/80 leading-relaxed reveal">
                  Ik ben Sandra Slotboom, acupuncturist en oprichter van Salacia. Ik wil dat je na een les niet
                  alleen weet waar een punt ligt, maar ook kunt uitleggen waarom je het zou gebruiken. Daarom bouwen
                  we steeds op van kijken en voelen naar kiezen en toepassen.
                </p>
              </div>
              <div className="col-image">
                <img src="/fotos/website-portret.jpg" alt="Portret van Sandra Slotboom" />
              </div>
            </div>
          </div>
        </section>

        {/* Veelgestelde vragen */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-8 reveal">Veelgestelde vragen</h2>
          <ul id="faq-lijst" className="border-t border-primair/20">
            {vragen.map((v) => (
              <li key={v.vraag} className="border-b border-primair/20">
                <details className="group">
                  <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-primair">
                    {v.vraag}
                    <span aria-hidden="true" className="text-2xl font-normal leading-none transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="text-tekst/80 leading-relaxed pb-5">{v.antwoord}</p>
                </details>
              </li>
            ))}
          </ul>
        </section>

        {/* Afsluiting */}
        <section className="bg-wit">
          <div className="max-w-3xl mx-auto px-6 py-16 text-center">
            <h2 className="text-2xl font-bold text-primair mb-6 reveal">
              Wil je acupressuur een plek geven in jouw praktijk?
            </h2>
            <p className="text-tekst/80 leading-relaxed mb-8 reveal">
              Begin met de basis, leer de punten kennen en bouw stap voor stap op naar het maken van je eigen
              keuzes. Zodat je bij een volgende sessie niet hoeft te denken ‘Welk punt hoorde ook alweer bij deze
              klacht?’, maar kunt uitleggen: ‘Dit valt me op, daarom kies ik deze ingang en dit is waarom ik hier
              werk.’
            </p>
            {/* Actueel aanbod: prijs, aantal modules en Q&A-data hier bijwerken */}
            <div className="bg-achtergrond rounded-2xl p-8 mb-8 text-left reveal">
              <h3 className="text-xl font-bold text-primair mb-4">Stap nu in voor €250,-</h3>
              <p className="text-tekst/80 leading-relaxed mb-4">
                De eerste 7 modules staan voor je klaar, inclusief de module met de acupressuurpunten. Je kunt
                dus meteen beginnen en ze in je eigen tempo doorlopen.
              </p>
              <p className="text-tekst/80 leading-relaxed mb-4">
                De instapprijs van €250,- geldt nog t/m 1 januari 2027. Dan is de volgende module klaar en gaat de
                prijs omhoog naar €320,-. Als je nu instapt, krijg je alle volgende modules erbij zonder extra te
                betalen.
              </p>
              <p className="text-tekst/80 leading-relaxed mb-4">
                Ook zijn er 2 Q&amp;A’s inbegrepen waarin je jouw vragen kunt stellen over de theorie en de
                acupressuurpunten. Deze vinden plaats op:
              </p>
              <ul className="space-y-1 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
                <li>Woensdag 20 januari om 19.00 uur</li>
                <li>Maandag 1 februari om 14.00 uur</li>
              </ul>
            </div>
            <a href={TRAINING_URL} target="_blank" rel="noopener noreferrer"
              className="inline-block bg-primair text-wit font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity reveal">
              Bekijk het actuele aanbod en schrijf je in →
            </a>
          </div>
        </section>
      </div>

      <ScrollReveal
        singles={['.reveal']}
        grids={['#resultaten-lijst', '#modules-lijst', '#faq-lijst']}
      />
    </>
  );
}
