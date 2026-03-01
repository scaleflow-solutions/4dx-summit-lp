# Quickstart: 4DX Summit Website

**Feature Branch**: `001-summit-website`
**Date**: 2026-03-01

## Prerequisites

- Node.js 20+ (LTS)
- npm or pnpm
- Accounts: Sanity, Airtable, UploadThing, Resend, Cloudflare (Turnstile)

## 1. Clone and Install

```bash
git clone https://github.com/scaleflow-solutions/4dx-summit-lp.git
cd 4dx-summit-lp
npm install
```

## 2. Environment Setup

Copy `.env.example` to `.env.local` and fill in:

```env
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_read_token
SANITY_REVALIDATION_SECRET=your_webhook_secret

# Airtable
AIRTABLE_API_KEY=your_personal_access_token
AIRTABLE_BASE_ID=your_base_id
AIRTABLE_TABLE_NAME=Attendee Submissions

# UploadThing
UPLOADTHING_TOKEN=your_token

# Resend
RESEND_API_KEY=your_api_key

# Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_site_key
TURNSTILE_SECRET_KEY=your_secret_key
```

## 3. Sanity Studio Setup

```bash
# Initialize Sanity Studio (embedded in the Next.js app at /studio)
npx sanity@latest init --env
npx sanity@latest typegen generate
```

## 4. Airtable Setup

1. Create a new Airtable base.
2. Create table "Attendee Submissions" with fields matching the data model:
   - Full Name (Single line text)
   - Email (Email)
   - Phone (Phone number)
   - Company (Single line text)
   - Job Title (Single line text)
   - Attendee Type (Single select: "Local", "Traveler")
   - Airline (Single line text)
   - Flight Number (Single line text)
   - Arrival Date (Date with time)
   - Departure Date (Date with time)
   - Documents (Attachment)
   - Submitted At (Date with time)
   - Confirmation Sent (Checkbox)
   - Status (Single select: "New", "Reviewed", "Accepted", "Rejected")
3. Generate a Personal Access Token with read/write scope on the base.

## 5. Run Development Server

```bash
npm run dev
```

- Website: http://localhost:3000
- Sanity Studio: http://localhost:3000/studio

## 6. Seed Initial Content

In Sanity Studio:
1. Create a Summit document (name, dates, location, hero image).
2. Add at least one Speaker.
3. Add at least one Agenda Item per day.
4. Add a few FAQ entries.
5. Set up Navigation and Footer.

## 7. Test the Application Flow

1. Navigate to `/apply`.
2. Select "Local Attendee" → fill form → submit.
3. Verify record appears in Airtable.
4. Verify confirmation email received.
5. Repeat with "Traveler Attendee" (add flight details + upload a document).

## 8. Deploy

```bash
# Deploy to Vercel
npx vercel
```

Post-deploy:
1. Set all environment variables in Vercel dashboard.
2. Configure Sanity webhook pointing to `https://your-domain.com/api/revalidate`.
3. Update Cloudflare Turnstile with production domain.

## Validation Checklist

- [ ] All pages load content from Sanity CMS
- [ ] Local attendee form submits successfully
- [ ] Traveler attendee form requires flight details
- [ ] File uploads appear as attachments in Airtable
- [ ] Confirmation email is received
- [ ] Turnstile blocks bot submissions
- [ ] CMS edits reflect on site after webhook revalidation
- [ ] Lighthouse mobile score is 90+
