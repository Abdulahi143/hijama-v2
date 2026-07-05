import { defineField, defineType } from "sanity";

export const testimonialSchema = defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Client Name", type: "string", validation: (R) => R.required() }),
    defineField({ name: "role", title: "Role / Occupation", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "content",
      title: "Testimonial",
      type: "text",
      rows: 4,
      validation: (R) => R.required().max(500),
    }),
    defineField({
      name: "rating",
      title: "Rating (1–5)",
      type: "number",
      options: { list: [1, 2, 3, 4, 5] },
      initialValue: 5,
      validation: (R) => R.required().min(1).max(5),
    }),
    defineField({
      name: "image",
      title: "Client Photo",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
    defineField({
      name: "service",
      title: "Service Received",
      type: "reference",
      to: [{ type: "service" }],
    }),
    defineField({
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "content", media: "image" },
    prepare({ title, subtitle, media }) {
      return { title, subtitle: subtitle?.slice(0, 80) + "…", media };
    },
  },
});
