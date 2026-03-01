import { createHash } from "crypto";
import { existsSync, mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import { NextResponse } from "next/server";

const CACHE_DIR = join(process.cwd(), "public", "generated");

function cacheKey(prompt: string) {
  return createHash("md5").update(prompt).digest("hex");
}

// Ensure the cache dir exists once per process lifetime
let cacheDirReady = false;
function ensureCacheDir() {
  if (cacheDirReady) return;
  if (!existsSync(CACHE_DIR)) mkdirSync(CACHE_DIR, { recursive: true });
  cacheDirReady = true;
}

/** Extracts the base64 payload from the first data:image URL found in an array of parts. */
function extractBase64(parts: unknown[]): string | null {
  for (const part of parts) {
    const url: string = (part as Record<string, Record<string, string>>)?.image_url?.url ?? "";
    if (url.startsWith("data:image")) return url.split(",")[1];
  }
  return null;
}

/**
 * Returns a redirect to the static file path /generated/[hash].png.
 * - If the file is already cached: instant redirect, no API call.
 * - If not cached: generates with OpenRouter, saves to public/generated/, then redirects.
 *
 * Using redirects means next/image always receives a clean static URL,
 * so no localPatterns config is required.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const prompt = searchParams.get("prompt");

  if (!prompt) {
    return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
  }

  ensureCacheDir();
  const key = cacheKey(prompt);
  const filePath = join(CACHE_DIR, `${key}.png`);
  const staticUrl = `/generated/${key}.png`;

  // Cached: redirect directly to the static file
  if (existsSync(filePath)) {
    return NextResponse.redirect(new URL(staticUrl, request.url), 302);
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || apiKey === "placeholder") {
    return NextResponse.json({ error: "No API key configured" }, { status: 503 });
  }

  try {
    // google/gemini-3.1-flash-image-preview via OpenRouter chat completions.
    // Image data is returned in message.images[] (OpenRouter custom field).
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://apex-summit.com",
        "X-Title": "Apex Summit",
      },
      body: JSON.stringify({
        model: "google/gemini-3.1-flash-image-preview",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[ai-image] OpenRouter error:", res.status, errText.slice(0, 500));
      return NextResponse.json({ error: "Generation failed" }, { status: 502 });
    }

    const data = await res.json();
    const message = data?.choices?.[0]?.message;

    // Check message.images[] first (OpenRouter custom field), then message.content[]
    const b64 =
      extractBase64(Array.isArray(message?.images) ? message.images : []) ??
      extractBase64(Array.isArray(message?.content) ? message.content : []);

    if (!b64) {
      console.error("[ai-image] No image data in response. Message keys:", Object.keys(message ?? {}));
      return NextResponse.json({ error: "No image data in response" }, { status: 502 });
    }

    writeFileSync(filePath, Buffer.from(b64, "base64"));
    console.log("[ai-image] Saved", `${key}.png`);

    // Redirect to static file now that it's saved
    return NextResponse.redirect(new URL(staticUrl, request.url), 302);
  } catch (err) {
    console.error("[ai-image] Unexpected error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
