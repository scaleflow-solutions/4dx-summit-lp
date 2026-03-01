import { sanityClient } from "./client";
import type {
  Summit,
  Speaker,
  AgendaItem,
  FaqEntry,
  Venue,
  Page,
  Navigation,
  Footer,
} from "@/types";

// ─── GROQ Query Strings ────────────────────────────────────────────────────────

const SUMMIT_QUERY = `*[_type == "summit"][0]{
  _id, _type, name, tagline, description, startDate, endDate,
  location, heroImage, logo, registrationOpen, ogImage
}`;

const SPEAKERS_QUERY = `*[_type == "speaker"] | order(order asc, name asc){
  _id, _type, name, slug, photo, bio, jobTitle, company, talkTitle, socialLinks, order
}`;

const AGENDA_QUERY = `*[_type == "agendaItem"] | order(day asc, order asc){
  _id, _type, title, description, day, startTime, endTime,
  speaker->{_id, name, slug, photo, jobTitle},
  sessionType, order
}`;

const FAQ_QUERY = `*[_type == "faqEntry"] | order(order asc){
  _id, _type, question, answer, order, category
}`;

const VENUE_QUERY = `*[_type == "venue"][0]{
  _id, _type, name, address, description, mapEmbedUrl, directions, photos
}`;

const NAVIGATION_QUERY = `*[_type == "navigation"][0]{
  _id, _type, items, ctaLabel, ctaHref
}`;

const FOOTER_QUERY = `*[_type == "footer"][0]{
  _id, _type, copyrightText, socialLinks, links
}`;

function PAGE_QUERY(slug: string) {
  return `*[_type == "page" && slug.current == "${slug}"][0]{
    _id, _type, title, slug, content, seoTitle, seoDescription
  }`;
}

// ─── Safe fetch helper ────────────────────────────────────────────────────────
// Returns null / empty array on any network or config error (e.g. placeholder
// credentials during local UI testing) so pages always render gracefully.

async function safeFetch<T>(
  query: string,
  tags: string[],
  fallback: T
): Promise<T> {
  try {
    const result = await sanityClient.fetch<T>(
      query,
      {},
      { next: { tags } }
    );
    return result ?? fallback;
  } catch {
    return fallback;
  }
}

// ─── Fetch Functions (with ISR cache tags) ────────────────────────────────────

export async function getSummit(): Promise<Summit | null> {
  return safeFetch<Summit | null>(SUMMIT_QUERY, ["summit"], null);
}

export async function getSpeakers(): Promise<Speaker[]> {
  return safeFetch<Speaker[]>(SPEAKERS_QUERY, ["speakers"], []);
}

export async function getAgenda(): Promise<AgendaItem[]> {
  return safeFetch<AgendaItem[]>(AGENDA_QUERY, ["agenda"], []);
}

export async function getFaq(): Promise<FaqEntry[]> {
  return safeFetch<FaqEntry[]>(FAQ_QUERY, ["faq"], []);
}

export async function getVenue(): Promise<Venue | null> {
  return safeFetch<Venue | null>(VENUE_QUERY, ["venue"], null);
}

export async function getNavigation(): Promise<Navigation | null> {
  return safeFetch<Navigation | null>(NAVIGATION_QUERY, ["navigation"], null);
}

export async function getFooter(): Promise<Footer | null> {
  return safeFetch<Footer | null>(FOOTER_QUERY, ["footer"], null);
}

export async function getPage(slug: string): Promise<Page | null> {
  return safeFetch<Page | null>(
    PAGE_QUERY(slug),
    [`page-${slug}`],
    null
  );
}
