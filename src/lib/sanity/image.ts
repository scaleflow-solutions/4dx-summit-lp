import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { dataset, projectId } from "@/sanity/lib/env";

const imageBuilder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  return imageBuilder.image(source);
}

/**
 * Returns a responsive srcSet-ready URL with auto format + quality.
 * Use with next/image `src` prop.
 */
export function urlForImage(source: SanityImageSource) {
  return urlFor(source).auto("format").fit("max").url();
}

/**
 * Returns a tiny 20px-wide blurred URL suitable for next/image blurDataURL.
 * This keeps the blur placeholder lightweight (~300 bytes) while matching the
 * image's colors, giving a smooth progressive load experience.
 */
export function blurDataUrl(source: SanityImageSource): string {
  return urlFor(source).width(20).quality(30).blur(10).auto("format").url();
}
