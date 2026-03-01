import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpeakerCard } from "@/components/speakers/SpeakerCard";
import type { Speaker } from "@/types";

interface SpeakersPreviewProps {
  speakers: Speaker[];
  photoUrls?: Record<string, string>;
}

export function SpeakersPreview({ speakers, photoUrls }: SpeakersPreviewProps) {
  if (speakers.length === 0) return null;

  const featured = speakers.slice(0, 3);

  return (
    <section className="bg-[var(--color-ivory)] py-24 lg:py-32" aria-label="Featured speakers">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16">
          <SectionHeader
            eyebrow="Featured Speakers"
            headline="Voices That Shape the Future"
            align="left"
          />
          <Link
            href="/speakers"
            className="shrink-0 inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold)] hover:text-[var(--color-gold-dark)] transition-colors duration-200"
          >
            All Speakers
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((speaker) => (
            <SpeakerCard
              key={speaker._id}
              speaker={speaker}
              fallbackPhotoSrc={photoUrls?.[speaker._id]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
