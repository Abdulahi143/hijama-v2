import { ChevronRight, Clock } from "lucide-react";

import { BOKADIREKT_URL } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CTASection from "@/components/sections/cta-section";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SectionHeader from "@/components/common/section-header";

export const metadata: Metadata = {
  title: "Behandlingar & Tjänster",
  description:
    "Utforska vårt kompletta utbud av Hijama-terapi, djupvävsmassage, avkopplande massage och wellness-behandlingar. Professionellt och certifierat.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "Hijama Terapi",
    slug: "hijama-therapy",
    tagline: "Traditionell koppningsbehandling för djup rening och healing",
    description:
      "Hijama (våt koppning) är en av världens äldsta healingmetoder. Behandlingen förbättrar blodcirkulationen, stimulerar immunförsvaret och hjälper kroppen att renas från toxiner. Utförs av certifierade specialister med steril engångsutrustning.",
    duration: 60,
    price: 895,
    category: "hijama",
     image: "/images/hero_image.jpg",
    benefits: ["Avgiftning", "Smärtlindring", "Blodcirkulation", "Immunförsvar"],
    featured: true,
  },
  {
    title: "Djupvävsmassage",
    slug: "deep-tissue-massage",
    tagline: "Intensiv muskelterapi för kronisk spänning och smärta",
    description:
      "Djupvävsmassage når de djupa muskellagren för att lösa upp kroniska spänningar, adhesioner och sammandragningar. Idealisk för idrottare, kontorsarbetare och alla med långvarig muskelspänning.",
    duration: 75,
    price: 995,
    category: "massage",
    image: "/images/hero_image.jpg",
    benefits: ["Muskelavspänning", "Hållning", "Flexibilitet", "Smärtlindring"],
    featured: true,
  },
  {
    title: "Avkopplande Massage",
    slug: "relaxation-massage",
    tagline: "Mjuk helkroppsmassage för total avkoppling och välmående",
    description:
      "En klassisk avkopplande massage med varma oljor och lugna rörelser. Perfekt för stresshantering, förbättrad sömn och allmänt välmående. Helt anpassad efter dina önskemål.",
    duration: 60,
    price: 795,
    category: "massage",
     image: "/images/hero_image.jpg",
    benefits: ["Stressreducering", "Bättre sömn", "Välmående", "Avkoppling"],
    featured: true,
  },
  {
    title: "Wellness Behandling",
    slug: "wellness-treatments",
    tagline: "Skräddarsydda paket för helhetshälsa och balans",
    description:
      "Våra wellness-paket kombinerar flera behandlingsmetoder för en komplett upplevelse. Vi skapar en individuell plan baserad på dina mål och hälsotillstånd.",
    duration: 90,
    price: 1295,
    category: "wellness",
     image: "/images/hero_image.jpg",
    benefits: ["Helhetshälsa", "Energi", "Balans", "Personlig plan"],
    featured: true,
  },
  {
    title: "Torrkoppning",
    slug: "dry-cupping",
    tagline: "Icke-invasiv koppning för muskelterapi",
    description:
      "Torrkoppning skapar sugeffekt utan blodutsläpp. Perfekt för muskelfrisättning, fasciaterapi och som introduktion till koppningsbehandlingar.",
    duration: 45,
    price: 695,
    category: "hijama",
     image: "/images/hero_image.jpg",
    benefits: ["Muskelfrisättning", "Fasciabehandling", "Mjuk metod"],
    featured: false,
  },
  {
    title: "Prenatal Massage",
    slug: "prenatal-massage",
    tagline: "Skonsam massage speciellt anpassad för gravida",
    description:
      "Speciellt utformad för gravida kvinnor för att lindra ryggvärk, benvärk och stress. Utförs av certifierade terapeuter med kunskap om prenatal anatomi.",
    duration: 60,
    price: 895,
    category: "massage",
     image: "/images/hero_image.jpg",
    benefits: ["Graviditet", "Ryggvärk", "Avkoppling", "Säker"],
    featured: false,
  },
];

const categoryLabels: Record<string, string> = {
  hijama: "Hijama",
  massage: "Massage",
  wellness: "Wellness",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_image.jpg"
            alt="Behandlingar"
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/50 to-charcoal-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4">
            Välj Din Behandling
          </p>
          <h1 className="font-heading text-5xl lg:text-7xl font-light text-white mb-6 leading-tight">
            Våra{" "}
            <span className="italic font-normal text-gradient-gold">Behandlingar</span>
          </h1>
          <div className="h-px w-24 bg-linear-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6" />
          <p className="text-cream-200/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Professionella behandlingar utförda av certifierade terapeuter i en lyxig miljö.
            Varje session är anpassad för just dig.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden border border-cream-200 hover:border-gold-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-col sm:flex-row">
                    {/* Image */}
                    <div className="relative sm:w-56 h-52 sm:h-auto shrink-0 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 640px) 100vw, 224px"
                      />
                      <div className="absolute inset-0 bg-linear-to-r from-transparent to-charcoal-900/10" />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h2 className="font-heading text-xl font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors leading-snug">
                          {service.title}
                        </h2>
                        <Badge className="shrink-0 bg-cream-100 text-charcoal-600 text-[10px] border-0 font-medium">
                          {categoryLabels[service.category]}
                        </Badge>
                      </div>
                      <p className="text-xs text-gold-600 font-medium mb-3">{service.tagline}</p>
                      <p className="text-sm text-charcoal-600 leading-relaxed mb-4 line-clamp-2 flex-1">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {service.benefits.map((b) => (
                          <span key={b} className="text-[10px] px-2.5 py-0.5 rounded-full bg-cream-100 text-charcoal-600 font-medium">
                            {b}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-cream-100">
                        <div className="flex items-center gap-1 text-xs text-charcoal-500">
                          <Clock size={12} />
                          <span>{service.duration} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-heading text-xl font-semibold text-charcoal-900">{service.price}</span>
                          <span className="text-xs text-charcoal-500">SEK</span>
                          <ChevronRight size={15} className="text-gold-500 group-hover:translate-x-1 transition-transform ml-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button asChild className="bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full px-10 py-6">
              <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer">Boka Din Behandling</a>
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
