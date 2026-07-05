"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Phone } from "lucide-react";
import { BOKADIREKT_URL } from "@/lib/utils";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32" aria-label="Boka tid">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero_image.jpg"
          alt="Premium spa behandling"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal-900/80" />
        <div className="absolute inset-0 bg-linear-to-r from-charcoal-900/60 via-charcoal-900/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4"
          >
            Ta Nästa Steg
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl lg:text-6xl font-light text-white leading-tight mb-6"
          >
            Investera i din{" "}
            <span className="italic font-normal text-gradient-gold">hälsa</span>{" "}
            idag
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="divider-gold w-20 mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-cream-200/80 text-lg leading-relaxed mb-10"
          >
            Boka din tid enkelt online eller ring oss för att diskutera vilken
            behandling som passar bäst för dina behov. Fri konsultation ingår
            vid ditt första besök.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-gold-500 hover:bg-gold-400 text-charcoal-900 rounded-full px-8 font-semibold shadow-xl shadow-gold-900/20 transition-all hover:scale-105"
            >
              <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Calendar size={18} />
                Boka Online Nu
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 rounded-full px-8 backdrop-blur-sm"
            >
              <a href="tel:+46123456789" className="flex items-center gap-2">
                <Phone size={18} />
                Ring Oss
              </a>
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-xs text-cream-300"
          >
            {["Fri konsultation", "Flexibla tider", "Certifierade terapeuter", "Pengar-tillbaka-garanti"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-gold-400" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
