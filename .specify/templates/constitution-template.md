# Constitution

## Core Principles

### I. The Next.js Way

Every feature is implemented following idiomatic Next.js 14+ approaches using the App Router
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
- `/schedule` — Agenda & session tracks
- `/sponsors` — Sponsor tiers & logos
- `/register` — Registration / CTA page
- `/venue` — Location, travel & accommodation
Each page must be independently shareable, SEO-optimized, and have a clear primary CTA.

### V. SEO & Metadata (NON-NEGOTIABLE)

Every page must export a fully configured `generateMetadata()` function with unique title,
description, Open Graph image, and Twitter card data. Structured data (JSON-LD) is required
for the event, speakers, and schedule pages. No page ships without complete metadata.

### VI. Task-Based Commit Strategy (NON-NEGOTIABLE)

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
