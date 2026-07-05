import type { Metadata } from "next";
import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionHeader from "@/components/common/section-header";
import CTASection from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Vanliga Frågor & Svar",
  description:
    "Svar på de vanligaste frågorna om Hijama-terapi, massage, bokning och förberedelse. Hittar du inte svaret? Kontakta oss.",
  alternates: { canonical: "/faq" },
};

const categories = [
  {
    name: "Om Hijama",
    faqs: [
      {
        q: "Vad är Hijama och hur fungerar det?",
        a: "Hijama (koppning) är en traditionell islamisk och medicinsk behandlingsmetod. Koppar placeras på huden och skapar ett sugvakuum. Vid våt Hijama görs sedan små, ytliga snitt med steril engångsutrustning för att dra ut stagnerad blod och toxiner. Det finns också torrkoppning, utan blodutsläpp.",
      },
      {
        q: "Är Hijama smärtsamt?",
        a: "De flesta beskriver behandlingen som en mild sugkänsla, inte smärta. Torrkoppning är helt smärtfri. Vid våt koppning är snitten mycket ytliga och minimala. Obehaget är kortvarigt och terapeuten säkerställer alltid din komfort.",
      },
      {
        q: "Är Hijama vetenskapligt bevisat?",
        a: "Ja, det finns ett växande antal vetenskapliga studier som stöder Hijamas effektivitet för smärtlindring, blodtryck och välmående. Den World Health Organization (WHO) erkänner koppning som en traditionell medicinsk praxis.",
      },
      {
        q: "Vad är skillnaden mellan torrkoppning och våt Hijama?",
        a: "Torrkoppning använder bara sugvakuumet utan snitt — perfekt för muskelterapi, fasciafrisättning och avkoppling. Våt Hijama (klassisk Hijama) inkluderar även ytliga snitt för djupare avgiftning och är den metod som rekommenderas vid de flesta terapeutiska indikationer.",
      },
    ],
  },
  {
    name: "Behandlingsförberedelse",
    faqs: [
      {
        q: "Hur förbereder jag mig inför en Hijama-behandling?",
        a: "Ät ett lätt mål 2 timmar innan, drick rikligt med vatten, undvik alkohol 24h innan, och informera oss om eventuella mediciner eller hälsotillstånd. En detaljerad förberedelselista skickas vid bokning.",
      },
      {
        q: "Vad ska jag ha på mig?",
        a: "Bär bekväma löst sittande kläder som ger terapeuten tillgång till behandlingsområdet. För rygg- och skulderbehandlingar rekommenderar vi linne eller lös t-shirt. Terapeuten tillhandahåller lakan och handduk.",
      },
      {
        q: "Kan jag äta innan behandlingen?",
        a: "Vi rekommenderar att du äter ett lätt mål 1–2 timmar innan behandlingen. Undvik tunga, fettrika måltider. Det är viktigt att du inte kommer fastande, särskilt till Hijama-behandlingar.",
      },
    ],
  },
  {
    name: "Eftervård",
    faqs: [
      {
        q: "Vad händer efter Hijama-behandlingen?",
        a: "Koppningsmärkena (brunröda cirklar) är normala och försvinner inom 3–10 dagar. Du kan känna mild trötthet direkt efteråt. Drick extra vatten, undvik intensiv träning och kallt vatten i 24 timmar. Detaljerade eftervårdsinstruktioner ges.",
      },
      {
        q: "Kan jag träna efter behandlingen?",
        a: "Undvik intensiv träning i 24 timmar efter Hijama-behandling. För massage kan lätt rörelse vara bra. Lyssna på din kropp — om du känner dig trött, vila.",
      },
      {
        q: "Hur länge varar effekterna?",
        a: "Effekterna varierar men många upplever förbättrad energi, reducerat smärta och bättre sömn i dagar till veckor. Regelbundna behandlingar ger kumulativa och mer varaktiga resultat.",
      },
    ],
  },
  {
    name: "Bokning & Priser",
    faqs: [
      {
        q: "Hur bokar jag en tid?",
        a: "Boka enkelt online via vår bokningssida, ring oss på +46 123 456 789, eller skicka e-post till info@hijamamassage.se. Vi svarar inom samma dag.",
      },
      {
        q: "Vad är er avbokningspolicy?",
        a: "Avbokning är gratis upp till 24 timmar innan behandlingen. Vid sen avbokning (under 24h) debiterar vi 50% av behandlingspriset. Utebliven behandling utan avbokning debiteras fullt pris.",
      },
      {
        q: "Erbjuder ni presentkort?",
        a: "Ja! Våra presentkort är ett populärt och omtyckt present. De är giltiga 12 månader och kan köpas för valfritt belopp eller specifik behandling. Kontakta oss för mer information.",
      },
      {
        q: "Har ni fri parkering?",
        a: "Vi har begränsade parkeringsmöjligheter direkt utanför kliniken. Det finns även parkeringshus och gatuparkering i närheten. Vi ligger dessutom nära kollektivtrafik.",
      },
    ],
  },
  {
    name: "Säkerhet & Kontraindikationer",
    faqs: [
      {
        q: "Är Hijama säkert?",
        a: "Ja, Hijama är mycket säkert när det utförs av certifierade terapeuter med steril engångsutrustning. Vi följer strikta hygienprotokoll och genomför alltid en hälsoscreening innan behandlingen.",
      },
      {
        q: "Finns det kontraindikationer?",
        a: "Ja. Hijama rekommenderas inte vid: graviditet, blödningsrubbningar, antikoagulantiabehandling, aktiv cancer, eller öppna sår. Vi genomför alltid en konsultation för att avgöra lämplighet.",
      },
      {
        q: "Kan barn få behandling?",
        a: "Avkopplande massage kan erbjudas till ungdomar över 16 år med förälderns samtycke. Hijama rekommenderas generellt inte för barn under 18 år. Kontakta oss för individuell bedömning.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=1920&q=70"
            alt="FAQ bakgrund"
            fill
            className="object-cover opacity-15"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/60 to-charcoal-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4">Hjälp & Svar</p>
          <h1 className="font-heading text-5xl lg:text-7xl font-light text-white mb-6 leading-tight">
            Vanliga{" "}
            <span className="italic font-normal text-gradient-gold">Frågor</span>
          </h1>
          <div className="h-px w-24 bg-linear-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6" />
          <p className="text-cream-200/80 text-lg max-w-xl mx-auto leading-relaxed">
            Svar på det du vill veta innan din behandling.
          </p>
        </div>
      </section>

      <section className="section-cream py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {categories.map((cat) => (
            <div key={cat.name} className="mb-14">
              <h2 className="font-heading text-2xl font-medium text-charcoal-900 mb-6 pb-3 border-b border-cream-200 flex items-center gap-3">
                <span className="w-1 h-6 rounded-full bg-gold-500 block" />
                {cat.name}
              </h2>
              <Accordion type="single" collapsible className="space-y-3">
                {cat.faqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`${cat.name}-${i}`}
                    className="bg-white border border-cream-200 rounded-xl px-6 data-[state=open]:border-gold-400 transition-all"
                  >
                    <AccordionTrigger className="text-left text-sm font-medium text-charcoal-900 hover:text-gold-600 hover:no-underline py-5 gap-4">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-charcoal-600 leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
