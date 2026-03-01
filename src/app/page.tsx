import type { Metadata } from "next";
import { getSummit, getSpeakers, getAgenda, getVenue } from "@/lib/sanity/queries";
import {
  MOCK_SUMMIT,
  MOCK_SPEAKERS,
  MOCK_AGENDA,
  MOCK_VENUE,
  MOCK_SPEAKER_PHOTOS,
} from "@/lib/mock/data";
import { urlForImage } from "@/lib/sanity/image";
import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { OverviewSection } from "@/components/home/OverviewSection";
import { WhyAttend } from "@/components/home/WhyAttend";
import { SpeakersPreview } from "@/components/home/SpeakersPreview";
import { AgendaHighlights } from "@/components/home/AgendaHighlights";
import { VenueTeaser } from "@/components/home/VenueTeaser";
import { CTABanner } from "@/components/home/CTABanner";

export async function generateMetadata(): Promise<Metadata> {
  const summit = (await getSummit()) ?? MOCK_SUMMIT;

  return {
    title: {
      absolute: summit.name,
    },
    description:
      summit.tagline ??
      "The premier leadership summit. Join industry leaders, visionaries, and change-makers.",
    openGraph: {
      title: summit.name,
      description: summit.tagline ?? "The premier leadership summit.",
      images: summit.ogImage
        ? [{ url: urlForImage(summit.ogImage), width: 1200, height: 630 }]
        : [],
    },
  };
}

export default async function HomePage() {
  const [summitRaw, speakersRaw, agendaRaw, venueRaw] = await Promise.all([
    getSummit(),
    getSpeakers(),
    getAgenda(),
    getVenue(),
  ]);

  const summit = summitRaw ?? MOCK_SUMMIT;
  const usingMockSpeakers = speakersRaw.length === 0;
  const speakers = usingMockSpeakers ? MOCK_SPEAKERS : speakersRaw;
  const speakerPhotoUrls = usingMockSpeakers ? MOCK_SPEAKER_PHOTOS : {};
  const agenda = agendaRaw.length > 0 ? agendaRaw : MOCK_AGENDA;
  const venue = venueRaw ?? MOCK_VENUE;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: summit.name,
    description: summit.tagline ?? "",
    startDate: summit.startDate,
    endDate: summit.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: venue?.name ?? summit.location,
      address: venue?.address ?? summit.location,
    },
    organizer: { "@type": "Organization", name: "4DX" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Full-screen cinematic hero */}
      <Hero summit={summit} />

      {/* 2. Stats strip */}
      <StatsBar />

      {/* 3. About the summit */}
      <OverviewSection summit={summit} />

      {/* 4. Why attend — benefits with icons */}
      <WhyAttend />

      {/* 5. Speaker preview — first 3 speakers */}
      <SpeakersPreview speakers={speakers} photoUrls={speakerPhotoUrls} />

      {/* 6. Agenda highlights — featured sessions */}
      <AgendaHighlights items={agenda} />

      {/* 7. Venue teaser */}
      <VenueTeaser venue={venue} />

      {/* 8. Final CTA banner */}
      <CTABanner />
    </>
  );
}
