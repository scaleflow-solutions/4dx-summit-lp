export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-01-01";

// Fall back to "placeholder" so the build succeeds without Sanity credentials.
// At runtime, queries will return null/[] and the mock data fallback activates.
// Replace with real values in Vercel environment variables during production handoff.
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "placeholder";
