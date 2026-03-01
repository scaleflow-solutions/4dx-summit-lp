import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

// ─── Document-type → cache-tag mapping ─────────────────────────────────────

const TAG_MAP: Record<string, string | ((slug?: string) => string)> = {
  summit: "summit",
  speaker: "speakers",
  agendaItem: "agenda",
  faqEntry: "faq",
  venue: "venue",
  navigation: "navigation",
  footer: "footer",
  page: (slug?: string) => (slug ? `page-${slug}` : "pages"),
};

// ─── POST /api/revalidate ───────────────────────────────────────────────────

export async function POST(req: NextRequest): Promise<NextResponse> {
  // 1. Verify authorization secret
  const authHeader = req.headers.get("authorization");
  const secret = process.env.SANITY_REVALIDATION_SECRET;

  if (!secret || authHeader !== `Bearer ${secret}`) {
    return NextResponse.json(
      { revalidated: false, error: "Invalid token" },
      { status: 401 }
    );
  }

  // 2. Parse webhook payload from Sanity
  let body: { _type?: string; _id?: string; slug?: { current?: string } };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { revalidated: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const docType = body._type;

  if (!docType || !(docType in TAG_MAP)) {
    return NextResponse.json(
      { revalidated: false, error: `Unknown document type: ${docType}` },
      { status: 400 }
    );
  }

  // 3. Determine tag and revalidate
  const tagOrFn = TAG_MAP[docType];
  const tag =
    typeof tagOrFn === "function" ? tagOrFn(body.slug?.current) : tagOrFn;

  // Next.js 16 revalidateTag requires a profile as second arg (CacheLifeConfig)
  revalidateTag(tag, {});

  return NextResponse.json({ revalidated: true, tag });
}
