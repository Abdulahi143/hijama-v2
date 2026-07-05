"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { presentationTool } from "sanity/presentation";
import { schemaTypes } from "./schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  name: "hij",
  title: "hij",
  schema: { types: schemaTypes },
  plugins: [
    presentationTool({
      previewUrl: {
        origin: process.env.SANITY_STUDIO_PREVIEW_URL || "http://localhost:3000",
        draftMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
    }),
    structureTool({
      structure: (S) =>
        S.list()
          .title("Innehåll")
          .items([
            S.listItem().title("Webbplatsinställningar").id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.divider(),
            S.listItem().title("Tjänster").schemaType("service").child(S.documentTypeList("service")),
            S.listItem().title("Prisplaner").schemaType("pricing").child(S.documentTypeList("pricing")),
            S.divider(),
            S.listItem().title("Blogginlägg").schemaType("post").child(S.documentTypeList("post")),
            S.listItem().title("Teammedlemmar").schemaType("team").child(S.documentTypeList("team")),
            S.listItem().title("Vittnesmål").schemaType("testimonial").child(S.documentTypeList("testimonial")),
            S.listItem().title("Vanliga frågor").schemaType("faq").child(S.documentTypeList("faq")),
          ]),
    }),
    visionTool({ defaultApiVersion: "2024-01-01" }),
  ],
});
