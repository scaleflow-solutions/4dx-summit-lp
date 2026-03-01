import Link from "next/link";
import { AiImage } from "@/components/ui/AiImage";
import type { Venue } from "@/types";

const VENUE_PROMPT =
  "Luxury modern conference centre beachfront Dubai interior, floor-to-ceiling glass windows overlooking Arabian Gulf, elegant minimalist architecture, warm golden light, editorial photography";

interface VenueTeaserProps {
  venue: Venue | null;
}

export function VenueTeaser({ venue }: VenueTeaserProps) {
  if (!venue) return null;

  return (
    <section
      className="relative overflow-hidden bg-[var(--color-obsidian)] py-24 lg:py-36"
      aria-label="Venue"
    >
      {/* Abstract geometric background pattern */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Large concentric circles — depth texture */}
        <svg
          className="absolute -right-40 top-1/2 -translate-y-1/2 opacity-[0.04] text-white"
          width="700"
          height="700"
          viewBox="0 0 700 700"
          fill="none"
        >
          <circle cx="350" cy="350" r="320" stroke="currentColor" strokeWidth="1" />
          <circle cx="350" cy="350" r="240" stroke="currentColor" strokeWidth="1" />
          <circle cx="350" cy="350" r="160" stroke="currentColor" strokeWidth="1" />
          <circle cx="350" cy="350" r="80" stroke="currentColor" strokeWidth="1" />
        </svg>
        {/* Gold diagonal grid lines — architectural feel */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, var(--color-gold) 0, var(--color-gold) 1px, transparent 0, transparent 50%)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: venue info */}
          <div>
            <p className="mb-4 font-[family-name:var(--font-display)] text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--color-gold)]">
              The Venue
            </p>

            <h2 className="mb-2 font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[0.92] tracking-[-0.02em] text-white">
              {venue.name}
            </h2>

            <p className="mb-8 font-[family-name:var(--font-body)] text-sm text-white/40 tracking-wide">
              {venue.address}
            </p>

            <div className="mb-8 h-px w-16 bg-[var(--color-gold)]" aria-hidden="true" />

            <p className="font-[family-name:var(--font-body)] text-[length:var(--font-size-base)] leading-relaxed text-white/60 max-w-lg">
              Nestled along Dubai's iconic beachfront, our venue redefines the conference experience. Floor-to-ceiling Arabian Gulf views, curated breakout spaces, and exclusive rooftop access for summit attendees.
            </p>

            <Link
              href="/venue"
              className="mt-10 inline-flex h-12 items-center gap-3 border border-white/20 px-7 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.15em] text-white hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors duration-200"
            >
              Explore Venue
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

          {/* Right: location card */}
          <div className="relative">
            <div className="border border-white/10 p-8 lg:p-10">
              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[var(--color-gold)] -translate-y-px translate-x-px" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[var(--color-gold)] translate-y-px -translate-x-px" />

              <div className="space-y-8">
                {[
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 2C6.686 2 4 4.686 4 8c0 5 6 10 6 10s6-5 6-10c0-3.314-2.686-6-6-6z" stroke="currentColor" strokeWidth="1.3" />
                        <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.3" />
                      </svg>
                    ),
                    label: "Location",
                    value: "Dubai, United Arab Emirates",
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect x="2" y="4" width="16" height="13" rx="1" stroke="currentColor" strokeWidth="1.3" />
                        <path d="M2 8h16M7 2v4M13 2v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                    ),
                    label: "Dates",
                    value: "November 14–15, 2025",
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.3" />
                        <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    label: "Format",
                    value: "2-day residential programme",
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M3 10l7 7L17 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    label: "Includes",
                    value: "All meals, accommodation & transfers",
                  },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="mt-0.5 shrink-0 text-[var(--color-gold)]">{icon}</div>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-[9px] font-semibold uppercase tracking-[0.2em] text-white/30 mb-1">
                        {label}
                      </p>
                      <p className="font-[family-name:var(--font-body)] text-sm text-white/80">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
