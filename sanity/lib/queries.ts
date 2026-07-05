import { groq } from "next-sanity";

// ─── Image fragment ────────────────────────────────────────────────────────────
const imageFields = groq`
  asset->{ _id, url, metadata { dimensions, lqip } },
  alt,
  caption,
  hotspot
`;

// ─── Services ─────────────────────────────────────────────────────────────────
export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id, title, slug, tagline, shortDescription, price, duration, category,
    benefits, isFeatured, order,
    mainImage { ${imageFields} }
  }
`;

export const featuredServicesQuery = groq`
  *[_type == "service" && isFeatured == true] | order(order asc)[0...6] {
    _id, title, slug, tagline, shortDescription, price, duration, category,
    benefits, order,
    mainImage { ${imageFields} }
  }
`;

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    _id, title, slug, tagline, shortDescription, description, price, duration,
    category, benefits, isFeatured, order,
    mainImage { ${imageFields} }
  }
`;

// ─── Blog Posts ───────────────────────────────────────────────────────────────
export const postsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id, title, slug, excerpt, categories, publishedAt, estimatedReadingTime,
    mainImage { ${imageFields} },
    author->{ name, role, image { ${imageFields} } }
  }
`;

export const latestPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc)[0...3] {
    _id, title, slug, excerpt, categories, publishedAt, estimatedReadingTime,
    mainImage { ${imageFields} },
    author->{ name, role }
  }
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id, title, slug, excerpt, body, categories, publishedAt, estimatedReadingTime,
    seo,
    mainImage { ${imageFields} },
    author->{ name, role, shortBio, image { ${imageFields} } }
  }
`;

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const featuredTestimonialsQuery = groq`
  *[_type == "testimonial" && featured == true] | order(_createdAt desc) {
    _id, name, role, location, content, rating,
    image { ${imageFields} },
    service->{ title, slug }
  }
`;

export const allTestimonialsQuery = groq`
  *[_type == "testimonial"] | order(_createdAt desc) {
    _id, name, role, location, content, rating, featured,
    image { ${imageFields} },
    service->{ title, slug }
  }
`;

// Homepage FAQs — answer as plain text for the accordion
export const homeFaqsQuery = groq`
  *[_type == "faq"] | order(order asc)[0...6] {
    _id, question, "answer": pt::text(answer), category, order
  }
`;

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export const faqsQuery = groq`
  *[_type == "faq"] | order(order asc) {
    _id, question, answer, category, order
  }
`;

export const faqsByCategoryQuery = groq`
  *[_type == "faq" && category == $category] | order(order asc) {
    _id, question, answer, category, order
  }
`;

// ─── Team ─────────────────────────────────────────────────────────────────────
export const teamQuery = groq`
  *[_type == "team"] | order(order asc) {
    _id, name, role, shortBio, bio, certifications, specializations, order,
    image { ${imageFields} }
  }
`;

// ─── Pricing ──────────────────────────────────────────────────────────────────
export const pricingQuery = groq`
  *[_type == "pricing"] | order(order asc) {
    _id, name, tagline, price, currency, period, features, isPopular, ctaLabel, order
  }
`;

// ─── Site Settings ────────────────────────────────────────────────────────────
export const promotionQuery = groq`
  *[_type == "siteSettings"][0].promotion {
    active, discountPercent, title, description, code, ctaLabel, expiresAt
  }
`;

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName, tagline, description, phone, email, address, city, country,
    openingHours, socialLinks, seo,
    promotion { active, discountPercent, title, description, code, ctaLabel, expiresAt },
    logo { ${imageFields} },
    heroSection {
      badgeText, heading, headingHighlight, headingBold, subtext,
      ctaPrimaryLabel, ctaSecondaryLabel,
      stats[] { value, label },
      backgroundImage { ${imageFields} }
    }
  }
`;

export const heroQuery = groq`
  *[_type == "siteSettings"][0].heroSection {
    badgeText, heading, headingHighlight, headingBold, subtext,
    ctaPrimaryLabel, ctaSecondaryLabel,
    stats[] { value, label },
    backgroundImage { ${imageFields} }
  }
`;
