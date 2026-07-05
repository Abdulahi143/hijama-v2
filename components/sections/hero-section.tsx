"use client";

import { ArrowDown, Star } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

import { BOKADIREKT_URL } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { HeroData } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { urlForImage } from "@/sanity/lib/image";
import { useRef } from "react";

interface HeroSectionProps {
  data?: HeroData | null;
}

const FALLBACK_IMAGE = "/images/hero_image.jpg"; 

const DEFAULT_STATS = [
  { value: "10+", label: "Års Erfarenhet" },
  { value: "500+", label: "Behandlade Klienter" },
  { value: "100%", label: "Certifierade Terapeuter" },
  { value: "4.9★", label: "Genomsnittligt Betyg" },
];

export default function HeroSection({ data }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const badgeText = data?.badgeText ?? "500+ Nöjda Klienter i Sverige";
  const heading = data?.heading ?? "Helande &";
  const headingHighlight = data?.headingHighlight ?? "Välmående";
  const headingBold = data?.headingBold ?? "på Premiumnivå";
  const subtext =
    data?.subtext ??
    "Traditionell Hijama-terapi och professionell massage — certifierat, skräddarsytt, i lugn miljö.";
  const ctaPrimary = data?.ctaPrimaryLabel ?? "Boka Din Tid";
  const ctaSecondary = data?.ctaSecondaryLabel ?? "Utforska Behandlingar";
  const stats = data?.stats?.length ? data.stats : DEFAULT_STATS;

  const bgImageUrl =
    data?.backgroundImage?.asset
      ? urlForImage(data.backgroundImage, 1920)
      : FALLBACK_IMAGE;
  const bgAlt = data?.backgroundImage?.alt ?? "Premium massage therapy treatment";

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: yBg }}>
        <Image
          src={bgImageUrl}
          alt={bgAlt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/70 via-charcoal-900/50 to-charcoal-900/80" />
        <div className="absolute inset-0 bg-linear-to-r from-charcoal-900/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40 lg:pt-48 text-center lg:text-left"
      >
        <div className="max-w-3xl">
          {/* Trust badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gold-500/40 bg-gold-500/10 backdrop-blur-sm"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} className="text-gold-400 fill-gold-400" />
              ))}
            </div>
            <span className="text-xs text-cream-100 font-medium tracking-wide">
              {badgeText}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white leading-[1.05] mb-6"
          >
            {heading}
            <br />
            <span className="italic font-normal text-gradient-gold">{headingHighlight}</span>
            <br />
            <span className="font-semibold">{headingBold}</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cream-200/80 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl"
          >
            {subtext}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-center lg:items-start gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-gold-500 hover:bg-gold-400 text-charcoal-900 rounded-full px-8 py-6 text-base font-semibold tracking-wide shadow-xl shadow-gold-900/20 transition-all hover:scale-105"
            >
              <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer">{ctaPrimary}</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 rounded-full px-8 py-6 text-base backdrop-blur-sm"
            >
              <Link href="/services">{ctaSecondary}</Link>
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-8 mt-16 pt-10 border-t border-white/10"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <div className="font-heading text-3xl font-semibold text-gold-400">{stat.value}</div>
                <div className="text-xs text-cream-300 uppercase tracking-widest mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase">Scrolla</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
