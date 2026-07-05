import type { Metadata } from "next";
import Image from "next/image";
import BlogCard from "@/components/common/blog-card";
import SectionHeader from "@/components/common/section-header";

export const metadata: Metadata = {
  title: "Blogg & Hälsoguider",
  description:
    "Läs våra artiklar om Hijama-terapi, massage, wellness och hälsa. Expertråd från certifierade terapeuter.",
  alternates: { canonical: "/blog" },
};

const posts = [
  {
    title: "Hijama-terapins historia och moderna tillämpningar",
    slug: "hijama-history-modern-applications",
    excerpt:
      "Från forntida civilisationer till modern integrativ medicin — utforska hur koppning har överlevt och blomstrat under årtusenden.",
    mainImage:
      "https://images.unsplash.com/photo-1567722066597-54cf5df1c93c?auto=format&fit=crop&w=800&q=80",
    category: "Hijama",
    publishedAt: "2024-10-15",
    estimatedReadingTime: 7,
    authorName: "Fatima Al-Rashid",
  },
  {
    title: "5 tecken på att du behöver en djupvävsmassage",
    slug: "signs-you-need-deep-tissue-massage",
    excerpt:
      "Kronisk spänning, dålig hållning, sömnproblem — lär dig känna igen när kroppen ber om en intensivare behandling.",
    mainImage:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80",
    category: "Massage",
    publishedAt: "2024-09-28",
    estimatedReadingTime: 5,
    authorName: "Sofia Bergström",
  },
  {
    title: "Hur stress påverkar kroppen och vad du kan göra",
    slug: "stress-body-impact-solutions",
    excerpt:
      "Stress är mer än ett känsloläge. Lär dig om de fysiska effekterna av kronisk stress och hur terapi kan hjälpa.",
    mainImage:
      "https://images.unsplash.com/photo-1510894347713-fc3dc6166086?auto=format&fit=crop&w=800&q=80",
    category: "Wellness",
    publishedAt: "2024-09-10",
    estimatedReadingTime: 8,
    authorName: "Omar Khalil",
  },
  {
    title: "Rätt kost och vanor för att maximera din behandling",
    slug: "diet-habits-maximize-treatment",
    excerpt:
      "Vad du äter och hur du lever påverkar direkt hur väl kroppen svarar på terapeutiska behandlingar.",
    mainImage:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
    category: "Health Tips",
    publishedAt: "2024-08-20",
    estimatedReadingTime: 6,
    authorName: "Omar Khalil",
  },
  {
    title: "Prenatal massage: säkerhet, fördelar och vad du bör veta",
    slug: "prenatal-massage-guide",
    excerpt:
      "En komplett guide till massage under graviditet — vad som är säkert, vad du ska undvika och hur det kan hjälpa.",
    mainImage:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    category: "Massage",
    publishedAt: "2024-07-30",
    estimatedReadingTime: 9,
    authorName: "Sofia Bergström",
  },
  {
    title: "Förstå ditt immunsystem och naturliga sätt att stärka det",
    slug: "immune-system-natural-boost",
    excerpt:
      "Hijama och rätt livsstilsvanor kan dramatiskt förbättra immunfunktionen. Här är vad forskningen säger.",
    mainImage:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80",
    category: "Research",
    publishedAt: "2024-07-05",
    estimatedReadingTime: 10,
    authorName: "Fatima Al-Rashid",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_image.jpg"
            alt="Blogg bakgrund"
            fill
            className="object-cover opacity-15"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/60 to-charcoal-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4">Kunskap & Inspiration</p>
          <h1 className="font-heading text-5xl lg:text-7xl font-light text-white mb-6 leading-tight">
            Vår{" "}
            <span className="italic font-normal text-gradient-gold">Blogg</span>
          </h1>
          <div className="h-px w-24 bg-linear-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6" />
          <p className="text-cream-200/80 text-lg max-w-xl mx-auto leading-relaxed">
            Expertartiklar om healing, wellness och hälsa från vårt team.
          </p>
        </div>
      </section>

      <section className="section-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
