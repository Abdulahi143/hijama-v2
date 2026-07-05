export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    name: "Hijama Massage SE",
    description:
      "Sveriges ledande klinik för Hijama-terapi, djupvävsmassage och premiumvälmående.",
    url: "https://www.hijamamassage.se",
    telephone: "+46123456789",
    email: "info@hijamamassage.se",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Storgatan 1",
      addressLocality: "Stockholm",
      postalCode: "123 45",
      addressCountry: "SE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 59.3293,
      longitude: 18.0686,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "17:00",
      },
    ],
    priceRange: "695–1295 SEK",
    currenciesAccepted: "SEK",
    paymentAccepted: "Cash, Credit Card, Swish",
    image: "https://www.hijamamassage.se/og-image.jpg",
    sameAs: [
      "https://instagram.com/hijamamassage.se",
      "https://facebook.com/hijamamassage.se",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({ name, description, price, url }: {
  name: string;
  description: string;
  price: number;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "LocalBusiness",
      name: "Hijama Massage SE",
      url: "https://www.hijamamassage.se",
    },
    offers: {
      "@type": "Offer",
      price: price.toString(),
      priceCurrency: "SEK",
      availability: "https://schema.org/InStock",
      url,
    },
    areaServed: { "@type": "Country", name: "Sweden" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
