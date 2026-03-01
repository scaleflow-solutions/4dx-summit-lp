# Implementation Plan: 4DX Summit Website

**Branch**: `001-summit-website` | **Date**: 2026-03-01 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-summit-website/spec.md`

## Summary

Build a multi-page summit marketing website for 4DX using Next.js 16 (App Router) with Sanity CMS for all content management, a dual-path attendee application form (local/traveler), file uploads via UploadThing stored as Airtable attachments, Cloudflare Turnstile spam protection, and Resend transactional emails. The site uses the 4DX brand identity adapted to a light color scheme. The client must be able to manage all content post-handoff without developer involvement.

## Technical Context

**Language/Version**: TypeScript 5.x / Node.js 20+ LTS
**Framework**: Next.js 16.1 (App Router, React 19)
**Primary Dependencies**: next-sanity, @sanity/client, @portabletext/react, @sanity/image-url, uploadthing, airtable, resend, @marsidev/react-turnstile, tailwindcss v4
**Storage**: Sanity Content Lake (CMS content), Airtable (form submissions), UploadThing (file storage/CDN)
**Testing**: Vitest + React Testing Library
**Target Platform**: Vercel (Web, SSR/ISR)
**Project Type**: Multi-page marketing web application with server-side form processing
**Performance Goals**: Lighthouse 90+ mobile, hero visible < 2s on 4G
**Constraints**: All content CMS-editable, no developer dependency post-handoff, file uploads ≤ 10MB
**Scale/Scope**: ~7 pages, 1 form with 2 paths, ~500-1000 expected attendee submissions

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
| --------- | ------ | ----- |
| I. The Next.js Way | PASS | App Router, Server Components default, ISR via `revalidateTag()` |
| II. Max Performance & Visual Impact | PASS | SSG/ISR favored, Lighthouse 90+ target, 4DX brand in light mode |
| III. Component-Driven Architecture (NON-NEGOTIABLE) | PASS | Every section (Hero, Speakers, Agenda, etc.) is a self-contained component — see project structure |
| IV. Multipage Landing Page Structure | PASS | Dedicated pages: `/`, `/about`, `/speakers`, `/agenda`, `/venue`, `/faq`, `/apply` |
| V. SEO & Metadata (NON-NEGOTIABLE) | PASS | Every page MUST export `generateMetadata()` with OG/Twitter cards. JSON-LD for event, speakers, schedule |
| VI. Frontend Design Quality (NON-NEGOTIABLE) | PASS | `frontend-design` skill used for all UI. GSAP + Framer Motion for animations. 4DX brand applied |
| VII. Mobile-First Responsive Design (NON-NEGOTIABLE) | PASS | FR-008 requires full responsiveness. All components designed mobile-first. SC-007 requires cross-browser mobile verification |
| VIII. Task-Based Commit Strategy (NON-NEGOTIABLE) | PASS | Each task (T001, T002, etc.) gets its own commit. Commit template will be followed |

**Note on Principle IV**: The constitution lists `/sponsors` and `/register`; our spec uses `/faq`, `/about`, and `/apply` instead. This is an additive difference aligned with the spec's requirements — the principle's intent (distinct pages with clear purpose) is satisfied. Sponsors page can be added via CMS if needed later.

## Project Structure

### Documentation (this feature)

```text
specs/001-summit-website/
├── plan.md              # This file
├── research.md          # Phase 0 output — technology decisions
├── data-model.md        # Phase 1 output — Sanity schemas + Airtable schema
├── quickstart.md        # Phase 1 output — setup guide
├── contracts/
│   └── api-routes.md    # Phase 1 output — server actions + API routes
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx                  # Root layout (nav + footer from Sanity)
│   ├── page.tsx                    # Home page (hero + overview)
│   ├── about/
│   │   └── page.tsx                # About page
│   ├── agenda/
│   │   └── page.tsx                # Agenda page (multi-day, single track)
│   ├── speakers/
│   │   └── page.tsx                # Speakers page
│   ├── venue/
│   │   └── page.tsx                # Venue page
│   ├── faq/
│   │   └── page.tsx                # FAQ page
│   ├── apply/
│   │   └── page.tsx                # Application form page
│   ├── studio/
│   │   └── [[...tool]]/
│   │       └── page.tsx            # Embedded Sanity Studio
│   └── api/
│       ├── revalidate/
│       │   └── route.ts            # Sanity webhook revalidation
│       └── uploadthing/
│           └── route.ts            # UploadThing file upload endpoint
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileMenu.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   └── OverviewSection.tsx
│   ├── agenda/
│   │   ├── AgendaDayTabs.tsx
│   │   └── AgendaItem.tsx
│   ├── speakers/
│   │   ├── SpeakerGrid.tsx
│   │   └── SpeakerCard.tsx
│   ├── venue/
│   │   └── VenueDetails.tsx
│   ├── faq/
│   │   └── FaqAccordion.tsx
│   ├── apply/
│   │   ├── ApplicationForm.tsx
│   │   ├── AttendeeTypeSelector.tsx
│   │   ├── LocalFields.tsx
│   │   ├── TravelerFields.tsx
│   │   ├── FileUpload.tsx
│   │   └── ConfirmationMessage.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── DateTimePicker.tsx
│       └── SectionHeader.tsx
├── lib/
│   ├── sanity/
│   │   ├── client.ts               # Sanity client configuration
│   │   ├── queries.ts              # GROQ queries
│   │   └── image.ts                # Image URL builder
│   ├── airtable/
│   │   └── client.ts               # Airtable record creation
│   ├── uploadthing/
│   │   └── core.ts                 # UploadThing file router
│   ├── resend/
│   │   └── client.ts               # Resend email sending
│   ├── turnstile/
│   │   └── verify.ts               # Turnstile token verification
│   └── validations/
│       └── application.ts          # Zod schemas for form validation
├── actions/
│   └── submitApplication.ts        # Server Action for form submission
├── sanity/
│   ├── sanity.config.ts            # Sanity Studio configuration
│   ├── schemas/
│   │   ├── index.ts
│   │   ├── summit.ts
│   │   ├── speaker.ts
│   │   ├── agendaItem.ts
│   │   ├── faqEntry.ts
│   │   ├── venue.ts
│   │   ├── page.ts
│   │   ├── navigation.ts
│   │   └── footer.ts
│   └── lib/
│       └── env.ts                  # Sanity env helpers
├── styles/
│   └── globals.css                 # Tailwind imports + 4DX brand tokens
└── types/
    └── index.ts                    # Shared TypeScript types

public/
├── fonts/                          # Self-hosted fonts (Syne, Nunito Sans, Cormorant)
└── images/                         # Static assets (fallback/placeholder images)

sanity.cli.ts                       # Sanity CLI config
tailwind.config.ts                  # Tailwind config with 4DX brand tokens
next.config.ts                      # Next.js configuration
.env.example                        # Environment variable template
```

**Structure Decision**: Single Next.js application with embedded Sanity Studio at `/studio`. No separate backend — all server logic uses Next.js Server Actions and API Routes. This minimizes infrastructure and simplifies client handoff (one deployable unit).

## Complexity Tracking

No constitution violations to justify. Architecture is intentionally simple:
- Single deployable Next.js app
- External managed services only (Sanity, Airtable, UploadThing, Resend, Turnstile)
- No custom backend, no database to manage
- Client manages content via Sanity Studio and views submissions in Airtable
