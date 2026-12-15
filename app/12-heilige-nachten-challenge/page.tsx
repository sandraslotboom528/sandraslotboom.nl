import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: '12 heilige nachten challenge',
  description: 'Een 12-daagse challenge met zelfacupressuur, de wijsheid van de 5 elementen en jouw persoonlijke kompas voor 2027. Van 25 december 2026 t/m 5 januari 2027.',
};

const AANMELD_URL = 'https://laposta.nl/f/ss4xy1tyhgtf';

function AanmeldKnop({ children }: { children: React.ReactNode }) {
  return (
    <a href={AANMELD_URL} target="_blank" rel="noopener noreferrer"
      className="inline-block bg-primair text-wit font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity reveal">
      {children}
    </a>
  );
}

export default function HeiligeNachtenChallengePage() {
  return (
    <>
      {/* Groene strook met de titel van de challenge */}
      <div className="bg-primair">
        <div className="max-w-3xl mx-auto px-6 py-16 md:py-20">
          <h1 className="text-3xl md:text-4xl font-bold text-wit leading-tight">
            12 heilige nachten – 5 elementen, 1 reis naar binnen
          </h1>
        </div>
      </div>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 pt-16 pb-16">
        <p className="text-lg font-bold text-primair/90 leading-relaxed mb-4 reveal">
          Laat los wat was, voel wat is en verwelkom wat mag ontstaan.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          Een 12-daagse challenge met zelfacupressuur, de wijsheid van de 5 elementen en jouw persoonlijke kompas
          voor 2027.
        </p>
        <p className="font-bold text-primair mb-8 reveal">25 december 2026 t/m 5 januari 2027 | € 9,50</p>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">
          Het einde van het jaar is vaak een periode waarin we vooral bezig zijn met alles wat nog moet. De
          feestdagen, afspraken, verplichtingen en ondertussen denken we alweer na over onze goede voornemens voor
          het nieuwe jaar.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">Maar wat als je deze overgang eens anders beleeft?</p>
        <ul id="intro-lijst" className="space-y-2 mb-6 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
          <li>Niet door direct nieuwe doelen te stellen.</li>
          <li>Niet door te bedenken wat er allemaal beter moet.</li>
          <li>Niet door op 1 januari een nieuwe versie van jezelf te willen zijn.</li>
        </ul>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">
          Maar door stil te staan bij wie je bent, wat je voelt en wat er in jou tot ontwikkeling mag komen.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">
          Tijdens de 12 heilige nachten neem ik je mee op een bijzondere reis door de 5 elementen vanuit de
          Traditionele Chinese Geneeskunde.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-8 reveal">
          Twaalf dagen waarin je jezelf iedere dag een klein moment van aandacht gunt. Waarin je door middel van
          acupressuur, reflectie en praktische opdrachten ontdekt wat de verschillende elementen jou kunnen vertellen.
        </p>
        <AanmeldKnop>Ja, ik doe mee voor € 9,50</AanmeldKnop>
      </section>

      {/* De bijzondere energie */}
      <section className="bg-wit">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-6 reveal">De bijzondere energie van de 12 heilige nachten</h2>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            De periode tussen Kerst en Driekoningen wordt ook wel de periode van de 12 heilige nachten genoemd.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Van oudsher wordt deze periode in verschillende Europese tradities gezien als een bijzondere
            overgangstijd. Een tijd tussen het oude en het nieuwe, waarin ruimte ontstaat voor verstilling, bezinning
            en bewustwording.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Iedere nacht staat symbolisch voor een maand van het komende jaar.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Vanuit de Chinese Geneeskunde bevinden we ons op dit moment in de meest Yinne tijd van het jaar. De natuur
            heeft zich teruggetrokken, de energie bevindt zich diep onder de oppervlakte en alles lijkt even tot
            stilstand te komen.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Toch is er onder die oppervlakte al een nieuwe beweging ontstaan. Vanaf de winterzonnewende neemt het
            licht langzaam weer toe.
          </p>
          <p className="font-bold text-primair mb-4 reveal">In het diepste Yin is de kiem van Yang al aanwezig.</p>
          <p className="text-tekst/80 leading-relaxed reveal">
            Ook in jou mag iets nieuws ontstaan, zonder dat je nu al precies hoeft te weten welke vorm het gaat
            aannemen.
          </p>
        </div>
      </section>

      {/* De natuur als voorbeeld */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-primair mb-6 reveal">Wat als je de natuur als voorbeeld neemt?</h2>
        <p className="text-tekst/80 leading-relaxed mb-1 reveal">
          Een boom vraagt zich in de winter niet af waarom hij nog niet bloeit.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">
          Een zaadje maakt zich geen zorgen over hoe snel het moet groeien.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">
          De natuur volgt haar eigen ritme. Iedere beweging heeft haar eigen functie en iedere fase is nodig om de
          volgende mogelijk te maken.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">
          Binnen de Traditionele Chinese Geneeskunde herkennen we dit ritme in de voedende cyclus van de 5 elementen.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-6 reveal">
          Tijdens deze challenge verbinden we de traditie van de 12 heilige nachten met de wijsheid van deze vijf
          natuurlijke bewegingen.
        </p>
        <ul id="elementen-lijst" className="space-y-3 mb-6 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
          <li>
            <strong className="text-primair">Metaal – Ik laat los:</strong> ontdek wat je niet langer met je mee hoeft
            te dragen en maak ruimte voor datgene wat werkelijk waardevol voor je is.
          </li>
          <li>
            <strong className="text-primair">Water – Ik vertrouw:</strong> vertraag, zoek de stilte op en luister naar
            wat er diep vanbinnen in jou leeft. Ervaar dat je niet altijd alle antwoorden hoeft te hebben.
          </li>
          <li>
            <strong className="text-primair">Hout – Ik groei:</strong> maak contact met je verlangens en ontdek welke
            richting je op wilt, zonder jezelf direct te beperken met de vraag hoe je daar moet komen.
          </li>
          <li>
            <strong className="text-primair">Vuur – Ik straal:</strong> sta stil bij wat jou vreugde brengt, waar jouw
            Hart sneller van gaat kloppen en wat jou het gevoel geeft dat je werkelijk leeft.
          </li>
          <li>
            <strong className="text-primair">Aarde – Ik voed mezelf:</strong> ontdek wat jij nodig hebt om je
            gedragen, gevoed en verbonden met jezelf te voelen. Geef je inzichten een plek in je dagelijks leven.
          </li>
        </ul>
        <p className="text-tekst/80 leading-relaxed reveal">Tijdens de laatste nacht brengen we alle vijf de elementen samen.</p>
      </section>

      {/* Twaalf acupressuurpunten */}
      <section className="bg-wit">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-6 reveal">Twaalf nachten, twaalf acupressuurpunten</h2>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">Iedere dag maken we gebruik van een ander acupressuurpunt.</p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Deze punten zijn niet willekeurig gekozen. Ieder punt heeft een specifieke relatie met de 5 elementen en
            de beweging die tijdens die nacht centraal staat.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Wist je bijvoorbeeld dat een acupressuurpunt op een Watermeridiaan ook een Houtpunt kan zijn? Of dat een
            punt op een Metaalmeridiaan verbonden kan zijn met het Aarde-element?
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            Juist deze onderlinge relaties maken de 5 elementen zo interessant.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-4 reveal">
            In de dagelijkse mails leg ik je uit waarom ik voor het betreffende acupressuurpunt heb gekozen en hoe de
            kwaliteiten van de verschillende elementen daarin samenkomen.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-6 reveal">
            Je hoeft tijdens deze challenge niet bezig te zijn met het behandelen van klachten. De acupressuurpunten
            vormen een ingang om je aandacht naar je lichaam te brengen en bewust stil te staan bij wat je ervaart.
          </p>
          <ul id="voelen-lijst" className="space-y-2 mb-6 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
            <li>Wat voel je?</li>
            <li>Welke gedachten komen er voorbij?</li>
            <li>Welke emoties dienen zich aan?</li>
          </ul>
          <p className="text-tekst/80 leading-relaxed reveal">Er is geen goed of fout. Je hoeft niets bijzonders te ervaren.</p>
        </div>
      </section>

      {/* Persoonlijk kompas */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-primair mb-6 reveal">Jouw persoonlijke kompas voor 2027</h2>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">Deze challenge stopt niet na twaalf dagen.</p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          Tijdens iedere heilige nacht verzamel je één woord. Een woord dat spontaan bij je opkomt, dat je raakt of
          dat de essentie van jouw ervaring weergeeft.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          Aan het einde van de challenge heb je twaalf persoonlijke woorden verzameld. Eén woord voor iedere maand van
          2027.
        </p>
        <p className="font-bold text-primair mb-4 reveal">Samen vormen deze woorden jouw persoonlijke kompas.</p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          Geen voorspelling van wat het nieuwe jaar je gaat brengen. Geen lijst met goede voornemens waaraan je jezelf
          moet houden. Maar twaalf persoonlijke herinneringen die je helpen om gedurende het jaar steeds weer even
          terug te keren naar jezelf.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          Daarnaast ontdek je tijdens de challenge jouw richtinggevende woord voor 2027 en schrijf je jouw eigen
          5-elementenmanifest.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          Een manifest waarin je vastlegt welke kwaliteiten van de vijf elementen jij bewust wilt meenemen in het
          nieuwe jaar.
        </p>
        <p className="text-tekst/80 leading-relaxed reveal">
          Zo creëer je iets wat je niet alleen tijdens de heilige nachten gebruikt, maar waar je het hele jaar op
          terug kunt vallen.
        </p>
      </section>

      {/* Wat ontvang je */}
      <section className="bg-wit">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-8 reveal">Wat ontvang je tijdens deze challenge?</h2>
          <div id="ontvang-lijst" className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-primair mb-2">12 dagelijkse inspiratiemails</h3>
              <p className="text-tekst/80 leading-relaxed">
                Iedere dag ontvang je een mail waarin ik je meeneem in het thema van de betreffende nacht, de
                kwaliteiten van het element en de achterliggende 5-elementenrelatie van het acupressuurpunt.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primair mb-2">12 acupressuurpunten</h3>
              <p className="text-tekst/80 leading-relaxed">
                Iedere dag ontdek je een ander acupressuurpunt, waarmee je zelf aan de slag kunt. Je hebt hiervoor
                geen voorkennis of speciale materialen nodig.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primair mb-2">Een digitaal werkboek van 18 pagina&apos;s</h3>
              <p className="text-tekst/80 leading-relaxed mb-4">
                Een speciaal voor deze challenge ontwikkeld werkboek waarin je al jouw ervaringen, inzichten en
                intenties kunt verzamelen.
              </p>
              <p className="text-tekst/80 leading-relaxed mb-2">Hierin vind je onder andere:</p>
              <ul className="space-y-2 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
                <li>Dagelijkse reflectievragen.</li>
                <li>Twaalf praktische challenges.</li>
                <li>Dagelijkse affirmaties.</li>
                <li>Ruimte voor je gedachten, dromen, gevoelens en lichamelijke gewaarwordingen.</li>
                <li>Een schrijfblad voor jouw twaalf verlangens voor 2027.</li>
                <li>Jouw persoonlijke kompas met twaalf woorden.</li>
                <li>Jouw richtinggevende woord voor het nieuwe jaar.</li>
                <li>Jouw persoonlijke 5-elementenmanifest.</li>
                <li>Een afsluitende reflectie.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Geen challenge waarin je van alles moet */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-primair mb-6 reveal">Geen challenge waarin je van alles moet</h2>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          Het woord challenge doet misschien vermoeden dat je jezelf ergens toe moet uitdagen. Dat je twaalf dagen
          lang iets moet volhouden of een bepaald resultaat moet behalen.
        </p>
        <p className="font-bold text-primair mb-4 reveal">Maar deze challenge is anders.</p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          De uitdaging zit juist in het vertragen. In het nemen van tijd voor jezelf. In het luisteren naar je lichaam
          en het ontdekken van wat er gebeurt wanneer je even niet bezig bent met alles wat er buiten jou speelt.
        </p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">Met ongeveer 10 tot 15 minuten per dag kun je al meedoen.</p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">En lukt het een dag niet? Dan pak je het op een ander moment weer op.</p>
        <p className="text-tekst/80 leading-relaxed reveal">
          De 5 elementen leren ons immers ook om flexibel te zijn en mee te bewegen met wat er op ons pad komt.
        </p>
      </section>

      {/* Voor wie */}
      <section className="bg-wit">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-6 reveal">Deze challenge is voor jou als...</h2>
          <ul id="voorwie-lijst" className="space-y-2 mb-8 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
            <li>je het oude jaar bewust wilt afsluiten en het nieuwe jaar met aandacht wilt beginnen;</li>
            <li>je nieuwsgierig bent naar de 5 elementen en de onderlinge samenhang;</li>
            <li>je kennis wilt maken met zelfacupressuur;</li>
            <li>je vaak bezig bent met alles en iedereen om je heen en jezelf daarin soms vergeet;</li>
            <li>je geen behoefte hebt aan een lange lijst met goede voornemens, maar wel aan een richting die bij jou past;</li>
            <li>je jezelf een moment van rust, reflectie en aandacht wilt gunnen tijdens de feestdagen.</li>
          </ul>
          <p className="font-bold text-primair reveal">
            Je hoeft geen ervaring te hebben met acupressuur, meditatie of de Chinese Geneeskunde. Nieuwsgierigheid is
            voldoende.
          </p>
        </div>
      </section>

      {/* Praktische informatie */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-primair mb-6 reveal">Praktische informatie</h2>
        <div className="bg-wit rounded-2xl p-8 space-y-2 text-tekst/80 leading-relaxed mb-8 reveal">
          <p><strong className="text-primair">Start:</strong> 25 december 2026</p>
          <p><strong className="text-primair">Laatste nacht:</strong> 5 januari 2027</p>
          <p><strong className="text-primair">Afsluitende reflectie:</strong> 6 januari 2027</p>
          <p><strong className="text-primair">Tijdsinvestering:</strong> ongeveer 10 tot 15 minuten per dag</p>
          <p><strong className="text-primair">Waar:</strong> online, vanuit je eigen vertrouwde omgeving</p>
          <p>
            <strong className="text-primair">Investering:</strong> slechts € 9,50 voor de complete challenge, inclusief
            alle dagelijkse mails en het digitale werkboek.
          </p>
        </div>
        <AanmeldKnop>Ik gun mezelf deze 12 bijzondere momenten</AanmeldKnop>
      </section>

      {/* Je hoeft op 1 januari nog niet te bloeien */}
      <section className="bg-wit">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-primair mb-6 reveal">Je hoeft op 1 januari nog niet te bloeien</h2>
          <p className="text-tekst/80 leading-relaxed mb-6 reveal">
            Misschien is dat wel de belangrijkste boodschap die ik je tijdens deze challenge wil meegeven.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-1 reveal">Je hoeft niet direct te weten waar je naartoe wilt.</p>
          <p className="text-tekst/80 leading-relaxed mb-1 reveal">Je hoeft niet alles wat achter je ligt volledig verwerkt te hebben.</p>
          <p className="text-tekst/80 leading-relaxed mb-6 reveal">
            Je hoeft niet op de eerste dag van het nieuwe jaar vol energie aan al je doelen te beginnen.
          </p>
          <p className="text-tekst/80 leading-relaxed mb-6 reveal">
            Ook jij mag de natuurlijke beweging van de elementen volgen.
          </p>
          <ul id="bewegen-lijst" className="space-y-2 mb-6 text-tekst/80 leading-relaxed border-l-2 border-primair/20 pl-5">
            <li>Loslaten wanneer het tijd is om los te laten.</li>
            <li>Vertragen wanneer je rust nodig hebt.</li>
            <li>Groeien wanneer de tijd daarvoor rijp is.</li>
            <li>Stralen wanneer je jouw innerlijke vuur voelt.</li>
            <li>En jezelf blijven voeden tijdens iedere fase van die reis.</li>
          </ul>
          <p className="font-bold text-primair reveal">
            Twaalf nachten waarin je jezelf niet hoeft te verbeteren, maar waarin je jezelf beter mag leren kennen.
          </p>
        </div>
      </section>

      {/* Afsluitende oproep */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-primair mb-4 reveal">Reis je met mij mee?</h2>
        <p className="text-lg font-bold text-primair/90 leading-relaxed mb-4 reveal">
          12 heilige nachten – 5 elementen, 1 reis naar binnen
        </p>
        <p className="text-tekst/80 leading-relaxed mb-4 reveal">
          12 dagen · 12 acupressuurpunten · 12 persoonlijke woorden · 1 persoonlijk kompas voor 2027
        </p>
        <p className="font-bold text-primair mb-8 reveal">Jouw investering: € 9,50</p>
        <AanmeldKnop>Ja, ik doe mee aan de 12 heilige nachten</AanmeldKnop>
      </section>

      <ScrollReveal
        singles={['.reveal']}
        grids={['#intro-lijst', '#elementen-lijst', '#voelen-lijst', '#ontvang-lijst', '#voorwie-lijst', '#bewegen-lijst']}
      />
    </>
  );
}
