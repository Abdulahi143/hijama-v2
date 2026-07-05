import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { LocalBusinessSchema } from "@/components/common/structured-data";
import { sanityFetch } from "@/sanity/lib/client";
import { siteSettingsQuery } from "@/sanity/lib/queries";
import PromotionBar from "@/components/common/promotion-bar";
import DiscountModal from "@/components/common/discount-modal";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hijamamassage.se"),
  title: {
    default: "Hijama & Massage Terapi | Premium Välmående i Sverige",
    template: "%s | Hijama Massage SE",
  },
  description:
    "Sveriges ledande klinik för Hijama-terapi, djupvävsmassage och premiumvälmående. Professionell behandling i en lugn och lyxig miljö. Boka din tid idag.",
  keywords: [
    "hijama",
    "massage",
    "terapi",
    "välmående",
    "djupvävsmassage",
    "avkoppling",
    "Sverige",
    "koppning",
    "healing",
  ],
  authors: [{ name: "Hijama Massage SE" }],
  creator: "Hijama Massage SE",
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://www.hijamamassage.se",
    siteName: "Hijama Massage SE",
    title: "Hijama & Massage Terapi | Premium Välmående i Sverige",
    description:
      "Sveriges ledande klinik för Hijama-terapi, djupvävsmassage och premiumvälmående.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hijama Massage SE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hijama & Massage Terapi | Premium Välmående",
    description: "Sveriges ledande klinik för Hijama-terapi och premiumvälmående.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

type Promotion = {
  active?: boolean;
  discountPercent?: number;
  title?: string;
  description?: string;
  code?: string;
  ctaLabel?: string;
  expiresAt?: string;
} | null;

type SanitySettings = {
  siteName?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  openingHours?: Array<{ day: string; hours: string }>;
  socialLinks?: { instagram?: string; facebook?: string; youtube?: string };
  logo?: { asset?: { url?: string }; alt?: string };
  promotion?: Promotion;
} | null;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const isDraftMode = (await draftMode()).isEnabled;

  let settings: SanitySettings = null;
  try {
    settings = await sanityFetch<SanitySettings>({
      query: siteSettingsQuery,
      tags: ["siteSettings"],
      isDraftMode,
    });
  } catch {
    // Fall back to hardcoded values if Sanity is unavailable
  }

  const promo = settings?.promotion;
  const isPromoActive =
    promo?.active &&
    promo?.discountPercent &&
    promo?.title &&
    (!promo.expiresAt || new Date(promo.expiresAt) > new Date());

  return (
    <html
      lang="sv"
      className={`${dmSans.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-cream-50 antialiased">
        <LocalBusinessSchema />
        {isDraftMode && <VisualEditing />}

        {isPromoActive && (
          <PromotionBar
            discountPercent={promo!.discountPercent!}
            title={promo!.title!}
            description={promo?.description ?? null}
            code={promo?.code ?? null}
            ctaLabel={promo?.ctaLabel ?? null}
            expiresAt={promo?.expiresAt ?? null}
          />
        )}

        <Navbar
          siteName={settings?.siteName ?? null}
          phone={settings?.phone ?? null}
        />
        <main className="flex-1">{children}</main>
        <Footer
          siteName={settings?.siteName ?? null}
          phone={settings?.phone ?? null}
          email={settings?.email ?? null}
          address={settings?.address ?? null}
          city={settings?.city ?? null}
          openingHours={settings?.openingHours ?? null}
          socialLinks={settings?.socialLinks ?? null}
        />

        {isPromoActive && (
          <DiscountModal
            discountPercent={promo!.discountPercent!}
            title={promo!.title!}
            description={promo?.description ?? null}
            code={promo?.code ?? null}
            ctaLabel={promo?.ctaLabel ?? null}
          />
        )}

        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
