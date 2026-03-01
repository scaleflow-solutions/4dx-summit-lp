"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface AiImageProps {
  prompt: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Rendered while the image is loading or if generation fails */
  fallback?: React.ReactNode;
}

/**
 * Fetches an AI-generated image from /api/ai-image on first render.
 * The route redirects to /generated/[hash].png (a static file), so
 * next/image always receives a clean local URL — no localPatterns config needed.
 * Cached images are served instantly with no API call on subsequent renders.
 */
export function AiImage({
  prompt,
  alt,
  fill = false,
  className = "",
  sizes,
  priority = false,
  fallback,
}: AiImageProps) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    // GET request — follows the redirect to /generated/[hash].png.
    // response.url is the final URL after any redirects.
    fetch(`/api/ai-image?prompt=${encodeURIComponent(prompt)}`, {
      signal: controller.signal,
    })
      .then((r) => {
        if (r.ok) {
          // Extract just the pathname from the absolute redirect URL so
          // next/image receives "/generated/[hash].png" not "http://localhost:3001/..."
          setSrc(new URL(r.url).pathname);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") setSrc(null);
      });
    return () => controller.abort();
  }, [prompt]);

  if (!src) {
    return fallback ? <>{fallback}</> : null;
  }

  return fill ? (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "100vw"}
      className={className}
      priority={priority}
    />
  ) : (
    <Image
      src={src}
      alt={alt}
      width={1024}
      height={1024}
      sizes={sizes}
      className={className}
      priority={priority}
    />
  );
}
