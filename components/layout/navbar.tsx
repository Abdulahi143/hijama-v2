"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BOKADIREKT_URL, cn } from "@/lib/utils";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Hem", href: "/" },
  {
    label: "Tjänster",
    href: "/services",
    children: [
      { label: "Hijama-terapi", href: "/services/hijama-therapy" },
      { label: "Djupvävsmassage", href: "/services/deep-tissue-massage" },
      { label: "Avkopplingsmassage", href: "/services/relaxation-massage" },
      { label: "Wellnessbehandlingar", href: "/services/wellness-treatments" },
      { label: "Alla Tjänster", href: "/services" },
    ],
  },
  { label: "Om Oss", href: "/about" },
  /*   { label: "Priser", href: "/pricing" },
    { label: "Blogg", href: "/blog" }, */
  { label: "Kontakt", href: "/contact" },
];

interface NavbarProps {
  siteName?: string | null;
  phone?: string | null;
}

export default function Navbar({ siteName, phone }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  if (pathname.startsWith("/studio")) return null;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const displayPhone = phone ?? "+46 123 456 789";
  const phoneHref = `tel:${displayPhone.replace(/\s/g, "")}`;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-cream-200"
          : "bg-white"
      )}
    >
      {/* Top bar */}
      <div className="hidden lg:flex items-center justify-end gap-6 px-8 py-2 bg-charcoal-900 text-cream-100 text-xs">
        <a href={phoneHref} className="flex items-center gap-1.5 hover:text-gold-400 transition-colors">
          <Phone size={12} />
          <span>{displayPhone}</span>
        </a>
        <span className="text-charcoal-600">|</span>
        <span>Öppet: &nbsp;·&nbsp; Enligt bokning</span>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto grid grid-cols-[1fr_auto_1fr] items-center px-5 lg:px-8 h-20">
        {/* Logo */}
        <div className="flex justify-center lg:justify-start">
          <Link
            href="/"
            className="flex items-center"
            aria-label="Hijama Massage — hem"
          >
            <div className="relative h-16 w-44">
              <Image
                src="/images/hijama-logo.png"
                alt={siteName ?? "Hijama Massage"}
                fill
                priority
                className="object-contain"
                sizes="176px"
              />
            </div>
          </Link>
        </div>

        {/* Centered menu */}
        <ul className="hidden lg:flex items-center gap-1">

          {navLinks.map((link) => (

            <li key={link.href} className="relative">

              {link.children ? (

                <div

                  className="relative"

                  onMouseEnter={() => setActiveDropdown(link.href)}

                  onMouseLeave={() => setActiveDropdown(null)}

                >

                  <button

                    className={cn(

                      "flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-colors",

                      pathname.startsWith(link.href)

                        ? "text-gold-600"

                        : "text-charcoal-800 hover:text-gold-500"

                    )}

                  >

                    {link.label}

                    <ChevronDown

                      size={14}

                      className={cn(

                        "transition-transform duration-200",

                        activeDropdown === link.href ? "rotate-180" : ""

                      )}

                    />

                  </button>



                  <AnimatePresence>

                    {activeDropdown === link.href && (

                      <motion.div

                        initial={{ opacity: 0, y: 8 }}

                        animate={{ opacity: 1, y: 0 }}

                        exit={{ opacity: 0, y: 8 }}

                        transition={{ duration: 0.15 }}

                        className="absolute top-full left-0 mt-1 w-56 bg-white border border-cream-200 rounded-lg shadow-xl overflow-hidden"

                      >

                        {link.children.map((child) => (

                          <Link

                            key={child.href}

                            href={child.href}

                            className="block px-4 py-2.5 text-sm text-charcoal-800 hover:bg-cream-50 hover:text-gold-600 transition-colors"

                          >

                            {child.label}

                          </Link>

                        ))}

                      </motion.div>

                    )}

                  </AnimatePresence>

                </div>

              ) : (

                <Link

                  href={link.href}

                  className={cn(

                    "px-4 py-2 text-sm font-medium rounded-md transition-colors",

                    pathname === link.href

                      ? "text-gold-600"

                      : "text-charcoal-800 hover:text-gold-500"

                  )}

                >

                  {link.label}

                </Link>

              )}

            </li>

          ))}

        </ul>

        {/* CTA */}
        <div className="flex items-center justify-end gap-3">
          <Button
            asChild
            size="sm"
            className="hidden lg:flex bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full px-6"
          >
            <a
              href={BOKADIREKT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Boka Tid
            </a>
          </Button>

          <button
            className="lg:hidden p-2 text-charcoal-900"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-white border-t border-cream-200"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block py-3 text-sm font-medium border-b border-cream-100",
                      pathname === link.href ? "text-gold-600" : "text-charcoal-800"
                    )}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="pl-4 pb-2">
                      {link.children.slice(0, -1).map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block py-2 text-xs text-charcoal-600 hover:text-gold-500 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button
                asChild
                className="mt-4 bg-charcoal-900 text-cream-50 rounded-full"
              >
                <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer">
                  Boka Tid
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
