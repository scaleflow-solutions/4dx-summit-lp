import Airtable from "airtable";
import type { ApplicationInput } from "@/lib/validations/application";

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID!
);

const TABLE = process.env.AIRTABLE_TABLE_NAME ?? "Attendee Submissions";

// ─── Check for duplicate email ──────────────────────────────────────────────

export async function emailExists(email: string): Promise<boolean> {
  const records = await base(TABLE)
    .select({
      filterByFormula: `{Email} = "${email.toLowerCase()}"`,
      maxRecords: 1,
      fields: ["Email"],
    })
    .firstPage();

  return records.length > 0;
}

// ─── Create attendee record ─────────────────────────────────────────────────

export async function createAttendeeRecord(
  data: ApplicationInput,
  fileUrls: string[] = []
): Promise<string> {
  const baseFields: Record<string, unknown> = {
    "Full Name": data.fullName,
    Email: data.email.toLowerCase(),
    Phone: data.phone,
    Company: data.company,
    "Job Title": data.jobTitle,
    "Attendee Type": data.attendeeType === "local" ? "Local" : "Traveler",
    "Submitted At": new Date().toISOString(),
    "Confirmation Sent": false,
  };

  if (data.attendeeType === "traveler") {
    baseFields["Airline"] = data.airline;
    baseFields["Flight Number"] = data.flightNumber;
    baseFields["Arrival Date"] = data.arrivalDate;
    baseFields["Departure Date"] = data.departureDate;

    if (fileUrls.length > 0) {
      baseFields["Documents"] = fileUrls.map((url) => ({ url }));
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [record] = await base(TABLE).create([{ fields: baseFields as any }]);
  return record.getId();
}

// ─── Mark confirmation sent ─────────────────────────────────────────────────

export async function markConfirmationSent(recordId: string): Promise<void> {
  await base(TABLE).update(recordId, { "Confirmation Sent": true });
}
