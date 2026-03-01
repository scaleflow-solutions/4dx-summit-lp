import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "@/sanity/lib/env";

// Server-side client — no CDN caching for ISR compatibility
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Must be false when using ISR with revalidateTag()
  stega: {
    enabled: process.env.NEXT_PUBLIC_VERCEL_ENV === "preview",
    studioUrl: "/studio",
  },
});
