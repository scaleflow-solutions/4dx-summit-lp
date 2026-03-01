/**
 * Embedded Sanity Studio route — accessible at /studio
 *
 * This page renders the full Sanity Studio inside the Next.js app.
 * The studio is protected by Sanity's own authentication — only users
 * with a Sanity project role can log in.
 *
 * Do NOT export generateMetadata() here; NextStudio manages its own
 * <head> and viewport meta tag.
 */
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity/sanity.config";

export const dynamic = "force-dynamic";

// Suppress Next.js default metadata to avoid conflicts with Studio's own meta
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
