import type { Metadata } from "next";
import Image from "next/image";
import ContactSection from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Kontakta Oss",
  description:
    "Ta kontakt med Hijama Massage SE. Telefon, e-post eller besök oss i Stockholm. Vi svarar inom 24 timmar.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_image.jpg"
            alt="Kontakta oss"
            fill
            className="object-cover opacity-15"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/60 to-charcoal-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4">Alltid Tillgängliga</p>
          <h1 className="font-heading text-5xl lg:text-7xl font-light text-white mb-6 leading-tight">
            Kontakta{" "}
            <span className="italic font-normal text-gradient-gold">Oss</span>
          </h1>
          <div className="h-px w-24 bg-linear-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6" />
          <p className="text-cream-200/80 text-lg max-w-xl mx-auto leading-relaxed">
            Vi svarar på alla frågor och hjälper dig hitta rätt behandling.
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
