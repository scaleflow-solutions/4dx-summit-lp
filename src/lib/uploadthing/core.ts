import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

// ─── File router ────────────────────────────────────────────────────────────

export const ourFileRouter = {
  /**
   * applicationDocuments — accepts PDFs, JPEGs, and PNGs up to 10 MB each.
   * Used for traveler attendee supporting documents (visa, flight confirmation, etc.)
   */
  applicationDocuments: f({
    pdf: { maxFileSize: "8MB", maxFileCount: 5 },
    image: { maxFileSize: "8MB", maxFileCount: 5 },
  })
    .middleware(async () => {
      // No auth required — form is public.
      // Return metadata to attach to file records.
      return { uploadedAt: new Date().toISOString() };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Return data back to client via `onClientUploadComplete` callback
      return { url: file.ufsUrl, uploadedAt: metadata.uploadedAt };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
