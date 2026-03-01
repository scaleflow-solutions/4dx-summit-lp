import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = process.env.RESEND_FROM_EMAIL ?? "noreply@summit.example.com";

// ─── Confirmation email payload ─────────────────────────────────────────────

interface ConfirmationEmailOptions {
  to: string;
  fullName: string;
  attendeeType: "local" | "traveler";
  airline?: string;
  flightNumber?: string;
  arrivalDate?: string;
  departureDate?: string;
}

// ─── Build HTML email ───────────────────────────────────────────────────────

function buildConfirmationHtml(opts: ConfirmationEmailOptions): string {
  const travelSection =
    opts.attendeeType === "traveler"
      ? `
      <tr>
        <td style="padding: 24px 32px 0; font-family: Georgia, serif; font-size: 14px; color: #555;">
          <p style="margin: 0 0 12px; font-weight: 600; color: #111; letter-spacing: 0.08em; font-size: 11px; text-transform: uppercase;">Flight Details</p>
          <p style="margin: 0 0 6px;">Airline: <strong>${opts.airline ?? "—"}</strong></p>
          <p style="margin: 0 0 6px;">Flight: <strong>${opts.flightNumber ?? "—"}</strong></p>
          <p style="margin: 0 0 6px;">Arrival: <strong>${opts.arrivalDate ?? "—"}</strong></p>
          <p style="margin: 0;">Departure: <strong>${opts.departureDate ?? "—"}</strong></p>
        </td>
      </tr>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin: 0; padding: 0; background: #F6F4EF; font-family: Georgia, serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background: #F6F4EF; padding: 48px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background: #fff; max-width: 600px; width: 100%;">

          <!-- Gold header bar -->
          <tr>
            <td style="background: #C9963A; height: 4px; font-size: 0;">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding: 40px 32px 24px; border-bottom: 1px solid #E8E4DC;">
              <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #C9963A; font-family: sans-serif;">Application Received</p>
              <h1 style="margin: 0; font-size: 28px; color: #0A0A0A; font-weight: 400; letter-spacing: -0.01em;">You&rsquo;re on the list, ${opts.fullName}.</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 28px 32px 0; font-family: Georgia, serif; font-size: 15px; line-height: 1.7; color: #444;">
              <p style="margin: 0 0 16px;">Thank you for applying to the summit. We&rsquo;ve received your application and our team will review it shortly.</p>
              <p style="margin: 0 0 16px;">You&rsquo;ll hear from us within <strong>5&ndash;7 business days</strong> regarding the status of your application. Please check your inbox (and spam folder, just in case).</p>
              <p style="margin: 0;">In the meantime, feel free to explore the <a href="${process.env.NEXT_PUBLIC_SITE_URL ?? "#"}" style="color: #C9963A; text-decoration: none;">summit website</a> for agenda, speakers, and venue details.</p>
            </td>
          </tr>

          ${travelSection}

          <!-- Divider -->
          <tr>
            <td style="padding: 32px 32px 0;">
              <hr style="border: none; border-top: 1px solid #E8E4DC; margin: 0;" />
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px 40px; font-family: sans-serif; font-size: 12px; color: #A8A8A8; line-height: 1.6;">
              <p style="margin: 0;">This is an automated confirmation. Please do not reply to this email.</p>
            </td>
          </tr>

          <!-- Bottom gold bar -->
          <tr>
            <td style="background: #C9963A; height: 2px; font-size: 0;">&nbsp;</td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ─── Send confirmation email ────────────────────────────────────────────────

export async function sendConfirmationEmail(
  opts: ConfirmationEmailOptions
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "placeholder") {
    console.log("[resend] No API key — skipping email to", opts.to);
    return; // demo mode — skip sending
  }
  await resend.emails.send({
    from: FROM,
    to: opts.to,
    subject: "Your Summit Application — Confirmation",
    html: buildConfirmationHtml(opts),
  });
}
