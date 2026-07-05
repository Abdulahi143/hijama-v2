import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  title: string;
  slug: string;
  excerpt: string;
  mainImage?: string;
  category?: string;
  publishedAt: string;
  estimatedReadingTime?: number;
  authorName?: string;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("sv-SE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogCard({
  title,
  slug,
  excerpt,
  mainImage,
  category,
  publishedAt,
  estimatedReadingTime,
  authorName,
}: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="group block">
      <article className="bg-white rounded-2xl overflow-hidden border border-cream-200 hover:border-gold-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-52 overflow-hidden bg-cream-100">
          {mainImage ? (
            <Image
              src={mainImage}
              alt={title}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-linear-to-br from-cream-200 to-sand-100" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-charcoal-900/30 to-transparent" />
          {category && (
            <Badge className="absolute top-4 left-4 bg-white/90 text-charcoal-800 text-[10px] font-medium border-0">
              {category}
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-3 mb-3 text-xs text-charcoal-400">
            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
            {estimatedReadingTime && (
              <>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {estimatedReadingTime} min läsning
                </span>
              </>
            )}
          </div>

          <h3 className="font-heading text-xl font-medium text-charcoal-900 mb-3 group-hover:text-gold-600 transition-colors leading-snug flex-1">
            {title}
          </h3>

          <p className="text-sm text-charcoal-600 leading-relaxed mb-5 line-clamp-2">
            {excerpt}
          </p>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-cream-100">
            {authorName && (
              <span className="text-xs text-charcoal-500">{authorName}</span>
            )}
            <span className="flex items-center gap-1 text-xs font-medium text-gold-600 group-hover:gap-2 transition-all ml-auto">
              Läs mer <ArrowRight size={13} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
