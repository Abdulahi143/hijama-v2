"use client";

import { useEffect, useState } from "react";
import { X, Tag, Copy, Check } from "lucide-react";
import { BOKADIREKT_URL } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DiscountModalProps {
  discountPercent: number;
  title: string;
  description?: string | null;
  code?: string | null;
  ctaLabel?: string | null;
}

const STORAGE_KEY = "hjm-discount-dismissed";

export default function DiscountModal({
  discountPercent,
  title,
  description,
  code,
  ctaLabel,
}: DiscountModalProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => setOpen(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Gold header strip */}
        <div className="relative bg-linear-to-r from-charcoal-900 via-[#2a1f0e] to-charcoal-900 px-8 pt-10 pb-8 text-center overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gold-500/10" />
          <div className="absolute -bottom-4 -left-6 w-24 h-24 rounded-full bg-gold-400/10" />

          {/* Dismiss */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-cream-300/60 hover:text-cream-50 transition-colors p-1"
            aria-label="Stäng"
          >
            <X size={18} />
          </button>

          {/* Icon */}
          <div className="w-14 h-14 rounded-2xl bg-gold-500/20 border border-gold-400/30 flex items-center justify-center mx-auto mb-4">
            <Tag size={24} className="text-gold-400" />
          </div>

          {/* Discount badge */}
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="font-heading text-6xl font-bold text-white leading-none">
              {discountPercent}
            </span>
            <div className="text-left">
              <div className="text-gold-400 font-semibold text-xl leading-tight">%</div>
              <div className="text-cream-300/70 text-xs leading-tight font-medium tracking-widest uppercase">Rabatt</div>
            </div>
          </div>

          <h2 className="font-heading text-xl font-medium text-white mb-1">{title}</h2>
          {description && (
            <p className="text-cream-300/70 text-sm leading-relaxed">{description}</p>
          )}
        </div>

        {/* Body */}
        <div className="px-8 py-7 text-center">
          {code && (
            <div className="mb-6">
              <p className="text-xs font-medium text-charcoal-600 uppercase tracking-widest mb-3">
                Din Rabattkod
              </p>
              <button
                onClick={handleCopy}
                className="group inline-flex items-center gap-3 bg-cream-50 border-2 border-dashed border-gold-400 rounded-2xl px-6 py-3 w-full justify-center hover:bg-gold-50 hover:border-gold-500 transition-all"
              >
                <span className="font-mono font-bold text-charcoal-900 tracking-[0.3em] text-lg">
                  {code}
                </span>
                <span className="text-gold-500 group-hover:text-gold-600 transition-colors">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
              {copied && (
                <p className="text-xs text-gold-600 font-medium mt-2">Kopierad!</p>
              )}
            </div>
          )}

          <Button
            asChild
            className="w-full bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full py-6 font-semibold text-sm tracking-wide mb-3"
          >
            <a href={BOKADIREKT_URL} target="_blank" rel="noopener noreferrer">
              {ctaLabel ?? "Boka Nu & Spara"}
            </a>
          </Button>

          <button
            onClick={handleClose}
            className="text-xs text-charcoal-400 hover:text-charcoal-600 transition-colors underline underline-offset-2"
          >
            Nej tack, fortsätt utan rabatt
          </button>
        </div>
      </div>
    </div>
  );
}
