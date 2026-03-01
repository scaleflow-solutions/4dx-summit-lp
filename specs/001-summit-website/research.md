# Research: 4DX Summit Website

**Feature Branch**: `001-summit-website`
**Date**: 2026-03-01

## 1. Framework: Next.js 16

**Decision**: Next.js 16.1 with App Router
**Rationale**: Latest stable release (Feb 2026). App Router is the standard for new projects. Tag-based ISR with `revalidateTag()` is ideal for CMS-driven content — Sanity webhooks trigger instant cache invalidation without full rebuilds.
**Alternatives considered**:
- Astro: Better for pure static sites but weaker ecosystem for form handling and server actions.
- Remix: Strong server-first model but smaller ecosystem for CMS integrations.

**Key notes**:
- `params`, `searchParams`, `headers`, `cookies` are now async promises (breaking change from v15).
- Use `cacheLife` profiles ('max', 'hours', 'days') instead of integer revalidation values.
- Background revalidation is default (stale-while-revalidate pattern).

## 2. CMS: Sanity

**Decision**: Sanity with `next-sanity` toolkit + `@sanity/client`
**Rationale**: Headless CMS with excellent Next.js integration. GROQ queries for precise data fetching. Real-time content lake. Sanity Studio provides a visual editing experience for non-technical users (embedded or standalone).
**Alternatives considered**:
- Contentful: More expensive at scale, less flexible query language.
- Strapi: Self-hosted adds maintenance burden, contradicts "no technical person" handoff goal.

**Key configuration**:
- Set `useCdn: false` when using ISR (CDN and ISR cache conflict).
- Pin API version (e.g., `2024-05-01`).
- Use `defineQuery()` for automatic TypeScript type inference.
- Run `npx sanity@latest typegen generate` for schema/query types.
- Webhook-triggered revalidation: Sanity publish → webhook → Next.js API route → `revalidateTag()`.

**Additional packages**: `@portabletext/react`, `@sanity/image-url`

## 3. Form Submissions: Airtable

**Decision**: Airtable API for storing submissions with file attachments
**Rationale**: Non-technical organizers see submissions as spreadsheet rows with inline file attachments. No separate file management needed. API supports programmatic record creation.
**Alternatives considered**:
- Google Sheets + Drive: No native file attachment support — fragmented organizer experience.
- Notion: API is slower and attachment handling is less reliable.

**Key constraints**:
- Rate limit: 5 requests/second per base.
- File attachment approach: Upload files to UploadThing first, then pass permanent CDN URLs to Airtable's attachment field. Airtable accepts URLs for attachments.
- Max attachment size: 5GB per file (our limit is 10MB, well within bounds).

## 4. File Uploads: UploadThing

**Decision**: UploadThing for file storage and CDN delivery
**Rationale**: Platform-agnostic (works if client moves off Vercel), built-in file type/size validation, permanent CDN URLs, full TypeScript support. Files are stored and served from CDN — URLs are stable and can be stored in Airtable.
**Alternatives considered**:
- Vercel Blob: Vercel-only, less portable for client handoff.
- Direct Base64 to Airtable: Works for small files but adds latency and memory usage for larger uploads.
- Cloudinary: Overkill for document uploads (designed for image/video transformation).

**Upload flow**:
1. Client submits form with file(s).
2. Server action validates file type/size.
3. File uploaded to UploadThing → permanent CDN URL returned.
4. CDN URL stored in Airtable attachment field alongside form data.

## 5. Transactional Email: Resend

**Decision**: Resend with Server Actions
**Rationale**: Modern transactional email service. Free tier (3,000 emails/month). Clean API. Server Actions keep API key server-side. Compatible with React Email for templated emails.
**Alternatives considered**:
- SendGrid: Heavier setup, more complex dashboard.
- Postmark: Excellent deliverability but more expensive.

**Implementation**: Use `'use server'` directive in Server Action → call `resend.emails.send()` directly. No API route needed.

## 6. Spam Protection: Cloudflare Turnstile

**Decision**: Cloudflare Turnstile (invisible mode)
**Rationale**: Free with unlimited volume. No data harvesting. Better UX than reCAPTCHA (invisible when possible). Privacy-friendly.
**Alternatives considered**:
- Google reCAPTCHA v3: Privacy concerns, Google data collection.
- hCaptcha: More intrusive UX.

**Implementation**:
- Client: Embed Turnstile widget in form → auto-generates `cf-turnstile-response` hidden field.
- Server: POST to `https://challenges.cloudflare.com/turnstile/v0/siteverify` with secret key + response token.
- Tokens expire after 300 seconds. Each token validates once.

## 7. Styling

**Decision**: Tailwind CSS v4 with custom design tokens from 4DX brand identity
**Rationale**: Industry standard for Next.js projects. Utility-first approach accelerates development. Custom theme tokens map directly to 4DX brand colors/typography. The `frontend-design` skill will be used for building UI components.
**Alternatives considered**:
- CSS Modules: More boilerplate, harder to maintain brand consistency.
- Styled Components: SSR complexity with App Router.

**Brand tokens (light mode adaptation)**:
- Backgrounds: ivory (#F6F4EF), white (#FFFFFF)
- Text: obsidian (#0A0A0A), ink (#111111), graphite (#3D3D3D)
- Accent: gold (#C9963A), gold-light (#E8C97A), gold-dark (#8A6420)
- Fonts: Syne (display), Nunito Sans (body), Cormorant (serif accent)

## 8. Deployment

**Decision**: Vercel (default for Next.js)
**Rationale**: Zero-config deployment for Next.js. Built-in preview deployments. ISR support out of the box. Automatic HTTPS. Easy environment variable management.
**Note**: UploadThing was chosen over Vercel Blob specifically so the client can migrate to another host if needed without losing file upload functionality.
