import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { urlForImage } from "@/lib/sanity/image";
import type { Venue } from "@/types";

interface VenueDetailsProps {
  venue: Venue | null;
}

export function VenueDetails({ venue }: VenueDetailsProps) {
  if (!venue) {
    return (
      <div className="py-20 text-center">
        <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-silver)]">
          Venue details coming soon
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-20">
      {/* Top section: name/description + map */}
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left: venue info */}
        <div>
          <p className="mb-3 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)]">
            Venue
          </p>
          <div className="mb-3 h-px w-12 bg-[var(--color-gold)]" aria-hidden="true" />
          <h2 className="mb-3 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--color-obsidian)]">
            {venue.name}
          </h2>
          <address className="mb-8 not-italic font-[family-name:var(--font-body)] text-sm text-[var(--color-silver-dark)]">
            {venue.address}
          </address>

          {venue.description && venue.description.length > 0 && (
            <div className="space-y-4 font-[family-name:var(--font-body)] text-[length:var(--font-size-base)] leading-[1.85] text-[var(--color-ink)]/80">
              <PortableText value={venue.description} />
            </div>
          )}
        </div>

        {/* Right: map embed */}
        {venue.mapEmbedUrl ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-mist)]">
            <iframe
              src={venue.mapEmbedUrl}
              title={`Map of ${venue.name}`}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-mist)] flex items-center justify-center">
            <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.15em] text-[var(--color-silver)]">
              Map coming soon
            </p>
          </div>
        )}
      </div>

      {/* Photos grid */}
      {venue.photos && venue.photos.length > 0 && (
        <div>
          <p className="mb-6 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)]">
            The Space
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {venue.photos.map((photo, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] overflow-hidden bg-[var(--color-mist)] group"
              >
                <Image
                  src={urlForImage(photo)}
                  alt={photo.alt ?? `${venue.name} — photo ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Directions */}
      {venue.directions && venue.directions.length > 0 && (
        <div className="border-t border-[var(--color-border)] pt-12">
          <p className="mb-6 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)]">
            Getting There
          </p>
          <div className="max-w-2xl space-y-4 font-[family-name:var(--font-body)] text-[length:var(--font-size-base)] leading-[1.85] text-[var(--color-ink)]/80">
            <PortableText value={venue.directions} />
          </div>
        </div>
      )}
    </div>
  );
}
