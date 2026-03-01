"use server";

import { applicationSchema, type ApplicationInput } from "@/lib/validations/application";
import { verifyTurnstileToken } from "@/lib/turnstile/verify";
import { emailExists, createAttendeeRecord, markConfirmationSent } from "@/lib/airtable/client";
import { sendConfirmationEmail } from "@/lib/resend/client";

// ─── Action result type ─────────────────────────────────────────────────────

export type ApplicationActionResult =
  | { success: true; fullName: string }
  | { success: false; error: string; fields?: Record<string, string> };

// ─── Server Action ──────────────────────────────────────────────────────────

export async function submitApplication(
  data: ApplicationInput
): Promise<ApplicationActionResult> {
  // 1. Parse and validate input with Zod (defence-in-depth)
  const parsed = applicationSchema.safeParse(data);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      fields[key] = issue.message;
    }
    return { success: false, error: "VALIDATION_ERROR", fields };
  }

  const validated = parsed.data;

  // 2. Verify Turnstile CAPTCHA
  const captchaOk = await verifyTurnstileToken(validated.turnstileToken);
  if (!captchaOk) {
    return { success: false, error: "CAPTCHA_FAILED" };
  }

  // 3. Check for duplicate email
  const isDuplicate = await emailExists(validated.email);
  if (isDuplicate) {
    return { success: false, error: "DUPLICATE_EMAIL" };
  }

  // 4. Upload files → get CDN URLs
  //    Phase 5 (T060) will inject file URLs here for traveler submissions.
  //    For local attendees, no uploads are needed.
  const fileUrls: string[] =
    validated.attendeeType === "traveler"
      ? (validated.uploadedFileUrls ?? [])
      : [];

  // 5. Create Airtable record
  let recordId: string;
  try {
    recordId = await createAttendeeRecord(validated, fileUrls);
  } catch (err) {
    console.error("[submitApplication] Airtable create failed:", err);
    return { success: false, error: "SUBMISSION_FAILED" };
  }

  // 6. Send confirmation email
  try {
    await sendConfirmationEmail({
      to: validated.email,
      fullName: validated.fullName,
      attendeeType: validated.attendeeType,
      ...(validated.attendeeType === "traveler" && {
        airline: validated.airline,
        flightNumber: validated.flightNumber,
        arrivalDate: validated.arrivalDate,
        departureDate: validated.departureDate,
      }),
    });
  } catch (err) {
    // Log but don't fail the submission — the record is already created
    console.error("[submitApplication] Resend failed:", err);
  }

  // 7. Mark confirmation sent in Airtable (best-effort)
  try {
    await markConfirmationSent(recordId);
  } catch {
    // Non-critical — continue
  }

  return { success: true, fullName: validated.fullName };
}
