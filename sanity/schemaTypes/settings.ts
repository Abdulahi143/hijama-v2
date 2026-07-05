import { defineField, defineType } from "sanity";

export const settingsSchema = defineType({
  name: "siteSettings",
  title: "Webbplatsinställningar",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "Webbplatsnamn", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "description", title: "Site Description", type: "text", rows: 3 }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "phone", title: "Phone Number", type: "string" }),
    defineField({ name: "email", title: "Email Address", type: "string" }),
    defineField({ name: "address", title: "Street Address", type: "string" }),
    defineField({ name: "city", title: "City", type: "string" }),
    defineField({ name: "country", title: "Country", type: "string", initialValue: "Sweden" }),
    defineField({
      name: "openingHours",
      title: "Opening Hours",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "day", title: "Day(s)", type: "string" }),
            defineField({ name: "hours", title: "Hours", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social Media Links",
      type: "object",
      fields: [
        defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
        defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
        defineField({ name: "youtube", title: "YouTube URL", type: "url" }),
      ],
    }),
    defineField({
      name: "seo",
      title: "Global SEO",
      type: "object",
      fields: [
        defineField({ name: "metaTitle", title: "Default Meta Title", type: "string" }),
        defineField({ name: "metaDescription", title: "Default Meta Description", type: "text", rows: 2 }),
        defineField({
          name: "openGraphImage",
          title: "Default OG Image",
          type: "image",
          options: { hotspot: true },
        }),
      ],
    }),
    defineField({
      name: "promotion",
      title: "Kampanj / Rabatterbjudande",
      type: "object",
      fields: [
        defineField({ name: "active", title: "Aktiv kampanj", type: "boolean", initialValue: false }),
        defineField({ name: "discountPercent", title: "Rabatt i % (ex. 20)", type: "number" }),
        defineField({ name: "title", title: "Kampanjtitel (ex. 'Sommarerbjudande')", type: "string" }),
        defineField({ name: "description", title: "Kortbeskrivning", type: "string" }),
        defineField({ name: "code", title: "Rabattkod (valfritt)", type: "string" }),
        defineField({ name: "ctaLabel", title: "Knapptext", type: "string", initialValue: "Boka Nu & Spara" }),
        defineField({ name: "expiresAt", title: "Giltig till", type: "datetime" }),
      ],
    }),
    defineField({
      name: "heroSection",
      title: "Hero-sektion",
      type: "object",
      fields: [
        defineField({ name: "badgeText", title: "Märkestext (ex. '500+ Nöjda Klienter')", type: "string" }),
        defineField({ name: "heading", title: "Rubrik (rad 1)", type: "string" }),
        defineField({ name: "headingHighlight", title: "Rubrik (kursiv rad)", type: "string" }),
        defineField({ name: "headingBold", title: "Rubrik (fetstilt rad)", type: "string" }),
        defineField({ name: "subtext", title: "Undertext", type: "text", rows: 3 }),
        defineField({ name: "ctaPrimaryLabel", title: "Primär knapp (text)", type: "string" }),
        defineField({ name: "ctaSecondaryLabel", title: "Sekundär knapp (text)", type: "string" }),
        defineField({
          name: "backgroundImage",
          title: "Bakgrundsbild",
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt-text", type: "string" })],
        }),
        defineField({
          name: "stats",
          title: "Statistik",
          type: "array",
          of: [{
            type: "object",
            fields: [
              defineField({ name: "value", title: "Värde (ex. '500+')", type: "string" }),
              defineField({ name: "label", title: "Etikett (ex. 'Behandlade Klienter')", type: "string" }),
            ],
          }],
        }),
      ],
    }),
  ],
  preview: { select: { title: "siteName" } },
});
