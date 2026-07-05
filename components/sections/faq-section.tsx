"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

type FAQItem = { _id?: string; question: string; answer: string };

const FALLBACK_FAQS: FAQItem[] = [
  {
    question: "Vad är Hijama-terapi och hur fungerar det?",
    answer:
      "Hijama (koppning) är en traditionell behandlingsmetod där koppar placeras på huden för att skapa sugtryck. Det finns torrkoppning och våt koppning. Behandlingen förbättrar blodcirkulation och stimulerar kroppens naturliga läkningsprocesser.",
  },
  {
    question: "Är Hijama-terapi smärtsamt?",
    answer:
      "De flesta klienter upplever en lätt sugkänsla. Torrkoppning är helt smärtfri. Vid våt koppning görs små, ytliga snitt med steril engångsutrustning — obehaget är minimalt.",
  },
  {
    question: "Finns det kontraindikationer för Hijama?",
    answer:
      "Hijama är inte lämplig vid graviditet, blödningsrubbningar, aktiv cancer eller vid användning av blodförtunnande medicin. Vi genomför alltid en hälsoanamnes inför varje behandling.",
  },
  {
    question: "Hur förbereder jag mig inför behandlingen?",
    answer:
      "Ät ett lätt mål 2 timmar innan, drick rikligt med vatten och undvik alkohol 24 timmar i förväg. Bär bekväma kläder och informera oss om eventuella mediciner eller hälsotillstånd.",
  },
];

interface FAQSectionProps {
  data?: FAQItem[];
}

export default function FAQSection({ data }: FAQSectionProps) {
  const faqs = data?.length ? data : FALLBACK_FAQS;

  return (
    <section className="section-cream py-24 lg:py-32" aria-label="Vanliga frågor">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Sticky header */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-32">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-gold-500 text-xs font-medium tracking-[0.25em] uppercase mb-3"
              >
                FAQ
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-heading text-4xl lg:text-5xl font-light text-charcoal-900 mb-4"
              >
                Vanliga{" "}
                <span className="italic font-normal text-gradient-gold">frågor</span>
              </motion.h2>
              <div className="divider-gold w-16 mb-6" />
              <p className="text-charcoal-600 leading-relaxed mb-8">
                Har du fler frågor? Vi svarar gärna. Kontakta oss via telefon,
                e-post eller boka en kostnadsfri konsultation.
              </p>
              <div className="flex flex-col gap-3">
                <Button
                  asChild
                  className="bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full"
                >
                  <Link href="/faq">Alla Frågor & Svar</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-charcoal-800 text-charcoal-800 hover:bg-charcoal-900 hover:text-cream-50 rounded-full"
                >
                  <Link href="/contact">Kontakta Oss</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq._id ?? i}
                  value={`item-${i}`}
                  className="bg-white border border-cream-200 rounded-xl px-6 data-[state=open]:border-gold-400 transition-all"
                >
                  <AccordionTrigger className="text-left text-sm font-medium text-charcoal-900 hover:text-gold-600 hover:no-underline py-5 gap-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-charcoal-600 leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
