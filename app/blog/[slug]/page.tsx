import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import CTASection from "@/components/sections/cta-section";

type Props = { params: Promise<{ slug: string }> };

const posts: Record<string, { title: string; excerpt: string; content: string[]; mainImage: string; category: string; publishedAt: string; readingTime: number; authorName: string; authorRole: string }> = {
  "prenatal-massage-guide": {
    title: "Prenatal massage — en komplett guide för blivande mammor",
    excerpt: "Allt du behöver veta om prenatal massage: fördelar, säkerhet, rätt tidpunkt och vad du kan förvänta dig av en behandling.",
    content: [
      "Graviditet innebär stora förändringar i kroppen — ökad vikt, förändrad hållning och hormonella svängningar kan ge upphov till både fysiskt och mentalt obehag. Prenatal massage är en skonsam och välbeforskad metod för att lindra dessa besvär och stötta den blivande mammans välmående.",
      "Forskning publicerad i tidskriften Journal of Psychosomatic Obstetrics & Gynaecology visar att regelbunden prenatal massage minskar kortisolnivåer med upp till 31 % och ökar serotonin- och dopaminnivåer signifikant. Detta bidrar till bättre sömn, minskad oro och generellt förbättrat mående för både mamma och barn.",
      "Vanliga besvär som prenatal massage kan lindra inkluderar rygg- och höftsmärta, svullna ben och fötter, huvudvärk, muskelkramper samt ischias. Behandlingen utförs i ett sidoläge med stöd av kuddar för att säkerställa komfort och trygghet under hela sessionen.",
      "Timing är viktigt. De flesta massageterapeuter rekommenderar att vänta till det andra trimestern (vecka 13+) innan man påbörjar prenatal massage, eftersom risken för missfall är som störst under det första trimestern. Under det tredje trimestern kan massage lindra den ökade belastningen på kroppen och förbereda musklerna inför förlossning.",
      "På vår klinik är alla våra terapeuter utbildade i prenatal massage med fokus på trygghet och välbefinnande. Vi använder naturliga, ekologiska oljor anpassade för känslig hud och anpassar trycket efter varje klients behov och komfortnivå. Kontakta oss gärna för en fri konsultation innan du bokar din första session.",
    ],
    mainImage: "https://images.unsplash.com/photo-1591343395902-1adcb454c4e2?auto=format&fit=crop&w=1200&q=80",
    category: "Massage",
    publishedAt: "2024-11-20",
    readingTime: 6,
    authorName: "Sofia Lindqvist",
    authorRole: "Certifierad massageterapeut & prenatalspecialist",
  },
  "signs-you-need-deep-tissue-massage": {
    title: "5 tecken på att du behöver en djupvävsmassage",
    excerpt: "Kronisk spänning, dålig hållning, sömnproblem — lär dig känna igen när kroppen ber om en intensivare behandling.",
    content: [
      "Djupvävsmassage skiljer sig från vanlig avkopplingsmassage genom att arbeta mot de djupare muskellagren och bindväven. Det är en mer intensiv behandling som riktar sig mot kronisk muskelspänning, adherenser och \"knutar\" som bildats över tid.",
      "Det första tecknet är kronisk rygg- eller nacksmärta som inte försvinner med vila eller stretching. Om du regelbundet vaknar upp med stelhet eller känner en konstant tyngd i skuldrorna är det ett tydligt tecken på djupare muskelspänning som behöver adresseras.",
      "Det andra tecknet är begränsad rörlighet. Om du märker att du har svårt att vrida nacken, lyfta armarna ordentligt eller böja dig utan obehag, kan adherenser i muskelvävnaden hindra normal rörelseomfång. Djupvävsmassage bryter upp dessa adherenser mekaniskt.",
      "Det tredje tecknet är sömnproblem relaterade till fysiskt obehag. Kronisk muskelspänning aktiverar nervsystemet på ett sätt som gör det svårt att slappna av och somna. Många klienter rapporterar dramatiskt förbättrad sömnkvalitet efter en serie djupvävsbehandlingar.",
      "Det fjärde tecknet är återkommande huvudvärk. Spänningshuvudvärk är ofta direkt kopplad till muskelspänning i nacke och axlar. Djupvävsmassage som fokuserar på dessa områden kan bryta mönstret och minska frekvensen av huvudvärksattacker.",
      "Det femte tecknet är att du är aktiv idrottare eller har ett fysiskt krävande arbete. Intensiv träning och upprepade rörelser skapar mikroskopiska skador i muskelvävnaden. Regelbunden djupvävsmassage hjälper till att bryta ned ärrvävnad, förbättra cirkulation och påskynda återhämtning.",
    ],
    mainImage: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=80",
    category: "Massage",
    publishedAt: "2024-09-28",
    readingTime: 5,
    authorName: "Sofia Bergström",
    authorRole: "Certifierad massageterapeut",
  },
  "stress-body-impact-solutions": {
    title: "Hur stress påverkar kroppen och vad du kan göra",
    excerpt: "Stress är mer än ett känsloläge. Lär dig om de fysiska effekterna av kronisk stress och hur terapi kan hjälpa.",
    content: [
      "Kroppen är inte konstruerad för kronisk stress. Det sympatiska nervsystemets \"kamp-eller-flykt\"-respons är en evolutionär mekanism avsedd för korta, akuta hotbilder — inte för den typen av långvarig, låggradig stress som präglar det moderna livet.",
      "Kortisol, det primära stresshormonet, har långtgående effekter på kroppen när det är förhöjt under lång tid. Det bryter ned muskelvävnad, ökar inflammation, stör sömncykler och hämmar immunsystemets funktion. Kronisk stress är kopplad till hjärt-kärlsjukdom, diabetes typ 2 och autoimmuna tillstånd.",
      "Muskulärt yttrar sig stress ofta som spänning i nacke, axlar och käke — de muskler som automatiskt aktiveras vid stressrespons. Över tid leder detta till kronisk smärta, huvudvärk och begränsad rörlighet. Många stressrelaterade besvär behandlas symtomatiskt utan att den underliggande stressen adresseras.",
      "Massage och Hijama-terapi har vetenskapligt dokumenterade effekter på stressnivåer. Studier visar att massage minskar kortisolnivåerna med 30–50 % och ökar oxytocin och serotonin — hormoner associerade med välbefinnande och trygghet. Effekten kvarstår i dagar till veckor efter behandlingen.",
      "Utöver terapeutiska behandlingar är det viktigt att adressera stressens grundorsaker. Sömn, rörelse, naturvistelse och sociala relationer är alla evidensbaserade verktyg för stresshantering. Vi hjälper våra klienter att skapa en holistisk plan som kombinerar regelbundna behandlingar med livsstilsförändringar.",
    ],
    mainImage: "https://images.unsplash.com/photo-1510894347713-fc3dc6166086?auto=format&fit=crop&w=1200&q=80",
    category: "Wellness",
    publishedAt: "2024-09-10",
    readingTime: 8,
    authorName: "Omar Khalil",
    authorRole: "Holistisk hälsorådgivare",
  },
  "diet-habits-maximize-treatment": {
    title: "Rätt kost och vanor för att maximera din behandling",
    excerpt: "Vad du äter och hur du lever påverkar direkt hur väl kroppen svarar på terapeutiska behandlingar.",
    content: [
      "En massagebehandling eller Hijama-session är inte ett isolerat event — det är en intervention i ett komplext biologiskt system. Hur du lever dagligen avgör i hög grad hur väl kroppen kan ta emot och integrera behandlingens effekter.",
      "Hydreringen är kanske den enskilt viktigaste faktorn. Välhydrerade muskler är mer elastiska och svarar bättre på manipulering. Dehydrerade vävnader är styvare, mer smärtkänsliga och läker långsammare. Drick 1,5–2 liter vatten dagligen och öka intaget dagarna runt din behandling.",
      "Anti-inflammatorisk kost stödjer kroppens läkningsprocesser. Omega-3-fettsyror från fet fisk, linfrön och valnötter minskar systemisk inflammation. Gurkmeja, ingefära och bär är rika på antioxidanter som hjälper kroppen att hantera oxidativ stress. Undvik processad mat, raffinerat socker och alkohol — särskilt dagarna kring din behandling.",
      "Sömn är kroppens primära läkningstid. Under djupsömn utsöndras tillväxthormon som reparerar muskelvävnad och stöder immunfunktionen. Sträva efter 7–9 timmars sömn per natt, och skapa en konsekvent sömnrutin för att optimera sömnkvaliteten.",
      "Rörelse mellan behandlingar är avgörande. Lätt stretching, promenader och yoga håller vävnaderna rörliga och förhindrar att spänning återuppbyggs. Vi ger alltid individuella rekommendationer om rörelseterapi som komplement till dina behandlingar hos oss.",
    ],
    mainImage: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
    category: "Health Tips",
    publishedAt: "2024-08-20",
    readingTime: 6,
    authorName: "Omar Khalil",
    authorRole: "Holistisk hälsorådgivare",
  },
  "immune-system-natural-boost": {
    title: "Förstå ditt immunsystem och naturliga sätt att stärka det",
    excerpt: "Hijama och rätt livsstilsvanor kan dramatiskt förbättra immunfunktionen. Här är vad forskningen säger.",
    content: [
      "Immunsystemet är kroppens mest komplexa försvarsmekanism — ett nätverk av celler, vävnader och organ som samverkar för att identifiera och neutralisera hot. Att förstå hur det fungerar är nyckeln till att kunna stärka det på ett meningsfullt sätt.",
      "Kronisk inflammation är immunsystemets stora fiende. Låggradiga inflammatoriska processer, ofta orsakade av stress, dålig kost och sömnbrist, hindrar immunsystemets förmåga att reagera optimalt på verkliga hot. Paradoxalt nog kan ett system i konstant låggradig aktivering bli sämre på att hantera faktiska infektioner.",
      "Hijama-terapi har traditionellt använts för att \"rensa\" kroppen, och modern forskning börjar belysa de mekanismer som kan förklara dessa effekter. Studier indikerar att koppning stimulerar bildningen av nya röda blodkroppar, förbättrar mikrocirkulationen och aktiverar immunologiska processer i det behandlade området.",
      "Zink, vitamin D, vitamin C och selen är de mikronutrienter med starkast evidens för immunstöd. Fettsyrebalansen spelar också en stor roll — västerländsk kost har generellt för högt omega-6 i förhållande till omega-3, vilket driver inflammation. Dessa obalanser kan korrigeras genom kostförändringar och kompetent supplementering.",
      "Tarmhälsa och immunfunktion är intimt kopplade — uppskattningsvis 70 % av immunsystemet finns i eller runt tarmen. Probiotikarika livsmedel som yoghurt, kefir och fermenterade grönsaker, kombinerat med en fiberrik kost, stödjer ett mångsidigt och robust tarmmikrobiom som i sin tur stärker immunsvaret.",
    ],
    mainImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80",
    category: "Research",
    publishedAt: "2024-07-05",
    readingTime: 10,
    authorName: "Fatima Al-Rashid",
    authorRole: "Grundare & Hijama-specialist",
  },
  "hijama-history-modern-applications": {
    title: "Hijama-terapins historia och moderna tillämpningar",
    excerpt: "Från forntida civilisationer till modern integrativ medicin — utforska hur koppning har överlevt och blomstrat under årtusenden.",
    content: [
      "Hijama, eller koppning, är en av världens äldsta kända medicinska metoder. Arkeologiska fynd visar att koppning praktiserades i Kina för över 3 000 år sedan, och de äldsta kinesiska medicinska texterna innehåller detaljerade beskrivningar av tekniken.",
      "I den islamiska medicinska traditionen fick Hijama en central plats. Profeten Muhammed (PBUH) rekommenderade koppning som en av de bästa formerna av healing, och praktiken spreds snabbt genom det islamiska imperiet och vidare till Europa under medeltiden.",
      "Under det 19:e och 20:e århundradet, med framväxten av modern västerländsk medicin, försvann koppning till stor del från den officiella medicinens arena. Men praktiken levde kvar i folklig medicin i Mellanöstern, Kina och Sydostasien.",
      "Idag ser vi en renässans för Hijama. Moderna forskningsstudier publicerade i respekterade medicinska tidskrifter har demonstrerat tydliga fördelar för bland annat ryggsmärta, nackspänningar och migrän. WHO erkänner nu koppning som en värdefull traditionell medicinsk praxis.",
      "På vår klinik kombinerar vi den traditionella Hijama-tekniken med moderna hygienstanderder och klinisk kunskap. Varje behandling utförs med steril engångsutrustning och av terapeuter utbildade i både traditionell teknik och modern anatomi.",
    ],
    mainImage: "https://images.unsplash.com/photo-1567722066597-54cf5df1c93c?auto=format&fit=crop&w=1200&q=80",
    category: "Hijama",
    publishedAt: "2024-10-15",
    readingTime: 7,
    authorName: "Fatima Al-Rashid",
    authorRole: "Grundare & Hijama-specialist",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Artikel hittades inte" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-105 flex items-end overflow-hidden">
        <Image
          src={post.mainImage}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal-900/95 via-charcoal-900/50 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 pb-16 w-full">
          <Link href="/blog" className="inline-flex items-center gap-2 text-cream-200/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={15} /> Tillbaka till blogg
          </Link>
          <div className="inline-block bg-gold-500/80 text-charcoal-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            {post.category}
          </div>
          <h1 className="font-heading text-3xl lg:text-5xl font-light text-white leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-cream-300/70 text-xs">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} />
              {new Date(post.publishedAt).toLocaleDateString("sv-SE", { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} />
              {post.readingTime} min läsning
            </span>
            <span>Av {post.authorName}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="prose max-w-none">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-charcoal-700 leading-relaxed mb-6 text-base lg:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-cream-200 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-cream-100 flex items-center justify-center text-2xl font-heading font-semibold text-charcoal-800">
              {post.authorName.charAt(0)}
            </div>
            <div>
              <div className="font-medium text-charcoal-900">{post.authorName}</div>
              <div className="text-sm text-gold-600">{post.authorRole}</div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
