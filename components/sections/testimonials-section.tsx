"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/types";

type TestimonialItem = {
  _id?: string;
  name: string;
  role?: string;
  location?: string;
  content: string;
  rating: number;
  imageUrl?: string;
  service?: string;
};

const FALLBACK: TestimonialItem[] = [
  {
    name: "Amira Lindqvist",
    role: "Sjuksköterska",
    location: "Stockholm",
    content:
      "Jag hade kronisk ryggvärk i flera år och hade provat allt möjligt. Efter tre behandlingar med Hijama kände jag en dramatisk förbättring. Terapeuterna är otroligt professionella och miljön är lyxig och lugn.",
    rating: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    service: "Hijama Terapi",
  },
  {
    name: "Mohammed Al-Hassan",
    role: "Företagsledare",
    location: "Göteborg",
    content:
      "Exceptionell service från start till slut. Konsultationen innan behandlingen visade verkligen att de bryr sig om att förstå mina behov. Djupvävsmassagen var precis vad jag behövde efter månader av stress.",
    rating: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    service: "Djupvävsmassage",
  },
  {
    name: "Karin Svensson",
    role: "Yoga-instruktör",
    location: "Malmö",
    content:
      "Som yoga-instruktör är jag kräsen med terapeuter. Hijama Massage SE överträffar förväntningarna på alla plan — kompetens, hygien, bemötande och resultat. Det är mitt nummer ett-val för välmående.",
    rating: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    service: "Wellness Behandling",
  },
  {
    name: "Erik Johansson",
    role: "Idrottsman",
    location: "Uppsala",
    content:
      "Jag bokar regelbundet djupvävsmassage för återhämtning efter träning. Det är en definitiv spelväxlare för min prestation. Terapeuterna förstår idrottarens kropp och anpassar behandlingen perfekt.",
    rating: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    service: "Djupvävsmassage",
  },
];

function normalize(data: Testimonial[]): TestimonialItem[] {
  return data.map((t) => ({
    _id: t._id,
    name: t.name,
    role: t.role,
    location: t.location,
    content: t.content,
    rating: t.rating,
    imageUrl: (t.image as { asset?: { url?: string } } | undefined)?.asset?.url ?? undefined,
    service: (t.service as { title?: string } | undefined)?.title,
  }));
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-gold-400 fill-gold-400" : "text-sand-200"}
        />
      ))}
    </div>
  );
}

interface TestimonialsSectionProps {
  data?: Testimonial[];
}

export default function TestimonialsSection({ data }: TestimonialsSectionProps) {
  const [current, setCurrent] = useState(0);

  const testimonials: TestimonialItem[] = data?.length ? normalize(data) : FALLBACK;

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section className="section-dark py-24 lg:py-32 relative" aria-label="Kundrecensioner">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "radial-gradient(circle at 25px 25px, #C9A96E 2px, transparent 0)",
        backgroundSize: "50px 50px",
      }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-3"
          >
            Kundrecensioner
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl lg:text-5xl font-light text-white"
          >
            Vad våra klienter{" "}
            <span className="italic font-normal text-gradient-gold">säger</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="divider-gold w-24 mx-auto mt-5"
          />
        </div>

        {/* Desktop — 3 cards */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-10">
          {visible.map((t, idx) => (
            <motion.div
              key={`${t._id ?? t.name}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-charcoal-800 rounded-2xl p-8 border transition-all ${
                idx === 0
                  ? "border-gold-500/40 shadow-lg shadow-gold-500/5"
                  : "border-charcoal-700"
              }`}
            >
              <Quote size={28} className="text-gold-500/30 mb-4" />
              <p className="text-cream-200/80 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold-500/30 bg-charcoal-700">
                  {t.imageUrl && (
                    <Image
                      src={t.imageUrl}
                      alt={t.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium text-sm">{t.name}</div>
                  <div className="text-cream-300 text-xs">
                    {t.role}{t.location ? ` · ${t.location}` : ""}
                  </div>
                </div>
                <StarRating rating={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile — single card */}
        <div className="lg:hidden mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="bg-charcoal-800 rounded-2xl p-8 border border-gold-500/40"
            >
              <Quote size={28} className="text-gold-500/30 mb-4" />
              <p className="text-cream-200/80 text-sm leading-relaxed mb-6 italic">
                &ldquo;{testimonials[current].content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold-500/30 bg-charcoal-700">
                  {testimonials[current].imageUrl && (
                    <Image
                      src={testimonials[current].imageUrl!}
                      alt={testimonials[current].name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium text-sm">{testimonials[current].name}</div>
                  <div className="text-cream-300 text-xs">
                    {testimonials[current].role}
                    {testimonials[current].location ? ` · ${testimonials[current].location}` : ""}
                  </div>
                </div>
                <StarRating rating={testimonials[current].rating} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full border border-charcoal-700 hover:border-gold-500 flex items-center justify-center text-cream-300 hover:text-gold-400 transition-all"
            aria-label="Föregående"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all ${
                  i === current ? "w-6 h-2 bg-gold-400" : "w-2 h-2 bg-charcoal-700 hover:bg-charcoal-600"
                }`}
                aria-label={`Gå till recension ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-11 h-11 rounded-full border border-charcoal-700 hover:border-gold-500 flex items-center justify-center text-cream-300 hover:text-gold-400 transition-all"
            aria-label="Nästa"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
