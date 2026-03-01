# Data Model: 4DX Summit Website

**Feature Branch**: `001-summit-website`
**Date**: 2026-03-01

## Overview

Data is split across two systems:
- **Sanity CMS**: All website content (summit info, speakers, agenda, venue, FAQ). Read by the website at build/request time.
- **Airtable**: All attendee form submissions with file attachments. Written by the website on form submit. Read by organizers via Airtable UI.

---

## Sanity CMS Schemas

### Summit (singleton)

The central event configuration. Only one document of this type exists.

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| name | string | Yes | Summit name (editable — placeholder initially "4DX Summit") |
| tagline | string | No | Short subtitle displayed under the name |
| description | portableText | Yes | Rich text overview of the summit |
| startDate | date | Yes | First day of the summit |
| endDate | date | Yes | Last day of the summit |
| location | string | Yes | City/venue name displayed in hero |
| heroImage | image | Yes | Hero banner image |
| logo | image | Yes | Summit logo (replaceable by client) |
| registrationOpen | boolean | Yes | Controls whether the Apply page accepts submissions |
| ogImage | image | No | Social sharing preview image |

### Speaker

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| name | string | Yes | Full name |
| slug | slug | Yes | Auto-generated from name, used for URL anchors |
| photo | image | Yes | Headshot photo |
| bio | portableText | Yes | Speaker biography |
| jobTitle | string | Yes | Role/position |
| company | string | No | Organization name |
| talkTitle | string | No | Session title (linked via Agenda Item) |
| socialLinks | array of { platform: string, url: url } | No | LinkedIn, Twitter, etc. |
| order | number | No | Display order on speakers page |

### Agenda Item

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| title | string | Yes | Session title |
| description | portableText | No | Session description |
| day | date | Yes | Which summit day this session belongs to |
| startTime | string | Yes | Start time (HH:MM format) |
| endTime | string | Yes | End time (HH:MM format) |
| speaker | reference → Speaker | No | Linked speaker (optional for breaks/lunch) |
| sessionType | string | Yes | Enum: "talk", "panel", "workshop", "break", "networking" |
| order | number | Yes | Sort order within the day |

### FAQ Entry

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| question | string | Yes | The question |
| answer | portableText | Yes | Rich text answer |
| order | number | Yes | Display order |
| category | string | No | Optional grouping (e.g., "Travel", "General", "Registration") |

### Venue

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| name | string | Yes | Venue name |
| address | string | Yes | Full address |
| description | portableText | No | About the venue |
| mapEmbedUrl | url | No | Google Maps embed URL |
| directions | portableText | No | How to get there |
| photos | array of image | No | Venue gallery |

### Page (generic)

For static pages like About that need flexible content.

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| title | string | Yes | Page title |
| slug | slug | Yes | URL path |
| content | portableText | Yes | Rich text body |
| seoTitle | string | No | Custom SEO title |
| seoDescription | string | No | Meta description |

### Navigation

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| items | array of { label: string, href: string, order: number } | Yes | Nav links |
| ctaLabel | string | No | CTA button text (e.g., "Apply Now") |
| ctaHref | string | No | CTA button link |

### Footer

| Field | Type | Required | Notes |
| ----- | ---- | -------- | ----- |
| copyrightText | string | Yes | Footer copyright line |
| socialLinks | array of { platform: string, url: url } | No | Social media links |
| links | array of { label: string, href: string } | No | Footer navigation links |

---

## Airtable Schema

### Attendee Submissions (single table)

| Field | Type | Notes |
| ----- | ---- | ----- |
| Full Name | Single line text | Required |
| Email | Email | Required |
| Phone | Phone number | Required |
| Company | Single line text | Required |
| Job Title | Single line text | Required |
| Attendee Type | Single select: "Local", "Traveler" | Required |
| Airline | Single line text | Traveler only |
| Flight Number | Single line text | Traveler only |
| Arrival Date | Date with time | Traveler only |
| Departure Date | Date with time | Traveler only |
| Documents | Attachment | File uploads (CDN URLs from UploadThing) |
| Submitted At | Date with time | Auto-set on creation |
| Confirmation Sent | Checkbox | Marked true after email sent |
| Status | Single select: "New", "Reviewed", "Accepted", "Rejected" | Organizer workflow |

**Identity rule**: Email is the unique identifier. Duplicate email submissions MUST be rejected with a message directing the user to contact organizers.

---

## Relationships

```
Summit (1) ──── (*) Agenda Item
Speaker (1) ──── (*) Agenda Item
FAQ Entry (standalone, ordered list)
Venue (singleton)
Page (standalone, slug-based routing)
Navigation (singleton)
Footer (singleton)

Attendee Submission (standalone in Airtable, no CMS relationship)
```

---

## State Transitions

### Attendee Submission Lifecycle

```
[Form Submitted] → [New] → [Reviewed] → [Accepted]
                                       → [Rejected]
```

- "New": Default status when record is created in Airtable.
- Status changes are manual by the organizer in Airtable (no automation needed).
- "Confirmation Sent" checkbox is set programmatically after Resend email succeeds.

### Summit Registration State

```
[registrationOpen: true]  → Apply page shows form
[registrationOpen: false] → Apply page shows "Registration closed" message
```

Controlled by the `registrationOpen` boolean on the Summit singleton in Sanity.
