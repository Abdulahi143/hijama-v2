export interface SanityImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  alt?: string;
  caption?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
}

export interface SanitySlug {
  _type: "slug";
  current: string;
}

export interface SanityBlock {
  _type: "block";
  _key: string;
  children: Array<{ _type: "span"; _key: string; text: string; marks: string[] }>;
  markDefs: Array<{ _type: string; _key: string; href?: string }>;
  style: string;
}

export type PortableTextContent = SanityBlock[];

export interface Service {
  _id: string;
  _type: "service";
  title: string;
  slug: SanitySlug;
  tagline: string;
  description: PortableTextContent;
  shortDescription: string;
  mainImage: SanityImage;
  duration: number;
  price: number;
  category: "hijama" | "massage" | "wellness";
  benefits: string[];
  isFeatured: boolean;
  order: number;
}

export interface Post {
  _id: string;
  _type: "post";
  title: string;
  slug: SanitySlug;
  excerpt: string;
  body: PortableTextContent;
  mainImage: SanityImage;
  categories: string[];
  author: TeamMember;
  publishedAt: string;
  estimatedReadingTime: number;
  seo?: SEOFields;
}

export interface Testimonial {
  _id: string;
  _type: "testimonial";
  name: string;
  role?: string;
  location?: string;
  content: string;
  rating: number;
  image?: SanityImage;
  service?: Service;
  featured: boolean;
}

export interface FAQ {
  _id: string;
  _type: "faq";
  question: string;
  answer: PortableTextContent;
  category: string;
  order: number;
}

export interface TeamMember {
  _id: string;
  _type: "team";
  name: string;
  role: string;
  bio: PortableTextContent;
  shortBio: string;
  image: SanityImage;
  certifications: string[];
  specializations: string[];
  order: number;
}

export interface PricingPlan {
  _id: string;
  _type: "pricing";
  name: string;
  tagline?: string;
  price: number;
  currency: string;
  period?: string;
  features: string[];
  isPopular: boolean;
  ctaLabel: string;
  order: number;
}

export interface SEOFields {
  metaTitle?: string;
  metaDescription?: string;
  openGraphImage?: SanityImage;
  noIndex?: boolean;
}

export interface HeroData {
  badgeText?: string;
  heading?: string;
  headingHighlight?: string;
  headingBold?: string;
  subtext?: string;
  ctaPrimaryLabel?: string;
  ctaSecondaryLabel?: string;
  backgroundImage?: SanityImage & { alt?: string };
  stats?: Array<{ value: string; label: string }>;
}

export interface SiteSettings {
  _id: string;
  siteName: string;
  tagline: string;
  description: string;
  logo: SanityImage;
  phone: string;
  email: string;
  address: string;
  city: string;
  country: string;
  openingHours: Array<{ day: string; hours: string }>;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  seo: SEOFields;
  heroSection?: HeroData;
}
