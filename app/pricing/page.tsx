import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import PricingCard from "@/components/common/pricing-card";
import SectionHeader from "@/components/common/section-header";
import CTASection from "@/components/sections/cta-section";
import { BOKADIREKT_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Priser & Paket",
  description:
    "Transparenta priser för alla behandlingar. Hijama-terapi från 695 SEK, massage från 795 SEK. Paket och presentkort tillgängliga.",
  alternates: { canonical: "/pricing" },
};

const plans = [
  {
    name: "Avkoppling",
    tagline: "Perfekt för nybörjare",
    price: 795,
    period: "per session",
    features: [
      "60 min avkopplande massage",
      "Inledande hälsokonsultation",
      "Premium aromaterapi-oljor",
      "Eftervårdsrådgivning",
      "Flexibel avbokning 24h",
    ],
    isPopular: false,
    ctaLabel: "Boka Avkoppling",
    ctaHref: BOKADIREKT_URL,
  },
  {
    name: "Premium",
    tagline: "Vårt mest populära val",
    price: 1095,
    period: "per session",
    features: [
      "75 min djupvävsmassage eller Hijama",
      "Djupgående hälsoanamnes",
      "Individuell behandlingsplan",
      "Premium produkter ingår",
      "Uppföljningssamtal",
      "Prioritetsbokning",
      "10% rabatt på paket",
    ],
    isPopular: true,
    ctaLabel: "Boka Premium",
    ctaHref: BOKADIREKT_URL,
  },
  {
    name: "Wellness",
    tagline: "Total välmående-upplevelse",
    price: 1495,
    period: "per session",
    features: [
      "90 min kombinationsbehandling",
      "Hijama + Massage kombination",
      "Personlig wellness-plan",
      "Obegränsad rådgivning",
      "Exklusiva produkter ingår",
      "VIP-behandlingsrum",
      "Kostnadsfria konsultationer",
    ],
    isPopular: false,
    ctaLabel: "Boka Wellness",
    ctaHref: BOKADIREKT_URL,
  },
];

const packages = [
  { name: "3 Sessioner", originalPrice: 2985, discountedPrice: 2550, savings: 435, sessions: 3 },
  { name: "5 Sessioner", originalPrice: 4975, discountedPrice: 3975, savings: 1000, sessions: 5 },
  { name: "10 Sessioner", originalPrice: 9950, discountedPrice: 7450, savings: 2500, sessions: 10 },
];

const serviceList = [
  { name: "Torrkoppning (45 min)", price: "695" },
  { name: "Avkopplande Massage (60 min)", price: "795" },
  { name: "Hijama Terapi (60 min)", price: "895" },
  { name: "Prenatal Massage (60 min)", price: "895" },
  { name: "Djupvävsmassage (75 min)", price: "995" },
  { name: "Wellness Behandling (90 min)", price: "1 295" },
  { name: "Konsultation (30 min)", price: "Gratis" },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_image.jpg"
            alt="Priser"
            fill
            className="object-cover opacity-15"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/60 to-charcoal-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4">Transparenta Priser</p>
          <h1 className="font-heading text-5xl lg:text-7xl font-light text-white mb-6 leading-tight">
            Priser &{" "}
            <span className="italic font-normal text-gradient-gold">Paket</span>
          </h1>
          <div className="h-px w-24 bg-linear-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6" />
          <p className="text-cream-200/80 text-lg max-w-xl mx-auto leading-relaxed">
            Inga dolda avgifter. Tydliga priser för alla behandlingar.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="section-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            eyebrow="Prisplaner"
            title="Välj din"
            titleHighlight="behandlingsnivå"
            description="Alla behandlingar inkluderar konsultation, premium-produkter och uppföljning."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 items-start">
            {plans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Service list */}
      <section className="section-white py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <SectionHeader
            eyebrow="Alla Tjänster"
            title="Komplett"
            titleHighlight="prislista"
          />
          <div className="mt-12 divide-y divide-cream-200">
            {serviceList.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between py-4 group hover:bg-cream-50 px-4 rounded-lg transition-colors"
              >
                <span className="text-sm font-medium text-charcoal-800">{item.name}</span>
                <span className={`font-heading text-lg font-semibold ${item.price === "Gratis" ? "text-gold-600" : "text-charcoal-900"}`}>
                  {item.price === "Gratis" ? item.price : `${item.price} SEK`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            eyebrow="Spara Mer"
            title="Session-"
            titleHighlight="paket"
            description="Köp flera sessioner och spara upp till 25%. Paketen gäller 12 månader."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="bg-white rounded-2xl p-8 border border-cream-200 hover:border-gold-300 hover:shadow-lg transition-all text-center"
              >
                <div className="text-xs uppercase tracking-widest text-gold-500 font-medium mb-2">{pkg.sessions} Sessioner</div>
                <h3 className="font-heading text-2xl font-medium text-charcoal-900 mb-4">{pkg.name}</h3>
                <div className="mb-2">
                  <span className="font-heading text-4xl font-light text-charcoal-900">
                    {pkg.discountedPrice.toLocaleString("sv-SE")}
                  </span>
                  <span className="text-sm text-charcoal-500 ml-1">SEK</span>
                </div>
                <div className="text-sm text-charcoal-400 line-through mb-3">
                  {pkg.originalPrice.toLocaleString("sv-SE")} SEK
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-400/15 text-gold-600 text-xs font-semibold mb-6">
                  <Check size={11} strokeWidth={3} />
                  Spara {pkg.savings.toLocaleString("sv-SE")} SEK
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
