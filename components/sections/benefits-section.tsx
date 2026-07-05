"use client";

import { motion, type Variants } from "framer-motion";
import { Heart, Shield, Sparkles, Award } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Holistisk Healing",
    description: "Kropp och sinne i harmoni — stimulerar kroppens naturliga läkningsprocesser.",
  },
  {
    icon: Shield,
    title: "Stärker Immunförsvaret",
    description: "Förbättrad blodcirkulation och reducerad inflammation från grunden.",
  },
  {
    icon: Sparkles,
    title: "Stressreducering",
    description: "Vetenskapligt bevisad effekt på stresshormoner och mental klarhet.",
  },
  {
    icon: Award,
    title: "Certifierad Expertis",
    description: "Internationellt certifierade terapeuter i traditionell och modern praxis.",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function BenefitsSection() {
  return (
    <section className="section-white py-20 lg:py-28" aria-label="Fördelar">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 text-xs font-medium tracking-[0.25em] uppercase mb-3"
          >
            Varför Välja Oss
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl lg:text-5xl font-light text-charcoal-900"
          >
            Kropp, Sinne &{" "}
            <span className="italic font-normal text-gradient-gold">Själ</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="divider-gold w-24 mx-auto mt-5"
          />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((b) => (
            <motion.div
              key={b.title}
              variants={item}
              className="group p-7 rounded-2xl border border-cream-200 hover:border-gold-400 bg-white hover:bg-cream-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-11 h-11 rounded-xl bg-cream-100 group-hover:bg-gold-400/10 flex items-center justify-center mb-4 transition-colors">
                <b.icon className="text-gold-500 group-hover:text-gold-600" size={20} />
              </div>
              <h3 className="font-heading text-lg font-medium text-charcoal-900 mb-2">
                {b.title}
              </h3>
              <p className="text-sm text-charcoal-600 leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
