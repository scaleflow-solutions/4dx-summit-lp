import type { Metadata } from "next";
import { getSpeakers } from "@/lib/sanity/queries";
import { MOCK_SPEAKERS, MOCK_SPEAKER_PHOTOS } from "@/lib/mock/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpeakerGrid } from "@/components/speakers/SpeakerGrid";

export const metadata: Metadata = {
  title: "Speakers",
  description:
    "Meet the industry leaders, visionaries, and change-makers speaking at the summit.",
};

export default async function SpeakersPage() {
  const speakersRaw = await getSpeakers();
  const usingMock = speakersRaw.length === 0;
  const speakers = usingMock ? MOCK_SPEAKERS : speakersRaw;
  const photoUrls = usingMock ? MOCK_SPEAKER_PHOTOS : {};

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Summit Speakers",
    itemListElement: speakers.map((speaker, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        name: speaker.name,
        jobTitle: speaker.jobTitle,
        ...(speaker.company
          ? { worksFor: { "@type": "Organization", name: speaker.company } }
          : {}),
      },
    })),
  };

  return (
    <section className="bg-[var(--color-ivory)] pb-24 pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Speakers"
          headline="Voices That Shape the Future"
          subtext="Industry leaders, visionaries, and change-makers sharing insights you can act on."
          align="center"
        />

        <div className="mt-16">
          <SpeakerGrid speakers={speakers} photoUrls={photoUrls} />
        </div>
      </div>
    </section>
  );
}
