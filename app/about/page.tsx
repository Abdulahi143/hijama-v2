import { Award, Check, Heart, Leaf, Users } from "lucide-react";

import { BOKADIREKT_URL } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import CTASection from "@/components/sections/cta-section";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SectionHeader from "@/components/common/section-header";

export const metadata: Metadata = {
  title: "Om Oss",
  description:
    "Lär känna teamet bakom Hijama Massage SE — certifierade terapeuter med passion för välmående och healing.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Heart,
    title: "Omsorg",
    description: "Vi behandlar varje klient som en unik individ med specifika behov och mål.",
  },
  {
    icon: Award,
    title: "Expertis",
    description: "Internationellt certifierade terapeuter med kontinuerlig utbildning.",
  },
  {
    icon: Users,
    title: "Gemenskap",
    description: "Vi bygger långsiktiga relationer med klienter baserade på förtroende.",
  },
  {
    icon: Leaf,
    title: "Naturlighet",
    description: "Traditionella metoder kombinerade med modern terapeutisk vetenskap.",
  },
];

const certifications = [
  "International Cupping Therapy Association (ICTA)",
  "Swedish Massage Therapists Association",
  "European Integrative Medicine Certificate",
  "Hijama Therapy Professional Certification",
  "First Aid & CPR Certified",
];

const team = [
  {
    name: "Mohamed Khalif",
    role: "Grundare & Hijama-specialist",
    bio: "Med över 6 års erfarenhet av Hijama-terapi och traditionell healing är Fatima en av Sveriges mest meriterade specialister. Hon utbildade sig i Marocko, Egypten och Sverige.",
    image: "/images/m_khalif.jpg",
    specialties: ["Hijama", "Koppning", "Traditionell Healing"],
  },
  /* {
    name: "Sofia Bergström",
    role: "Massageterapeut",
    bio: "Sofia specialiserar sig på djupvävsmassage och sportsrehabilitering. Med bakgrund som idrottssjukgymnast förstår hon kroppens biomekanism på djupet.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    specialties: ["Djupvävsmassage", "Sportmassage", "Rehabilitering"],
  },
  {
    name: "Omar Khalil",
    role: "Wellness-konsult & Terapeut",
    bio: "Omar kombinerar sin utbildning i integrativ medicin med praktisk terapeutisk erfarenhet. Hans holistiska syn skapar behandlingar som adresserar hela människan.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
    specialties: ["Wellness", "Stressbehandling", "Integrativ Medicin"],
  }, */
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden bg-charcoal-900">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_image.jpg"
            alt="Vår klinik"
            fill
            className="object-cover object-center opacity-20"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/60 to-charcoal-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4">
            Vår Historia
          </p>
          <h1 className="font-heading text-5xl lg:text-7xl font-light text-white mb-6 leading-tight">
            Om{" "}
            <span className="italic font-normal text-gradient-gold">Oss</span>
          </h1>
          <div className="h-px w-24 bg-linear-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6" />
          <p className="text-cream-200/80 text-lg max-w-2xl mx-auto leading-relaxed">
            En klinik grundad på passion för healing, traditionell kunskap och
            genuint omhändertagande av varje klient.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                eyebrow="Vår Berättelse"
                title="Grundad med"
                titleHighlight="syfte och passion"
                align="left"
              />
              <div className="mt-8 space-y-4 text-charcoal-600 leading-relaxed">
                <p>
                  Hijama Massage SE grundades 2013 av Fatima Al-Rashid med en enkel men
                  kraftfull vision: att göra traditionell Hijama-terapi tillgänglig för
                  alla i Sverige, utan att kompromissa med kvalitet eller säkerhet.
                </p>
                <p>
                  Under tio år har vi vuxit från en enda behandlingsrum till en komplett
                  wellness-klinik med ett team av specialiserade terapeuter. Men vår kärna
                  förblir densamma — en djup respekt för traditionell healing och ett
                  orubbligt engagemang för varje klients välmående.
                </p>
                <p>
                  Vi tror att äkta hälsa är holistisk. Därför kombinerar vi traditionella
                  metoder som Hijama med moderna terapeutiska tekniker för behandlingar som
                  adresserar kropp, sinne och själ.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <Button
                  asChild
                  className="bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full px-7"
                >
                  <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer">Boka Konsultation</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-gold-500 text-gold-600 hover:bg-gold-50 rounded-full px-7"
                >
                  <Link href="/services">Våra Behandlingar</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
                <Image
                  src="/images/hero_image.jpg"
                  alt="Vår klinik interiör"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold-500 rounded-2xl p-6 shadow-xl text-charcoal-900">
                <div className="font-heading text-4xl font-bold">2013</div>
                <div className="text-xs font-medium uppercase tracking-widest mt-1">Grundades</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            eyebrow="Våra Värderingar"
            title="Det som driver"
            titleHighlight="allt vi gör"
            description="Varje beslut vi fattar och varje behandling vi erbjuder grundas i dessa kärnvärden."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 border border-cream-200 text-center hover:border-gold-300 hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-2xl bg-cream-100 flex items-center justify-center mx-auto mb-4">
                  <v.icon size={24} className="text-gold-500" />
                </div>
                <h3 className="font-heading text-xl font-medium text-charcoal-900 mb-2">{v.title}</h3>
                <p className="text-sm text-charcoal-600 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            eyebrow="Vårt Team"
            title="Träffa"
            titleHighlight="experterna"
            description="Varje terapeut är noggrant utvald och internationellt certifierad."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] mb-6 shadow-lg">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-charcoal-900/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex flex-wrap gap-1.5">
                      {member.specialties.map((s) => (
                        <span key={s} className="text-[10px] px-2.5 py-1 rounded-full bg-gold-500/80 text-charcoal-900 font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-charcoal-900">{member.name}</h3>
                <p className="text-gold-600 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-sm text-charcoal-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-cream py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <SectionHeader
              eyebrow="Certifieringar"
              title="Erkänd"
              titleHighlight="expertis"
              align="left"
              description="Våra certifieringar garanterar att du alltid får behandling av den högsta kvalitet och säkerhet."
            />
            <ul className="space-y-3">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-cream-200">
                  <div className="w-5 h-5 rounded-full bg-gold-400/15 flex items-center justify-center shrink-0">
                    <Check size={11} className="text-gold-600" strokeWidth={3} />
                  </div>
                  <span className="text-sm font-medium text-charcoal-800">{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
