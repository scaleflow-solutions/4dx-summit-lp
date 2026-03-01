// ─── Cloudflare Turnstile server-side verification ──────────────────────────
// Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/

const VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

interface TurnstileVerifyResponse {
  success: boolean;
  "error-codes"?: string[];
}

export async function verifyTurnstileToken(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    // Allow in development if secret not configured
    if (process.env.NODE_ENV === "development") return true;
    throw new Error("TURNSTILE_SECRET_KEY is not set");
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  const res = await fetch(VERIFY_URL, {
    method: "POST",
    body,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    cache: "no-store",
  });

  if (!res.ok) return false;

  const data: TurnstileVerifyResponse = await res.json();
  return data.success === true;
}
