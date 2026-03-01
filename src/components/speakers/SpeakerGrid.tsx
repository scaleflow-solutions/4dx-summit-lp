import { SpeakerCard } from "./SpeakerCard";
import type { Speaker } from "@/types";

interface SpeakerGridProps {
  speakers: Speaker[];
  /** Map of speaker._id → static photo URL (used when Sanity photo is unavailable) */
  photoUrls?: Record<string, string>;
}

export function SpeakerGrid({ speakers, photoUrls }: SpeakerGridProps) {
  if (!speakers.length) {
    return (
      <div className="py-20 text-center">
        <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-silver)]">
          Speakers to be announced
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {speakers.map((speaker) => (
        <SpeakerCard
          key={speaker._id}
          speaker={speaker}
          fallbackPhotoSrc={photoUrls?.[speaker._id]}
        />
      ))}
    </div>
  );
}
