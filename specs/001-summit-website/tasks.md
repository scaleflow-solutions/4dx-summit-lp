# Tasks: 4DX Summit Website

**Input**: Design documents from `/specs/001-summit-website/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/api-routes.md, research.md, quickstart.md

**Tests**: Not explicitly requested — test tasks omitted.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, dependencies, configuration

- [X] T001 Initialize Next.js 16 project with TypeScript and App Router in project root
- [X] T002 Install core dependencies: next-sanity, @sanity/client, @portabletext/react, @sanity/image-url, uploadthing, airtable, resend, @marsidev/react-turnstile, zod
- [X] T003 [P] Configure Tailwind CSS v4 with 4DX brand tokens (colors, fonts, spacing) in `src/styles/globals.css`
- [X] T004 [P] Set up self-hosted fonts (Syne, Nunito Sans, Cormorant) in `public/fonts/` and configure in `src/app/layout.tsx`
- [X] T005 [P] Create `.env.example` with all environment variables from contracts/api-routes.md
- [X] T006 [P] Create shared TypeScript types in `src/types/index.ts` based on data-model.md entities
- [X] T007 Configure `next.config.ts` with Sanity image domain, UploadThing config, and any required experimental flags

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T008 Create Sanity project configuration in `sanity.cli.ts` and `src/sanity/sanity.config.ts`
- [X] T009 Create Sanity environment helpers in `src/sanity/lib/env.ts`
- [X] T010 [P] Create Sanity Summit schema (singleton) in `src/sanity/schemas/summit.ts`
- [X] T011 [P] Create Sanity Speaker schema in `src/sanity/schemas/speaker.ts`
- [X] T012 [P] Create Sanity Agenda Item schema in `src/sanity/schemas/agendaItem.ts`
- [X] T013 [P] Create Sanity FAQ Entry schema in `src/sanity/schemas/faqEntry.ts`
- [X] T014 [P] Create Sanity Venue schema in `src/sanity/schemas/venue.ts`
- [X] T015 [P] Create Sanity Page schema (generic) in `src/sanity/schemas/page.ts`
- [X] T016 [P] Create Sanity Navigation schema in `src/sanity/schemas/navigation.ts`
- [X] T017 [P] Create Sanity Footer schema in `src/sanity/schemas/footer.ts`
- [X] T018 Register all schemas in `src/sanity/schemas/index.ts`
- [X] T019 Create Sanity client configuration in `src/lib/sanity/client.ts` (useCdn: false for ISR)
- [X] T020 [P] Create Sanity image URL builder in `src/lib/sanity/image.ts`
- [X] T021 Create GROQ queries for all content types in `src/lib/sanity/queries.ts`
- [X] T022 [P] Create reusable Button component in `src/components/ui/Button.tsx`
- [X] T023 [P] Create reusable Input component in `src/components/ui/Input.tsx`
- [X] T024 [P] Create reusable Select component in `src/components/ui/Select.tsx`
- [X] T025 [P] Create reusable SectionHeader component in `src/components/ui/SectionHeader.tsx`
- [X] T026 Create Navbar component with CMS-driven navigation in `src/components/layout/Navbar.tsx`
- [X] T027 [P] Create MobileMenu component in `src/components/layout/MobileMenu.tsx`
- [X] T028 Create Footer component with CMS-driven content in `src/components/layout/Footer.tsx`
- [X] T029 Create root layout with Navbar, Footer, fonts, and metadata in `src/app/layout.tsx`

**Checkpoint**: Foundation ready — Sanity schemas defined, client configured, layout components built. User story implementation can begin.

---

## Phase 3: User Story 1 — Summit Information Browsing (Priority: P1) 🎯 MVP

**Goal**: Visitors can browse all summit pages with CMS-driven content, 4DX light-mode branding, and full responsiveness.

**Independent Test**: Navigate all pages, verify content loads from Sanity, confirm responsive design on mobile, verify correct branding.

### Implementation for User Story 1

- [X] T030 [P] [US1] Create Hero component in `src/components/home/Hero.tsx` with summit name, date, location, CTA, hero image from Sanity
- [X] T031 [P] [US1] Create OverviewSection component in `src/components/home/OverviewSection.tsx` with summit description from Sanity
- [X] T032 [US1] Create Home page in `src/app/page.tsx` with Hero + OverviewSection, `generateMetadata()`, and JSON-LD Event schema
- [X] T033 [US1] Create About page in `src/app/about/page.tsx` fetching from Sanity Page schema with `generateMetadata()`
- [X] T034 [P] [US1] Create SpeakerCard component in `src/components/speakers/SpeakerCard.tsx`
- [X] T035 [US1] Create SpeakerGrid component in `src/components/speakers/SpeakerGrid.tsx`
- [X] T036 [US1] Create Speakers page in `src/app/speakers/page.tsx` with `generateMetadata()` and JSON-LD Person schema
- [X] T037 [P] [US1] Create AgendaItem component in `src/components/agenda/AgendaItem.tsx`
- [X] T038 [US1] Create AgendaDayTabs component in `src/components/agenda/AgendaDayTabs.tsx` for multi-day tab switching
- [X] T039 [US1] Create Agenda page in `src/app/agenda/page.tsx` with `generateMetadata()` and JSON-LD Schedule schema
- [X] T040 [P] [US1] Create VenueDetails component in `src/components/venue/VenueDetails.tsx` with map embed, photos, directions
- [X] T041 [US1] Create Venue page in `src/app/venue/page.tsx` with `generateMetadata()`
- [X] T042 [P] [US1] Create FaqAccordion component in `src/components/faq/FaqAccordion.tsx`
- [X] T043 [US1] Create FAQ page in `src/app/faq/page.tsx` with `generateMetadata()`

**Checkpoint**: All 7 pages render CMS content with correct branding. MVP is browsable.

---

## Phase 4: User Story 2 — Local Attendee Application (Priority: P2)

**Goal**: Local attendees can submit an application form. Submissions stored in Airtable with confirmation email.

**Independent Test**: Fill the local attendee form end-to-end, verify confirmation message, check Airtable record with all fields.

### Implementation for User Story 2

- [X] T044 [P] [US2] Create Zod validation schemas for application form in `src/lib/validations/application.ts`
- [X] T045 [P] [US2] Create Airtable client for record creation in `src/lib/airtable/client.ts`
- [X] T046 [P] [US2] Create Resend email client in `src/lib/resend/client.ts`
- [X] T047 [P] [US2] Create Turnstile verification helper in `src/lib/turnstile/verify.ts`
- [X] T048 [P] [US2] Create AttendeeTypeSelector component in `src/components/apply/AttendeeTypeSelector.tsx`
- [X] T049 [P] [US2] Create LocalFields component in `src/components/apply/LocalFields.tsx`
- [X] T050 [P] [US2] Create ConfirmationMessage component in `src/components/apply/ConfirmationMessage.tsx`
- [X] T051 [US2] Create ApplicationForm component (local path) in `src/components/apply/ApplicationForm.tsx` with Turnstile widget
- [X] T052 [US2] Create submitApplication Server Action (local path) in `src/actions/submitApplication.ts` — validate, check duplicate email, create Airtable record, send email
- [X] T053 [US2] Create Apply page in `src/app/apply/page.tsx` with `generateMetadata()` and registrationOpen check from Summit singleton

**Checkpoint**: Local attendee form submits successfully, record appears in Airtable, confirmation email received.

---

## Phase 5: User Story 3 — Traveler Attendee Application (Priority: P3)

**Goal**: Traveler attendees can submit with flight details and document uploads. Files stored via UploadThing, attached to Airtable record.

**Independent Test**: Fill traveler form with flight details, upload documents, verify Airtable record includes flight fields and file attachments.

**Dependencies**: Builds on Phase 4 (US2) ApplicationForm and submitApplication — extends them with traveler-specific fields.

### Implementation for User Story 3

- [X] T054 [P] [US3] Create UploadThing file router in `src/lib/uploadthing/core.ts` with applicationDocuments config (10MB, PDF/JPG/PNG, max 5 files)
- [X] T055 [US3] Create UploadThing API route in `src/app/api/uploadthing/route.ts`
- [X] T056 [P] [US3] Create DateTimePicker component in `src/components/ui/DateTimePicker.tsx`
- [X] T057 [P] [US3] Create FileUpload component in `src/components/apply/FileUpload.tsx` using UploadThing
- [X] T058 [US3] Create TravelerFields component in `src/components/apply/TravelerFields.tsx` with flight fields + file upload
- [X] T059 [US3] Extend ApplicationForm in `src/components/apply/ApplicationForm.tsx` to conditionally render TravelerFields, preserve data on type switch
- [X] T060 [US3] Extend submitApplication Server Action in `src/actions/submitApplication.ts` to handle traveler fields, upload files to UploadThing, attach CDN URLs to Airtable
- [X] T061 [US3] Update Zod validation in `src/lib/validations/application.ts` to require traveler fields conditionally

**Checkpoint**: Both local and traveler forms work end-to-end. Traveler submissions include flight details and downloadable file attachments in Airtable.

---

## Phase 6: User Story 4 — CMS Content Management (Priority: P4)

**Goal**: Client can manage all content via embedded Sanity Studio. CMS changes revalidate the live site automatically.

**Independent Test**: Log into Sanity Studio, edit a speaker, verify change appears on site within 5 minutes.

### Implementation for User Story 4

- [X] T062 [US4] Set up embedded Sanity Studio at `src/app/studio/[[...tool]]/page.tsx`
- [X] T063 [US4] Create revalidation webhook API route in `src/app/api/revalidate/route.ts` with tag-based invalidation per document type
- [X] T064 [US4] Add `revalidateTag()` calls to all GROQ queries in `src/lib/sanity/queries.ts` using `next.tags` option
- [X] T065 [US4] Configure Sanity Studio with custom desk structure for intuitive content editing in `src/sanity/sanity.config.ts`

**Checkpoint**: Client can create/edit/delete speakers, agenda items, FAQ, venue, hero content via Studio. Changes appear on site after webhook fires.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: SEO hardening, performance optimization, cross-browser testing

- [X] T066 [P] Add JSON-LD structured data for Event on home page in `src/app/page.tsx`
- [X] T067 [P] Add JSON-LD structured data for speakers on speakers page in `src/app/speakers/page.tsx`
- [X] T068 [P] Add JSON-LD structured data for schedule on agenda page in `src/app/agenda/page.tsx`
- [X] T069 Optimize images: configure next/image sizes, add blur placeholders for Sanity images
- [X] T070 Add loading states and error boundaries for CMS-dependent sections
- [ ] T071 Ensure all pages pass Lighthouse 90+ mobile score — audit and fix issues
- [ ] T072 Cross-browser testing: Chrome, Safari, Firefox, Edge on desktop and mobile
- [ ] T073 Verify responsive design on mobile, tablet, and desktop breakpoints
- [ ] T074 Run quickstart.md validation checklist end-to-end

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Phase 2 — can start immediately after
- **US2 (Phase 4)**: Depends on Phase 2 — can start in parallel with US1
- **US3 (Phase 5)**: Depends on Phase 4 (US2) — extends the application form
- **US4 (Phase 6)**: Depends on Phase 2 — can start in parallel with US1/US2
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: Independent — only needs foundational Sanity schemas + layout
- **US2 (P2)**: Independent — adds form infrastructure (Airtable, Resend, Turnstile)
- **US3 (P3)**: Depends on US2 — extends ApplicationForm with traveler fields + UploadThing
- **US4 (P4)**: Independent — adds Studio + webhooks (can run in parallel with US1/US2)

### Within Each User Story

- Components before pages
- Library clients before server actions
- Validation schemas before form components
- Core implementation before integration

### Parallel Opportunities

- T003, T004, T005, T006 (Phase 1 config tasks)
- T010–T017 (all Sanity schemas)
- T022–T025 (all UI components)
- T030, T031, T034, T037, T040, T042 (leaf components across US1)
- T044–T050 (US2 library clients + leaf components)
- T054, T056, T057 (US3 independent tasks)
- T066–T068 (JSON-LD additions in Polish)
- US1 and US2 can run in parallel after Phase 2
- US4 can run in parallel with US1/US2/US3

---

## Parallel Example: Phase 2 — Sanity Schemas

```bash
# All schemas are independent files — launch in parallel:
Task: "Create Sanity Summit schema in src/sanity/schemas/summit.ts"
Task: "Create Sanity Speaker schema in src/sanity/schemas/speaker.ts"
Task: "Create Sanity Agenda Item schema in src/sanity/schemas/agendaItem.ts"
Task: "Create Sanity FAQ Entry schema in src/sanity/schemas/faqEntry.ts"
Task: "Create Sanity Venue schema in src/sanity/schemas/venue.ts"
Task: "Create Sanity Page schema in src/sanity/schemas/page.ts"
Task: "Create Sanity Navigation schema in src/sanity/schemas/navigation.ts"
Task: "Create Sanity Footer schema in src/sanity/schemas/footer.ts"
```

## Parallel Example: User Story 1 — Leaf Components

```bash
# These components are self-contained — launch in parallel:
Task: "Create Hero component in src/components/home/Hero.tsx"
Task: "Create SpeakerCard component in src/components/speakers/SpeakerCard.tsx"
Task: "Create AgendaItem component in src/components/agenda/AgendaItem.tsx"
Task: "Create VenueDetails component in src/components/venue/VenueDetails.tsx"
Task: "Create FaqAccordion component in src/components/faq/FaqAccordion.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 — Summit browsing pages
4. **STOP and VALIDATE**: All 7 pages render CMS content, responsive, branded
5. Deploy to Vercel preview

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 → 7 browsable pages → Deploy (MVP!)
3. Add US2 → Local attendee form works → Deploy
4. Add US3 → Traveler form with uploads works → Deploy
5. Add US4 → Client can manage content via Studio → Deploy
6. Polish → SEO, performance, cross-browser → Deploy (Production!)

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (pages)
   - Developer B: User Story 2 (local form) + User Story 3 (traveler form)
   - Developer C: User Story 4 (CMS Studio + webhooks)
3. All converge for Polish phase

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable (except US3 depends on US2)
- Constitution requires: `generateMetadata()` on EVERY page, JSON-LD on event/speakers/schedule, one commit per task
- Use `frontend-design` skill when building UI components (as specified by user)
- Total tasks: 74
