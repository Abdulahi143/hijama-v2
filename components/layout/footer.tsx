import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { BOKADIREKT_URL } from "@/lib/utils";

const serviceLinks = [
  { label: "Hijama Terapi", href: "/services/hijama-therapy" },
  { label: "Djupvävsmassage", href: "/services/deep-tissue-massage" },
  { label: "Avkopplande Massage", href: "/services/relaxation-massage" },
  { label: "Wellness Behandlingar", href: "/services/wellness-treatments" },
  { label: "Alla Tjänster", href: "/services" },
];

const pages = [
  { label: "Om Oss", href: "/about" },
  { label: "Priser", href: "/pricing" },
  { label: "Blogg", href: "/blog" },
  { label: "Vanliga Frågor", href: "/faq" },
  { label: "Kontakt", href: "/contact" },
];

const DEFAULT_HOURS = [
  { day: "Mån–Fre", hours: "09:00–20:00" },
  { day: "Lördag", hours: "10:00–17:00" },
  { day: "Söndag", hours: "Stängt" },
];

interface FooterProps {
  siteName?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  city?: string | null;
  openingHours?: Array<{ day: string; hours: string }> | null;
  socialLinks?: { instagram?: string; facebook?: string; youtube?: string } | null;
}

const SOCIAL_ICONS = [
  {
    key: "instagram",
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    key: "facebook",
    label: "Facebook",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    key: "youtube",
    label: "YouTube",
    path: "M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z",
  },
];

export default function Footer({
  siteName,
  phone,
  email,
  address,
  city,
  openingHours,
  socialLinks,
}: FooterProps) {
  const displayName = siteName ?? "Hijama Massage";
  const displayPhone = phone ?? "+46 123 456 789";
  const displayEmail = email ?? "info@hijamamassage.se";
  const displayAddress = address ?? "Storgatan 1";
  const displayCity = city ?? "123 45 Stockholm";
  const displayHours = openingHours?.length ? openingHours : DEFAULT_HOURS;
  const phoneHref = `tel:${displayPhone.replace(/\s/g, "")}`;

  return (
    <footer className="bg-charcoal-900 text-cream-100" role="contentinfo">
      {/* Gold divider */}
      <div className="h-px bg-linear-to-r from-transparent via-gold-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <div className="flex flex-col">
                <span className="font-heading text-2xl font-semibold text-white">
                  {displayName}
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-gold-400 font-medium">
                  Premium Wellness
                </span>
              </div>
            </Link>
            <p className="text-sm text-cream-300 leading-relaxed mb-6">
              Sveriges ledande klinik för Hijama-terapi och premiumvälmående.
              Professionell vård i en lugn och helande miljö.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIAL_ICONS.map((social) => {
                const href = socialLinks?.[social.key as keyof typeof socialLinks] ?? "#";
                return (
                  <a
                    key={social.label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-charcoal-700 flex items-center justify-center text-cream-300 hover:border-gold-500 hover:text-gold-400 transition-all"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path d={social.path} />
                    </svg>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white mb-5 tracking-wide">
              Behandlingar
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-cream-300 hover:text-gold-400 transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={BOKADIREKT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gold-400 hover:text-gold-300 transition-colors font-medium"
                >
                  Boka Online →
                </a>
              </li>
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white mb-5 tracking-wide">
              Snabblänkar
            </h3>
            <ul className="space-y-2.5">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-sm text-cream-300 hover:text-gold-400 transition-colors"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white mb-5 tracking-wide">
              Kontakt & Öppettider
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <span className="text-sm text-cream-300">
                  {displayAddress}<br />{displayCity}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <a href={phoneHref} className="text-sm text-cream-300 hover:text-gold-400 transition-colors">
                  {displayPhone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-gold-400 shrink-0" />
                <a href={`mailto:${displayEmail}`} className="text-sm text-cream-300 hover:text-gold-400 transition-colors">
                  {displayEmail}
                </a>
              </li>
              <li className="flex items-start gap-3 pt-1">
                <Clock size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <div className="text-sm text-cream-300 space-y-0.5">
                  {displayHours.map((h) => (
                    <p key={h.day}>{h.day}: {h.hours}</p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-300">
          <p>© {new Date().getFullYear()} {displayName}. Alla rättigheter förbehållna.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-gold-400 transition-colors">Integritetspolicy</Link>
            <Link href="/terms" className="hover:text-gold-400 transition-colors">Villkor</Link>
            <Link href="/cookies" className="hover:text-gold-400 transition-colors">Cookies</Link>
          </div>
        </div>

        {/* Designer credit */}
        <div className="mt-4 text-center text-[11px] text-charcoal-600">
          Designad av{" "}
          <a
            href="https://shakurjr.smidify.se"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-500 hover:text-gold-400 transition-colors"
          >
            Shakur Jr
          </a>
        </div>
      </div>
    </footer>
  );
}
