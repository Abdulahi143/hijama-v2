import { defineField, defineType } from "sanity";

export const pricingSchema = defineType({
  name: "pricing",
  title: "Pricing Plans",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Plan Name", type: "string", validation: (R) => R.required() }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({
      name: "price",
      title: "Price (SEK)",
      type: "number",
      validation: (R) => R.required().positive(),
    }),
    defineField({ name: "currency", title: "Currency", type: "string", initialValue: "SEK" }),
    defineField({ name: "period", title: "Period (e.g. per session)", type: "string" }),
    defineField({
      name: "features",
      title: "Included Features",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "isPopular",
      title: "Mark as Popular / Recommended",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "ctaLabel", title: "CTA Button Label", type: "string", initialValue: "Book Now" }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 99 }),
  ],
  orderings: [
    { title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", subtitle: "price" },
    prepare({ title, subtitle }) {
      return { title, subtitle: subtitle ? `${subtitle} SEK` : "" };
    },
  },
});
