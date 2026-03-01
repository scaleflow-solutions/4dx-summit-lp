import type { PortableTextBlock } from "@portabletext/react";

// ─── Sanity Image ─────────────────────────────────────────────────────────────

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

// ─── Summit ───────────────────────────────────────────────────────────────────

export interface Summit {
  _id: string;
  _type: "summit";
  name: string;
  tagline?: string;
  description: PortableTextBlock[];
  startDate: string;
  endDate: string;
  location: string;
  heroImage: SanityImage;
  logo: SanityImage;
  registrationOpen: boolean;
  ogImage?: SanityImage;
}

// ─── Speaker ──────────────────────────────────────────────────────────────────

export interface Speaker {
  _id: string;
  _type: "speaker";
  name: string;
  slug: { current: string };
  photo: SanityImage;
  bio: PortableTextBlock[];
  jobTitle: string;
  company?: string;
  talkTitle?: string;
  socialLinks?: Array<{ platform: string; url: string }>;
  order?: number;
}

// ─── Agenda Item ──────────────────────────────────────────────────────────────

export type SessionType =
  | "talk"
  | "panel"
  | "workshop"
  | "break"
  | "networking";

export interface AgendaItem {
  _id: string;
  _type: "agendaItem";
  title: string;
  description?: PortableTextBlock[];
  day: string;
  startTime: string;
  endTime: string;
  speaker?: Speaker;
  sessionType: SessionType;
  order: number;
}

// ─── FAQ Entry ────────────────────────────────────────────────────────────────

export interface FaqEntry {
  _id: string;
  _type: "faqEntry";
  question: string;
  answer: PortableTextBlock[];
  order: number;
  category?: string;
}

// ─── Venue ────────────────────────────────────────────────────────────────────

export interface Venue {
  _id: string;
  _type: "venue";
  name: string;
  address: string;
  description?: PortableTextBlock[];
  mapEmbedUrl?: string;
  directions?: PortableTextBlock[];
  photos?: SanityImage[];
}

// ─── Page ────────────────────────────────────────────────────────────────────

export interface Page {
  _id: string;
  _type: "page";
  title: string;
  slug: { current: string };
  content: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface Navigation {
  _id: string;
  _type: "navigation";
  items: Array<{ label: string; href: string; order: number }>;
  ctaLabel?: string;
  ctaHref?: string;
}

// ─── Footer ───────────────────────────────────────────────────────────────────

export interface Footer {
  _id: string;
  _type: "footer";
  copyrightText: string;
  socialLinks?: Array<{ platform: string; url: string }>;
  links?: Array<{ label: string; href: string }>;
}

// ─── Attendee Application Form ────────────────────────────────────────────────

export type AttendeeType = "local" | "traveler";

export interface BaseApplicationData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  attendeeType: AttendeeType;
  turnstileToken: string;
}

export interface LocalApplicationData extends BaseApplicationData {
  attendeeType: "local";
}

export interface TravelerApplicationData extends BaseApplicationData {
  attendeeType: "traveler";
  airline: string;
  flightNumber: string;
  arrivalDate: string;
  departureDate: string;
}

export type ApplicationData = LocalApplicationData | TravelerApplicationData;

// ─── Server Action Responses ──────────────────────────────────────────────────

export type ApplicationErrorCode =
  | "CAPTCHA_FAILED"
  | "VALIDATION_ERROR"
  | "DUPLICATE_EMAIL"
  | "UPLOAD_FAILED"
  | "SUBMISSION_FAILED";

export interface ApplicationSuccessResponse {
  success: true;
  message: string;
}

export interface ApplicationErrorResponse {
  success: false;
  error: ApplicationErrorCode;
  fields?: Record<string, string>;
}

export type ApplicationResponse =
  | ApplicationSuccessResponse
  | ApplicationErrorResponse;
