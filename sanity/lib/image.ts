import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityImageSource = any;

const imageBuilder = createImageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return imageBuilder.image(source);
}

export function urlForImage(source: SanityImageSource, width = 1200, height?: number) {
  const builder = imageBuilder.image(source).width(width).auto("format").fit("crop").quality(85);
  if (height) return builder.height(height).url();
  return builder.url();
}
