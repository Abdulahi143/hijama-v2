"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  titleHighlight,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={cn(isCenter ? "text-center" : "text-left", className)}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cn(
            "text-xs font-medium tracking-[0.25em] uppercase mb-3",
            dark ? "text-gold-400" : "text-gold-500"
          )}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn(
          "font-heading text-4xl lg:text-5xl font-light leading-tight",
          dark ? "text-white" : "text-charcoal-900"
        )}
      >
        {title}{" "}
        {titleHighlight && (
          <span className="italic font-normal text-gradient-gold">{titleHighlight}</span>
        )}
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className={cn(
          "divider-gold mt-5",
          isCenter ? "w-24 mx-auto" : "w-16"
        )}
      />
      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className={cn(
            "mt-5 leading-relaxed",
            dark ? "text-cream-200/80" : "text-charcoal-600",
            isCenter ? "max-w-2xl mx-auto" : "max-w-xl"
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
