# Feature Specification: 4DX Summit Website

**Feature Branch**: `001-summit-website`
**Created**: 2026-03-01
**Status**: Draft
**Input**: User description: "Build a summit website for 4DX with dual attendee types (travelers/locals), Sanity CMS content management, Airtable form submission storage, and Next.js 16+ frontend using 4DX brand identity in light mode."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Summit Information Browsing (Priority: P1)

A visitor lands on the summit website and can browse all essential summit information: event overview, agenda/schedule, speakers, venue details, and general information. The site follows the 4DX brand identity adapted to a light color scheme. All page content is editable by a non-technical person through a content management system without developer assistance.

**Why this priority**: The marketing site is the foundation — without it, there is nothing to drive attendees to register. It must look polished, be on-brand, and be independently updatable by the client.

**Independent Test**: Can be fully tested by navigating through all pages, verifying content loads from the CMS, and confirming a non-technical user can update text/images and see changes reflected on the live site.

**Acceptance Scenarios**:

1. **Given** a visitor on any device, **When** they open the summit website, **Then** they see a hero section with summit name, date, location, and a clear call-to-action to apply/register.
2. **Given** a visitor browsing the site, **When** they navigate between sections (About, Agenda, Speakers, Venue, FAQ), **Then** each section loads with content from the CMS and renders according to the 4DX light-mode brand identity.
3. **Given** a non-technical client with CMS access, **When** they update any text, image, or schedule item, **Then** the change appears on the live website without requiring a developer.
4. **Given** a visitor on a mobile device, **When** they browse the site, **Then** all sections are fully responsive and usable.

---

### User Story 2 - Local Attendee Application (Priority: P2)

A local attendee (someone who does not need to fly to the summit) visits the site and applies to attend. They fill out a registration form with their personal details and submit. Their submission data (including any uploaded documents) is stored and accessible in a non-technical tool (spreadsheet/database) by the event organizers. No flight information or travel documents are required.

**Why this priority**: Registration is the core conversion action. Local attendees have a simpler flow, making this the baseline registration experience to build first.

**Independent Test**: Can be tested by completing the local attendee form end-to-end, verifying submission confirmation, and checking that the record appears in the organizer's data tool with all fields and any uploaded attachments accessible.

**Acceptance Scenarios**:

1. **Given** a visitor who selects "Local Attendee" on the application page, **When** the form loads, **Then** they see fields for: full name, email, phone number, company/organization, job title, and an optional document upload (e.g., ID or invitation letter).
2. **Given** a local attendee filling the form, **When** they do NOT see any flight or travel fields, **Then** the form only shows fields relevant to local attendees.
3. **Given** a completed local attendee form, **When** they submit, **Then** they receive an on-screen confirmation message and a confirmation email.
4. **Given** a new local attendee submission, **When** the organizer opens their data management tool, **Then** they see the attendee's full record with all fields and any uploaded file accessible as an attachment on that row.

---

### User Story 3 - Traveler Attendee Application (Priority: P3)

A traveler attendee (someone flying in for the summit) visits the site and applies to attend. In addition to the standard personal details, they must provide flight information (airline, flight number, arrival date/time, departure date/time) and upload supporting travel documents (e.g., passport copy, visa, flight ticket). Their full submission including attachments is stored and accessible to organizers.

**Why this priority**: Traveler registration adds complexity on top of the local flow — flight details, additional document uploads, and more validation. Building it after the local flow ensures the base is solid.

**Independent Test**: Can be tested by completing the traveler form end-to-end with flight details and document uploads, verifying the submission appears in the organizer's data tool with all traveler-specific fields and file attachments.

**Acceptance Scenarios**:

1. **Given** a visitor who selects "Traveler Attendee" on the application page, **When** the form loads, **Then** they see all local attendee fields PLUS: airline name, flight number, arrival date and time, departure date and time, and a required document upload section for travel documents.
2. **Given** a traveler filling the form, **When** they attempt to submit without providing flight details, **Then** the form shows validation errors requiring flight information.
3. **Given** a traveler with multiple documents, **When** they upload files (passport copy, visa, flight ticket), **Then** each file is accepted (up to 10MB per file, common formats: PDF, JPG, PNG) and attached to their record.
4. **Given** a new traveler submission, **When** the organizer opens their data management tool, **Then** they see the full record including flight details and all uploaded documents as downloadable attachments.

---

### User Story 4 - CMS Content Management (Priority: P4)

The client (event organizer) manages all website content through a visual content management system. They can add/edit/remove speakers, update the agenda, change hero text and images, manage FAQ entries, and update venue information — all without developer involvement.

**Why this priority**: Long-term client independence is critical for handoff. This ensures the website remains maintainable post-launch.

**Independent Test**: Can be tested by having a non-technical user log into the CMS, make changes to every content type (speakers, agenda items, FAQ, hero content), and verifying each change appears on the live site.

**Acceptance Scenarios**:

1. **Given** a client logged into the CMS, **When** they add a new speaker with name, photo, bio, and talk title, **Then** the speaker appears on the website speakers section.
2. **Given** a client logged into the CMS, **When** they reorder agenda items or change session times, **Then** the updated schedule appears on the website.
3. **Given** a client logged into the CMS, **When** they update the hero section text, banner image, or summit date, **Then** the homepage reflects the changes.
4. **Given** a client logged into the CMS, **When** they add or edit an FAQ entry, **Then** the FAQ section updates accordingly.

---

### Edge Cases

- What happens when a user starts as "Local" and wants to switch to "Traveler" mid-form? The form MUST allow switching attendee type without losing already-entered data.
- What happens when a file upload fails mid-submission? The system MUST retain the form data and allow the user to retry the upload without re-entering all fields.
- What happens when the CMS is unreachable? The website MUST display cached/pre-rendered content and not show a blank page.
- What happens when the data management tool (Airtable) is temporarily unavailable? The system MUST queue the submission and retry, confirming to the user that their application was received.
- What happens when a traveler submits a file larger than 10MB? The system MUST display a clear error message before upload stating the size limit.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The website MUST be a multi-page site with dedicated pages for: Home (hero + overview), About, Agenda/Schedule, Speakers, Venue, FAQ, and Apply/Register, connected by a shared navigation header and footer.
- **FR-002**: All website content MUST be managed through Sanity CMS, allowing non-technical users to update text, images, schedules, speakers, and FAQ without developer involvement.
- **FR-003**: The application form MUST present two distinct attendee paths: "Local Attendee" and "Traveler Attendee," determined by user selection at the start of the form.
- **FR-004**: The Local Attendee form MUST collect: full name, email, phone, company/organization, job title, and optional document upload.
- **FR-005**: The Traveler Attendee form MUST collect all Local Attendee fields PLUS: airline name, flight number, arrival date/time, departure date/time, and required travel document uploads.
- **FR-006**: All form submissions (including uploaded files as row-level attachments) MUST be stored in Airtable, accessible to non-technical event organizers.
- **FR-007**: The system MUST send a confirmation email to the attendee upon successful form submission.
- **FR-008**: The website MUST be fully responsive across desktop, tablet, and mobile devices.
- **FR-009**: The website MUST follow the 4DX brand identity adapted to a light color scheme (ivory/white backgrounds, dark text, gold accents).
- **FR-010**: The website MUST support file uploads up to 10MB per file in formats: PDF, JPG, PNG.
- **FR-013**: The application form MUST be protected by invisible CAPTCHA (Cloudflare Turnstile) to prevent automated spam submissions.
- **FR-011**: The website MUST be built with static site generation / incremental static regeneration to ensure fast page loads and SEO optimization.
- **FR-012**: The summit name, logo, and key branding elements MUST be configurable through the CMS so they can be changed without code modifications.

### Key Entities

- **Summit**: The central event entity — name, date(s), location, description, hero image, tagline. Managed in CMS.
- **Speaker**: A summit presenter — name, photo, bio, job title, company, talk title, session time. Managed in CMS.
- **Agenda Item**: A scheduled session — title, description, day, time slot, speaker(s). Single-track format (one session at a time). Multi-day summit with agenda organized by day. Managed in CMS.
- **Attendee Submission**: A form submission — personal details, attendee type (local/traveler), flight details (if traveler), uploaded documents, submission timestamp, confirmation status.
- **FAQ Entry**: A question-answer pair — question, answer, display order. Managed in CMS.
- **Venue**: Location details — name, address, map embed, directions, photos. Managed in CMS.

## Clarifications

### Session 2026-03-01

- Q: Single-page or multi-page site architecture? → A: Multi-page — each section (About, Agenda, Speakers, Venue, FAQ) is its own page with shared navigation, plus a dedicated `/apply` page for the registration form.
- Q: Summit agenda structure (days/tracks)? → A: Multi-day, single track — one session at a time, organized by day.
- Q: How should the public form be protected from spam? → A: CAPTCHA protection using Cloudflare Turnstile (invisible, privacy-friendly).
- Q: Which transactional email provider for confirmation emails? → A: Resend (modern, free tier of 3,000 emails/month, simple dashboard).

## Assumptions

- **Light mode adaptation**: The 4DX brand identity (dark mode by default) will be adapted to light mode using ivory (#F6F4EF) and white (#FFFFFF) as primary backgrounds, obsidian (#0A0A0A) and ink (#111111) as primary text colors, and gold (#C9963A) retained as the accent color.
- **Fonts**: Syne (display headings), Nunito Sans (body text), Cormorant (serif accents) from the 4DX brand identity will be used as-is.
- **Airtable for submissions**: Airtable is used as the non-technical data tool because it natively supports file attachments on rows, has a spreadsheet-like interface familiar to non-technical users, and offers an API for programmatic record creation. This is preferable to Google Sheets, which does not natively support file attachments on cells — files would need to be stored separately (Google Drive) with links, creating a fragmented experience for the organizer. Airtable keeps everything in one place.
- **No authentication for attendees**: The application form is publicly accessible; no user account or login is required to submit.
- **No payment processing**: The summit application is free; no checkout or payment flow is needed.
- **Confirmation email**: A simple transactional email sent via Resend confirming receipt of the application. Resend provides a free tier of 3,000 emails/month and a monitoring dashboard. Full email template customization is out of scope for this spec.
- **Summit branding placeholder**: The current 4DX name and logo are placeholders. The CMS MUST allow the client to change the summit name and upload a new logo without code changes.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can understand the summit purpose and navigate to the application form within 30 seconds.
- **SC-002**: A local attendee can complete and submit the application form in under 3 minutes.
- **SC-003**: A traveler attendee can complete and submit the application form (including file uploads) in under 5 minutes.
- **SC-004**: A non-technical client can update any content section (speakers, agenda, hero, FAQ) and see changes live within 5 minutes.
- **SC-005**: All pages achieve a Lighthouse performance score of 90+ on mobile.
- **SC-006**: 100% of form submissions appear in the organizer's Airtable base with all fields and file attachments intact.
- **SC-007**: The website renders correctly across Chrome, Safari, Firefox, and Edge on both desktop and mobile.
- **SC-008**: The website loads initial content (hero section visible) within 2 seconds on a standard 4G connection.
