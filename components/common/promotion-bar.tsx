"use client";

import { useState } from "react";
import { X, Tag } from "lucide-react";
import { BOKADIREKT_URL } from "@/lib/utils";

interface PromotionBarProps {
  discountPercent: number;
  title: string;
  description?: string | null;
  code?: string | null;
  ctaLabel?: string | null;
  expiresAt?: string | null;
}

export default function PromotionBar({
  discountPercent,
  title,
  description,
  code,
  ctaLabel,
}: PromotionBarProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-[60] bg-linear-to-r from-charcoal-900 via-[#2a1f0e] to-charcoal-900 text-cream-50 py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-center">
        <Tag size={14} className="text-gold-400 shrink-0 hidden sm:block" />

        <p className="text-xs sm:text-sm leading-snug">
          <span className="font-heading text-gold-400 font-semibold text-sm sm:text-base mr-2">
            {discountPercent}% RABATT
          </span>
          <span className="text-cream-200">{title}</span>
          {description && (
            <span className="text-cream-300/70 hidden md:inline"> — {description}</span>
          )}
          {code && (
            <span className="ml-2 inline-flex items-center gap-1">
              <span className="text-cream-300/60 text-xs">Kod:</span>
              <span className="font-mono font-bold text-gold-400 tracking-widest bg-white/10 px-2 py-0.5 rounded text-xs">
                {code}
              </span>
            </span>
          )}
        </p>

        <a
          href={BOKADIREKT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-[11px] font-semibold tracking-wide bg-gold-500 hover:bg-gold-400 text-charcoal-900 px-3 py-1 rounded-full transition-colors whitespace-nowrap hidden sm:inline-flex"
        >
          {ctaLabel ?? "Boka Nu"}
        </a>

        <button
          onClick={() => setDismissed(true)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-300/60 hover:text-cream-50 transition-colors p-1"
          aria-label="Stäng kampanjbanner"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
