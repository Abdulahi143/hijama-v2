import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Check, ArrowLeft, Calendar } from "lucide-react";
import CTASection from "@/components/sections/cta-section";
import { BOKADIREKT_URL } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

const services: Record<
  string,
  {
    title: string;
    tagline: string;
    description: string[];
    duration: number;
    price: number;
    category: string;
    image: string;
    benefits: string[];
    indications: string[];
    contraindications: string[];
    preparation: string[];
  }
> = {
  "hijama-therapy": {
    title: "Hijama Terapi",
    tagline: "Traditionell koppning för djup rening och helande",
    description: [
      "Hijama, eller traditionell koppning, är en av de äldsta kända terapeutiska metoderna i världen med rötter i islamisk medicin och forntida kinesisk och egyptisk healing.",
      "Under behandlingen placeras speciella koppar på huden för att skapa ett sugvakuum. Vid våt koppning görs små, ytliga snitt för att möjliggöra att gammal, stagnerad blod och toxiner dras ut ur kroppen.",
      "Moderna studier visar att Hijama aktiverar kroppens immunsystem, förbättrar mikrocirkulationen och stimulerar frisättningen av endorfiner — kroppens egna smärtstillande ämnen.",
    ],
    duration: 60,
    price: 895,
    category: "hijama",
    image: "https://images.unsplash.com/photo-1572459713174-c395af5d57ae?auto=format&fit=crop&w=1920&q=80",
    benefits: [
      "Djup avgiftning och rening av kroppen",
      "Förbättrad blodcirkulation och syresättning",
      "Stärkt immunförsvar",
      "Lindring av kronisk smärta",
      "Reducerad inflammation",
      "Förbättrad sömnkvalitet",
      "Ökad energinivå och vitalitet",
    ],
    indications: [
      "Reumatiska sjukdomar och ledsmärta",
      "Kronisk rygg- och nackvärk",
      "Migrän och huvudvärk",
      "Fertilitetsstöd",
      "Högt blodtryck",
      "Andningsbesvär",
    ],
    contraindications: [
      "Graviditet",
      "Blödningsrubbningar",
      "Aktiv cancer",
      "Blodförtunnande medicin",
      "Öppen sårskada i behandlingsområdet",
    ],
    preparation: [
      "Ät ett lätt mål 2 timmar innan behandlingen",
      "Drick rikligt med vatten dagen innan och morgonen för behandlingen",
      "Undvik alkohol och koffein 24 timmar innan",
      "Bär bekväma kläder som ger tillgång till behandlingsområdet",
    ],
  },
  "deep-tissue-massage": {
    title: "Djupvävsmassage",
    tagline: "Intensiv muskelterapi för kronisk spänning",
    description: [
      "Djupvävsmassage är en intensiv form av massage som riktar sig mot de djupare lagren av muskelvävnad och bindväv. Det är den idealiska behandlingen för personer med kronisk muskelspänning.",
      "Med kontrollerat tryck och specifika rörelser löser upp terapeuten adhesioner (sammanklibbade muskelfibrer), frigör fascia och återställer muskelns naturliga funktion.",
      "Behandlingen är populär bland idrottare, kontorsarbetare och alla som lider av hållningsrelaterade besvär.",
    ],
    duration: 75,
    price: 995,
    category: "massage",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1920&q=80",
    benefits: [
      "Löser upp kronisk muskelspänning",
      "Förbättrar rörlighet och flexibilitet",
      "Korrigerar hållningsproblem",
      "Lindrar tennis- och golfbåge",
      "Snabbare återhämtning efter träning",
      "Reducerar ärrbildning",
    ],
    indications: [
      "Kronisk rygg- och nacksmärta",
      "Hållningsbesvär",
      "Idrottsskador och rehabilitering",
      "Tennis- och golfbåge",
      "Skulder- och höftspänningar",
    ],
    contraindications: [
      "Akut inflammation eller skada",
      "Blodpropp (DVT)",
      "Öppna sår eller hudutslag",
      "Direkt efter kirurgi",
    ],
    preparation: [
      "Drick extra vatten dagen för behandlingen",
      "Undvik tung fysisk träning 24 timmar innan",
      "Kom i tid för att fylla i hälsoformulär",
      "Kommunicera med terapeuten om känsliga områden",
    ],
  },
  "relaxation-massage": {
    title: "Avkopplande Massage",
    tagline: "Mjuk helkroppsmassage för total avkoppling",
    description: [
      "Den klassiska avkopplande massagen är den perfekta behandlingen för att hantera stress, förbättra sömn och återhämta sig mentalt och fysiskt från vardagens krav.",
      "Med varma, doftande oljor och lugna, rytmiska rörelser arbetar terapeuten med hela kroppen för att aktivera det parasympatiska nervsystemet — kroppens 'vila och smälta'-läge.",
      "Behandlingen är skräddarsydd efter dina önskemål — välj intensitet, fokusområden och önskat tempo.",
    ],
    duration: 60,
    price: 795,
    category: "massage",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1920&q=80",
    benefits: [
      "Djup mental avkoppling",
      "Reducerat stresshormonnivåer",
      "Förbättrad sömnkvalitet",
      "Ökad blodcirkulation",
      "Lindring av ytlig muskelspänning",
      "Förbättrad humör och välmående",
    ],
    indications: [
      "Stress och oro",
      "Sömnstörningar",
      "Lätt muskelspänning",
      "Allmänt välmående och förebyggande",
      "Återhämtning efter sjukdom",
    ],
    contraindications: [
      "Feber eller akut sjukdom",
      "Graviditet (första trimestern)",
      "Allvarliga hudinfektioner",
    ],
    preparation: [
      "Kom 10–15 minuter tidigt för att slappna av",
      "Undvik tung mat 2 timmar innan",
      "Välj ditt favorit aromaterapi i förväg",
      "Stäng av telefonen för full avkoppling",
    ],
  },
  "wellness-treatments": {
    title: "Wellness Behandling",
    tagline: "Skräddarsydda paket för helhetshälsa",
    description: [
      "Våra wellness-paket är den ultimata upplevelsen för de som vill adressera hälsan på alla nivåer. Vi kombinerar Hijama, massage och andra terapeutiska modaliteter i en sömlös behandling.",
      "Varje wellness-paket börjar med en djupgående konsultation för att förstå dina mål, hälsotillstånd och önskemål. Därifrån skapar vi ett helt personaliserat behandlingsprogram.",
      "Dessa behandlingar är populära som gåvor, för special occasions, eller för de som söker ett allomfattande wellness-program.",
    ],
    duration: 90,
    price: 1295,
    category: "wellness",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1920&q=80",
    benefits: [
      "Komplett holistisk behandling",
      "Personaliserat program",
      "Kombinerar flera terapimetoder",
      "Djup avkoppling och återhämtning",
      "Uppföljningsprogram ingår",
      "Perfekt presenter och gåvor",
    ],
    indications: [
      "Burnout och utmattning",
      "Special occasions och presenter",
      "Komplexa hälsomål",
      "Regelbundet wellness-program",
    ],
    contraindications: [
      "Beror på inkluderade behandlingsmodaliteter",
      "Diskuteras vid konsultation",
    ],
    preparation: [
      "Boka 90 minuters klot utan avbrott",
      "Klä dig bekvämt och komfortabelt",
      "Diskutera eventuella mediciner eller tillstånd i förväg",
      "Planera återhämtningstid efter behandlingen",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Behandling hittades inte" };
  return {
    title: service.title,
    description: service.tagline,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-120 flex items-end overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal-900/90 via-charcoal-900/40 to-transparent" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-cream-200/70 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={15} /> Alla Behandlingar
          </Link>
          <Badge className="mb-4 bg-gold-500/80 text-charcoal-900 text-[10px] font-semibold uppercase tracking-wider border-0">
            {service.category}
          </Badge>
          <h1 className="font-heading text-4xl lg:text-6xl font-light text-white mb-3 leading-tight">
            {service.title}
          </h1>
          <p className="text-cream-200/80 text-lg max-w-xl">{service.tagline}</p>
          <div className="flex items-center gap-6 mt-6">
            <span className="flex items-center gap-1.5 text-cream-200 text-sm">
              <Clock size={15} className="text-gold-400" />
              {service.duration} minuter
            </span>
            <span className="text-cream-200 text-sm">
              <span className="font-heading text-2xl font-semibold text-gold-400">{service.price}</span>
              {" SEK"}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="font-heading text-3xl font-light text-charcoal-900 mb-6">
                  Om Behandlingen
                </h2>
                <div className="space-y-4">
                  {service.description.map((para, i) => (
                    <p key={i} className="text-charcoal-600 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-light text-charcoal-900 mb-5">
                  Fördelar & Resultat
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 bg-cream-50 rounded-xl p-4 border border-cream-200">
                      <div className="w-5 h-5 rounded-full bg-gold-400/15 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={11} className="text-gold-600" strokeWidth={3} />
                      </div>
                      <span className="text-sm text-charcoal-700">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-heading text-xl font-medium text-charcoal-900 mb-4">
                    Indikationer
                  </h3>
                  <ul className="space-y-2">
                    {service.indications.map((ind) => (
                      <li key={ind} className="flex items-start gap-2 text-sm text-charcoal-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                        {ind}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading text-xl font-medium text-charcoal-900 mb-4">
                    Kontraindikationer
                  </h3>
                  <ul className="space-y-2">
                    {service.contraindications.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm text-charcoal-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Booking sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-cream-50 border border-cream-200 rounded-2xl p-8">
                <div className="text-center mb-6">
                  <div className="font-heading text-4xl font-light text-charcoal-900">
                    {service.price}
                    <span className="text-lg ml-1 text-charcoal-500">SEK</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-sm text-charcoal-500 mt-1">
                    <Clock size={13} />
                    <span>{service.duration} minuter</span>
                  </div>
                </div>

                <Button asChild className="w-full bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full py-6 mb-3">
                  <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    <Calendar size={16} />
                    Boka Nu
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full border-charcoal-800 text-charcoal-800 rounded-full py-6">
                  <Link href="/contact">Fråga Oss</Link>
                </Button>

                <div className="mt-8">
                  <h4 className="font-heading text-sm font-medium text-charcoal-900 mb-4 uppercase tracking-wider">
                    Förberedelse
                  </h4>
                  <ul className="space-y-2.5">
                    {service.preparation.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-xs text-charcoal-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
