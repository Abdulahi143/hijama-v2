import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01",
  useCdn: process.env.NODE_ENV === "production",
  perspective: "published",
  stega: {
    studioUrl: "/studio",
  },
});

export async function sanityFetch<T>({
  query,
  params = {},
  tags,
  isDraftMode = false,
}: {
  query: string;
  params?: Record<string, unknown>;
  tags?: string[];
  isDraftMode?: boolean;
}): Promise<T> {
  if (isDraftMode) {
    return client.fetch<T>(query, params, {
      perspective: "previewDrafts",
      stega: { enabled: true, studioUrl: "/studio" },
      next: { revalidate: 0 },
    });
  }

  return client.fetch<T>(query, params, {
    next: { revalidate: 60, tags },
  });
}
