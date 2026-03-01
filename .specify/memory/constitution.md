# Constitution

## Core Principles

### I. The Next.js Way

Every feature is implemented following idiomatic Next.js 16+ approaches using the App Router
(<https://nextjs.org/docs>). All routing, data fetching, rendering strategies, and API patterns
must align with Next.js conventions. Server Components are the default; Client Components are
used only when necessary (interactivity, browser APIs, hooks).

### II. Maximum Performance and Visual Impact

Our development process must be relentlessly focused on performance and conversion-driven design.
We prioritize solutions that minimize Time to First Byte (TTFB), maximize Lighthouse scores,
and deliver a stunning first impression. We favor static generation (SSG) and Incremental Static
Regeneration (ISR) over server-side rendering where possible. Every page must feel fast, polished,
and worthy of a premier tech summit.

### III. Component-Driven Architecture (NON-NEGOTIABLE)

All UI is built as composable, reusable components. Each section of a landing page (Hero,
Speakers, Schedule, Sponsors, CTA, Footer, etc.) is its own self-contained component.
No logic or markup is duplicated across pages. No exceptions.

### IV. Multipage Landing Page Structure

The site is structured as distinct, linked landing pages — not a single-page scroll app.
Each page has a clear purpose and conversion goal:

- `/` — Main hero & event overview
- `/speakers` — Speaker lineup & bios
- `/agenda` — Agenda & session tracks
- `/venue` — Location, travel & accommodation
- `/faq` — Frequently asked questions
- `/about` — About the summit
- `/apply` — Attendee application form

Each page must be independently shareable, SEO-optimized, and have a clear primary CTA.

### V. SEO & Metadata (NON-NEGOTIABLE)

Every page must export a fully configured `generateMetadata()` function with unique title,
description, Open Graph image, and Twitter card data. Structured data (JSON-LD) is required
for the event, speakers, and schedule pages. No page ships without complete metadata.

### VI. Brand Identity & Light Mode Adaptation (NON-NEGOTIABLE)

All UI MUST faithfully implement the 4DX brand identity (reference: `4DX_Brand_Identity.html`)
adapted to a light color scheme. Specific rules:

- **Backgrounds**: Ivory (`#F6F4EF`) and White (`#FFFFFF`) as primary surfaces — never dark.
- **Text**: Obsidian (`#0A0A0A`) and Ink (`#111111`) for all body and heading text.
- **Accent**: Gold (`#C9963A`) retained as the exclusive accent — CTAs, highlights, decorative elements.
- **Typography**: Syne (display headings), Nunito Sans (body), Cormorant (serif accents) — no substitutions.
- **Tone**: Premium, editorial, understated. No garish colors, excessive shadows, or off-brand patterns.

No component ships with colors, fonts, or spacing that deviate from these brand tokens without explicit approval.

### VII. Frontend Design Quality (NON-NEGOTIABLE)

The `frontend-design` skill MUST be loaded and applied when building any frontend UI component,
page, or layout. No frontend work ships without going through the frontend-design skill workflow.
All UI must meet professional-grade quality: brand-accurate, visually polished, and conversion-optimized.
Animations using GSAP and Framer Motion are encouraged where they enhance user experience and
align with the 4DX brand — purposeful, not decorative.

### VIII. Mobile-First Responsive Design (NON-NEGOTIABLE)

Every page and component MUST be designed mobile-first and be fully responsive across
all breakpoints (mobile, tablet, desktop). Layouts MUST adapt gracefully — no horizontal
scrolling, no truncated content, no inaccessible interactive elements on any viewport.
Touch targets MUST meet minimum size requirements (44×44px). Navigation MUST include a
functional mobile menu. All forms MUST be usable on mobile devices without zooming.
Responsive design is verified before any page ships.

### IX. Task-Based Commit Strategy (NON-NEGOTIABLE)

Every completed task (T001, T002, etc.) requires its own commit with a structured commit message.
**Commit Template**: Use `/templates/commit-message-template.md` for ALL commit messages.
**Commit Frequency**:

- After every completed task
- When moving on from one page to the next (Hero → Speakers → Schedule, etc.)
- When dropping a plan, with immediate reasoning

---

## Governance

- Constitution supersedes all other practices
- Amendments require documentation, approval, and a migration plan
- All PRs/reviews must verify compliance with these principles
- Complexity must be justified; deviations require explicit documentation and approval
- Design decisions must serve the summit's brand and conversion goals — no decoration for its own sake
