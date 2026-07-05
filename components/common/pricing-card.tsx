import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, BOKADIREKT_URL } from "@/lib/utils";

interface PricingCardProps {
  name: string;
  tagline?: string;
  price: number;
  currency?: string;
  period?: string;
  features: string[];
  isPopular?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function PricingCard({
  name,
  tagline,
  price,
  currency = "SEK",
  period,
  features,
  isPopular = false,
  ctaLabel = "Boka Nu",
  ctaHref = BOKADIREKT_URL,
}: PricingCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl p-8 flex flex-col border transition-all duration-300",
        isPopular
          ? "bg-charcoal-900 border-gold-500 shadow-xl shadow-gold-900/10 scale-105"
          : "bg-white border-cream-200 hover:border-gold-300 hover:shadow-lg"
      )}
    >
      {isPopular && (
        <Badge className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold-500 text-charcoal-900 text-[10px] font-bold uppercase tracking-widest px-4 py-1 border-0 shadow-md">
          Mest Populär
        </Badge>
      )}

      <div className="mb-6">
        <h3
          className={cn(
            "font-heading text-xl font-medium mb-1",
            isPopular ? "text-white" : "text-charcoal-900"
          )}
        >
          {name}
        </h3>
        {tagline && (
          <p className={cn("text-xs", isPopular ? "text-cream-300" : "text-charcoal-500")}>
            {tagline}
          </p>
        )}
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span
            className={cn(
              "font-heading text-5xl font-light",
              isPopular ? "text-gold-400" : "text-charcoal-900"
            )}
          >
            {price.toLocaleString("sv-SE")}
          </span>
          <span className={cn("text-sm font-medium", isPopular ? "text-cream-300" : "text-charcoal-500")}>
            {currency}
          </span>
        </div>
        {period && (
          <p className={cn("text-xs mt-1", isPopular ? "text-cream-300/60" : "text-charcoal-400")}>
            {period}
          </p>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <div
              className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                isPopular ? "bg-gold-500/20" : "bg-gold-400/15"
              )}
            >
              <Check
                size={9}
                className={isPopular ? "text-gold-400" : "text-gold-600"}
                strokeWidth={3}
              />
            </div>
            <span className={cn("text-sm leading-relaxed", isPopular ? "text-cream-200" : "text-charcoal-700")}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Button
        asChild
        className={cn(
          "w-full rounded-full py-5 font-medium tracking-wide",
          isPopular
            ? "bg-gold-500 hover:bg-gold-400 text-charcoal-900"
            : "bg-charcoal-900 hover:bg-charcoal-800 text-cream-50"
        )}
      >
        <a href={ctaHref} target="_blank" rel="noopener noreferrer">{ctaLabel}</a>
      </Button>
    </div>
  );
}
