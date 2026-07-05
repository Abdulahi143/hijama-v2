import type { Metadata } from "next";
import HeroSection from "@/components/sections/hero-section";
import BenefitsSection from "@/components/sections/benefits-section";
import ServicesSection from "@/components/sections/services-section";
import WhyChooseUsSection from "@/components/sections/why-choose-us-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import FAQSection from "@/components/sections/faq-section";
import CTASection from "@/components/sections/cta-section";
import ContactSection from "@/components/sections/contact-section";
import { sanityFetch } from "@/sanity/lib/client";
import {
  heroQuery,
  featuredServicesQuery,
  homeFaqsQuery,
  featuredTestimonialsQuery,
} from "@/sanity/lib/queries";
import type { HeroData, Service, Testimonial } from "@/types";

export const metadata: Metadata = {
  title: "Hijama & Massage Terapi | Premium Välmående i Sverige",
  description:
    "Sveriges ledande klinik för Hijama-terapi, djupvävsmassage och premiumvälmående. Professionella behandlingar i en lyxig och lugn miljö. Boka online.",
  alternates: { canonical: "/" },
};

type HomeFAQ = { _id: string; question: string; answer: string; category: string; order: number };

export default async function HomePage() {
  const [heroData, services, faqs, testimonials] = await Promise.all([
    sanityFetch<HeroData | null>({ query: heroQuery, tags: ["siteSettings"] }),
    sanityFetch<Service[]>({ query: featuredServicesQuery, tags: ["services"] }),
    sanityFetch<HomeFAQ[]>({ query: homeFaqsQuery, tags: ["faq"] }),
    sanityFetch<Testimonial[]>({ query: featuredTestimonialsQuery, tags: ["testimonial"] }),
  ]);

  return (
    <>
      <HeroSection data={heroData} />
      <BenefitsSection />
      <ServicesSection data={services?.length ? services : undefined} />
      <WhyChooseUsSection />
      <TestimonialsSection data={testimonials?.length ? testimonials : undefined} />
      <FAQSection data={faqs?.length ? faqs : undefined} />
      <CTASection />
      <ContactSection />
    </>
  );
}
