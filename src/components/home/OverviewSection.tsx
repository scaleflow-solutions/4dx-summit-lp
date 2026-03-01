import { PortableText } from "@portabletext/react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Summit } from "@/types";

interface OverviewSectionProps {
  summit: Summit | null;
}

function formatShortDate(dateStr?: string): string {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function OverviewSection({ summit }: OverviewSectionProps) {
  if (!summit) return null;

  const stats = [
    {
      value: formatShortDate(summit.startDate),
      label: "Opening Day",
    },
    {
      value: formatShortDate(summit.endDate),
      label: "Closing Day",
    },
    {
      value: summit.location ?? "—",
      label: "Location",
    },
    {
      value: summit.registrationOpen ? "Open" : "Coming Soon",
      label: "Registration",
    },
  ];

  return (
    <section className="bg-[var(--color-ivory)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left: section header + rich text description */}
          <div>
            <SectionHeader
              eyebrow="About the Summit"
              headline="Where Vision Meets Impact"
              align="left"
            />
            <div className="mt-10 space-y-5 font-[family-name:var(--font-body)] text-[length:var(--font-size-base)] leading-[1.85] text-[var(--color-ink)]/75">
              <PortableText value={summit.description} />
            </div>
          </div>

          {/* Right: decorative stats column */}
          <div className="relative flex flex-col justify-center border-l border-[var(--color-border)] pl-10 lg:pl-14">
            {/* Gold gradient rule along the left border */}
            <div
              className="absolute left-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-[var(--color-gold)] to-transparent opacity-70"
              aria-hidden="true"
            />

            {stats.map(({ value, label }, i) => (
              <div
                key={i}
                className="border-b border-[var(--color-border)] py-8 last:border-0"
              >
                <p className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight text-[var(--color-obsidian)] lg:text-2xl">
                  {value}
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
