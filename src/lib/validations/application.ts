import { z } from "zod";

// ─── Shared base fields (both attendee types) ──────────────────────────────

export const baseApplicationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(120, "Full name is too long"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .toLowerCase(),
  phone: z
    .string()
    .min(7, "Phone number is too short")
    .max(30, "Phone number is too long"),
  company: z
    .string()
    .min(2, "Company name must be at least 2 characters")
    .max(120, "Company name is too long"),
  jobTitle: z
    .string()
    .min(2, "Job title must be at least 2 characters")
    .max(120, "Job title is too long"),
  attendeeType: z.enum(["local", "traveler"]),
  turnstileToken: z.string().min(1, "Please complete the CAPTCHA"),
});

// ─── Local attendee schema ─────────────────────────────────────────────────

export const localApplicationSchema = baseApplicationSchema.extend({
  attendeeType: z.literal("local"),
});

// ─── Traveler attendee schema ──────────────────────────────────────────────

export const travelerApplicationSchema = baseApplicationSchema.extend({
  attendeeType: z.literal("traveler"),
  airline: z
    .string()
    .min(2, "Airline name is required")
    .max(100, "Airline name is too long"),
  flightNumber: z
    .string()
    .min(2, "Flight number is required")
    .max(20, "Flight number is too long"),
  arrivalDate: z
    .string()
    .min(1, "Arrival date is required")
    .refine((d) => !isNaN(Date.parse(d)), "Arrival date is invalid"),
  departureDate: z
    .string()
    .min(1, "Departure date is required")
    .refine((d) => !isNaN(Date.parse(d)), "Departure date is invalid"),
  // File URLs — populated after UploadThing upload
  uploadedFileUrls: z
    .array(z.string().url())
    .max(5, "Maximum 5 files allowed")
    .optional()
    .default([]),
});

// ─── Discriminated union — validates the correct schema by attendeeType ───

export const applicationSchema = z.discriminatedUnion("attendeeType", [
  localApplicationSchema,
  travelerApplicationSchema,
]);

// ─── Inferred TypeScript types ─────────────────────────────────────────────

export type LocalApplicationInput = z.infer<typeof localApplicationSchema>;
export type TravelerApplicationInput = z.infer<typeof travelerApplicationSchema>;
export type ApplicationInput = z.infer<typeof applicationSchema>;
