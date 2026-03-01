import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { AgendaItem } from "@/types";

interface AgendaHighlightsProps {
  items: AgendaItem[];
}

const SESSION_LABEL: Record<string, string> = {
  talk: "Keynote",
  panel: "Panel",
  workshop: "Workshop",
  break: "Break",
  networking: "Networking",
};

const SESSION_COLOR: Record<string, string> = {
  talk: "var(--color-gold)",
  panel: "var(--color-obsidian)",
  workshop: "#3D5A6B",
  break: "var(--color-silver)",
  networking: "#6B6548",
};

export function AgendaHighlights({ items }: AgendaHighlightsProps) {
  // Show only keynotes and panels from Day 1
  const highlights = items
    .filter((i) => ["talk", "panel", "workshop"].includes(i.sessionType))
    .slice(0, 4);

  if (highlights.length === 0) return null;

  return (
    <section className="bg-white py-24 lg:py-32" aria-label="Programme highlights">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16">
          <SectionHeader
            eyebrow="Programme Highlights"
            headline="Two Days. Zero Filler."
            align="left"
          />
          <Link
            href="/agenda"
            className="shrink-0 inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold)] hover:text-[var(--color-gold-dark)] transition-colors duration-200"
          >
            Full Agenda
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

        <div className="grid gap-4 md:grid-cols-2">
          {highlights.map((item, i) => (
            <div
              key={item._id}
              className={`relative overflow-hidden border border-[var(--color-border)] p-8 group hover:border-[var(--color-gold)]/50 transition-colors duration-300 ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              {/* Colored left accent */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ backgroundColor: SESSION_COLOR[item.sessionType] ?? SESSION_COLOR.talk }}
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="font-[family-name:var(--font-display)] text-[9px] font-bold uppercase tracking-[0.2em] px-2 py-1"
                      style={{
                        color: SESSION_COLOR[item.sessionType] ?? SESSION_COLOR.talk,
                        border: `1px solid ${SESSION_COLOR[item.sessionType] ?? SESSION_COLOR.talk}`,
                      }}
                    >
                      {SESSION_LABEL[item.sessionType] ?? item.sessionType}
                    </span>
                    <span className="font-[family-name:var(--font-display)] text-xs text-[var(--color-silver)]">
                      {item.startTime} – {item.endTime}
                    </span>
                  </div>

                  <h3
                    className={`font-[family-name:var(--font-display)] font-bold leading-tight text-[var(--color-obsidian)] ${
                      i === 0 ? "text-xl lg:text-2xl" : "text-base lg:text-lg"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {item.speaker && (
                    <p className="mt-2 font-[family-name:var(--font-body)] text-sm text-[var(--color-silver-dark)]">
                      {item.speaker.name}
                      {item.speaker.company && (
                        <span className="text-[var(--color-silver)]">
                          {" "}· {item.speaker.company}
                        </span>
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
