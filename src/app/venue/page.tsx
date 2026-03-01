import type { Metadata } from "next";
import { getVenue } from "@/lib/sanity/queries";
import { MOCK_VENUE } from "@/lib/mock/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VenueDetails } from "@/components/venue/VenueDetails";

export async function generateMetadata(): Promise<Metadata> {
  const venueRaw = await getVenue();
  const venue = venueRaw ?? MOCK_VENUE;
  return {
    title: `Venue — ${venue.name}`,
    description: `${venue.name}, ${venue.address}`,
  };
}

export default async function VenuePage() {
  const venueRaw = await getVenue();
  const venue = venueRaw ?? MOCK_VENUE;

  return (
    <section className="bg-[var(--color-ivory)] pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Location"
          headline="Where We Gather"
          subtext="An extraordinary venue for an extraordinary gathering."
          align="center"
        />

        <div className="mt-16">
          <VenueDetails venue={venue} />
        </div>
      </div>
    </section>
  );
}
