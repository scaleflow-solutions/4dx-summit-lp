import Image from "next/image";
import { urlForImage } from "@/lib/sanity/image";
import type { Speaker } from "@/types";

interface SpeakerCardProps {
  speaker: Speaker;
  /** Static image URL used when speaker.photo (Sanity) is unavailable */
  fallbackPhotoSrc?: string;
}

export function SpeakerCard({ speaker, fallbackPhotoSrc }: SpeakerCardProps) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-white)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
      aria-label={speaker.name}
    >
      {/* Gold left accent — animates in on hover via CSS */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-gold)] origin-bottom scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
        aria-hidden="true"
      />

      {/* Portrait photo */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-mist)]">
        {speaker.photo ? (
          <Image
            src={urlForImage(speaker.photo)}
            alt={speaker.photo.alt ?? speaker.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : fallbackPhotoSrc ? (
          <Image
            src={fallbackPhotoSrc}
            alt={speaker.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-[family-name:var(--font-display)] text-5xl font-bold text-[var(--color-silver)]">
              {speaker.name[0]}
            </span>
          </div>
        )}
      </div>

      {/* Speaker info */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold leading-tight tracking-[-0.01em] text-[var(--color-obsidian)]">
          {speaker.name}
        </h3>

        <p className="mt-1 font-[family-name:var(--font-body)] text-sm text-[var(--color-silver-dark)]">
          {speaker.jobTitle}
          {speaker.company && (
            <>
              {" "}
              &middot;{" "}
              <span className="text-[var(--color-ink)]">{speaker.company}</span>
            </>
          )}
        </p>

        {speaker.talkTitle && (
          <>
            <div className="my-4 h-px w-8 bg-[var(--color-gold)]" aria-hidden="true" />
            <p className="font-[family-name:var(--font-serif)] text-sm italic leading-snug text-[var(--color-gold-dark)]">
              &ldquo;{speaker.talkTitle}&rdquo;
            </p>
          </>
        )}
      </div>
    </article>
  );
}
