"use client";

import { BOKADIREKT_URL } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const points = [
  "Certifierade terapeuter med internationell utbildning",
  "Steril engångsutrustning vid varje behandling",
  "Individuellt anpassade behandlingsplaner",
  "Uppföljning och rådgivning ingår alltid",
];

export default function WhyChooseUsSection() {
  return (
    <section className="section-white py-24 lg:py-32 overflow-hidden" aria-label="Varför välja oss">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-4/5 shadow-2xl">
              <Image
                src="/images/hero_image.jpg"
                alt="Certifierad terapeut utför behandling"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-charcoal-900/20 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 lg:-right-10 bg-white rounded-2xl shadow-xl p-6 border border-cream-200"
            >
              <div className="text-center">
                <div className="font-heading text-4xl font-bold text-charcoal-900">10+</div>
                <div className="text-xs text-charcoal-500 uppercase tracking-widest mt-1">Års Erfarenhet</div>
              </div>
            </motion.div>

            {/* Floating cert badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -top-5 -left-5 lg:-left-8 bg-charcoal-900 rounded-2xl shadow-xl p-5 text-center"
            >
              <div className="font-heading text-3xl font-bold text-gold-400">500+</div>
              <div className="text-[10px] text-cream-300 uppercase tracking-widest mt-1">Behandlingar</div>
            </motion.div>

            {/* Gold accent line */}
            <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-linear-to-b from-transparent via-gold-500 to-transparent rounded-full -translate-x-6 hidden lg:block" />
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <p className="text-gold-500 text-xs font-medium tracking-[0.25em] uppercase mb-3">
              Vår Standard
            </p>
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-charcoal-900 mb-4 leading-tight">
              Experter du kan{" "}
              <span className="italic font-normal text-gradient-gold">lita på</span>
            </h2>
            <div className="divider-gold w-16 mb-6" />
            <p className="text-charcoal-600 leading-relaxed mb-10">
              Vi kombinerar traditionell helande konst med klinisk precision.
              Varje besök börjar med en konsultation — för att förstå just dina behov.
            </p>

            {/* Checklist */}
            <ul className="space-y-3 mb-10">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-gold-400/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={11} className="text-gold-600" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-charcoal-700 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full px-7"
              >
                <Link href="/about">Läs Mer Om Oss</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-gold-500 text-gold-600 hover:bg-gold-50 rounded-full px-7"
              >
                <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer">Boka Nu</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
