"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock } from "lucide-react";
import { BOKADIREKT_URL } from "@/lib/utils";
import { urlForImage } from "@/sanity/lib/image";
import type { Service } from "@/types";

const FALLBACK_SERVICES = [
  {
    _id: "1",
    title: "Hijama Terapi",
    slug: { current: "hijama-therapy" },
    tagline: "Traditionell koppning för djup rening",
    duration: 60,
    price: 895,
    category: "hijama" as const,
    imageUrl: "/images/hero_image.jpg",
  },
  {
    _id: "2",
    title: "Djupvävsmassage",
    slug: { current: "deep-tissue-massage" },
    tagline: "Intensiv muskelterapi för kronisk spänning",
    duration: 75,
    price: 995,
    category: "massage" as const,
    imageUrl: "/images/hero_image.jpg",
  },
  {
    _id: "3",
    title: "Avkopplande Massage",
    slug: { current: "relaxation-massage" },
    tagline: "Mjuk helkroppsmassage för total avkoppling",
    duration: 60,
    price: 795,
    category: "massage" as const,
    imageUrl: "/images/hero_image.jpg",
  },
  {
    _id: "4",
    title: "Wellness Behandling",
    slug: { current: "wellness-treatments" },
    tagline: "Skräddarsydda paket för helhetshälsa",
    duration: 90,
    price: 1295,
    category: "wellness" as const,
    imageUrl: "/images/hero_image.jpg",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const categoryLabel: Record<string, string> = {
  hijama: "Hijama",
  massage: "Massage",
  wellness: "Wellness",
};

interface ServicesSectionProps {
  data?: Service[];
}

export default function ServicesSection({ data }: ServicesSectionProps) {
  const services = data
    ? data.map((s) => ({
        _id: s._id,
        title: s.title,
        slug: s.slug,
        tagline: s.tagline ?? s.shortDescription ?? "",
        duration: s.duration,
        price: s.price,
        category: s.category,
        imageUrl: s.mainImage?.asset
          ? urlForImage(s.mainImage, 800)
          : "/images/hero_image.jpg",
      }))
    : FALLBACK_SERVICES;

  return (
    <section className="section-cream py-20 lg:py-28" aria-label="Behandlingar">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold-500 text-xs font-medium tracking-[0.25em] uppercase mb-3"
            >
              Våra Behandlingar
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl lg:text-5xl font-light text-charcoal-900"
            >
              Premiumtjänster för{" "}
              <span className="italic font-normal text-gradient-gold">ditt välmående</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="divider-gold w-16 mt-5"
            />
          </div>
          <Button
            asChild
            variant="outline"
            className="self-start lg:self-auto border-charcoal-800 text-charcoal-800 hover:bg-charcoal-900 hover:text-cream-50 rounded-full"
          >
            <Link href="/services" className="flex items-center gap-2">
              Alla Behandlingar <ArrowRight size={15} />
            </Link>
          </Button>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service._id} variants={item}>
              <div className="card-luxury rounded-2xl overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-charcoal-900/60 to-transparent" />
                  <Badge className="absolute top-4 left-4 bg-gold-500/90 text-charcoal-900 text-[10px] font-semibold uppercase tracking-wider border-0">
                    {categoryLabel[service.category] ?? service.category}
                  </Badge>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading text-lg font-medium text-charcoal-900 mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs text-charcoal-600 leading-relaxed mb-3 flex-1">
                    {service.tagline}
                  </p>

                  <div className="flex items-center justify-between text-xs text-charcoal-500 mb-4 pt-3 border-t border-cream-200">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {service.duration} min
                    </span>
                    <span className="font-heading text-base font-semibold text-charcoal-900">
                      {service.price}{" "}
                      <span className="text-xs font-normal text-charcoal-500">SEK</span>
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 bg-gold-500 hover:bg-gold-400 text-charcoal-900 rounded-full text-xs font-semibold"
                    >
                      <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer">
                        Boka Nu
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="flex-1 border-charcoal-800 text-charcoal-800 hover:bg-charcoal-900 hover:text-cream-50 rounded-full text-xs"
                    >
                      <Link href={`/services/${service.slug.current}`}>Utforska</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
