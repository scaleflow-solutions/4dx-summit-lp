import Image from "next/image";
import { urlForImage } from "@/lib/sanity/image";
import type { AgendaItem as AgendaItemType } from "@/types";

// Session type visual config — stays within the 4DX brand palette
const SESSION_CONFIG: Record<
  string,
  { label: string; bgClass: string; textClass: string }
> = {
  talk: {
    label: "Talk",
    bgClass: "bg-[var(--color-gold)]",
    textClass: "text-white",
  },
  panel: {
    label: "Panel",
    bgClass: "bg-[var(--color-obsidian)]",
    textClass: "text-white",
  },
  workshop: {
    label: "Workshop",
    bgClass: "bg-[#3D5A6B]",
    textClass: "text-white",
  },
  break: {
    label: "Break",
    bgClass: "bg-[var(--color-mist)]",
    textClass: "text-[var(--color-silver-dark)]",
  },
  networking: {
    label: "Networking",
    bgClass: "bg-[#6B6548]",
    textClass: "text-white",
  },
};

const DEFAULT_CONFIG = SESSION_CONFIG.talk;

interface AgendaItemProps {
  item: AgendaItemType;
}

export function AgendaItem({ item }: AgendaItemProps) {
  const config = SESSION_CONFIG[item.sessionType] ?? DEFAULT_CONFIG;

  return (
    <div className="group relative flex gap-6 border-b border-[var(--color-border)] py-6 last:border-0 pl-4">
      {/* Gold left accent on hover */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--color-gold)] origin-top scale-y-0 transition-transform duration-200 group-hover:scale-y-100"
        aria-hidden="true"
      />

      {/* Time column — hidden on mobile */}
      <div className="hidden w-28 shrink-0 sm:block">
        <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--color-obsidian)]">
          {item.startTime}
        </p>
        <p className="font-[family-name:var(--font-body)] text-xs text-[var(--color-silver)]">
          &ndash;&nbsp;{item.endTime}
        </p>
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col gap-2">
        {/* Mobile-only time */}
        <p className="font-[family-name:var(--font-display)] text-xs text-[var(--color-silver)] sm:hidden">
          {item.startTime} – {item.endTime}
        </p>

        {/* Badge + title row */}
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[10px] font-bold uppercase tracking-[0.12em] ${config.bgClass} ${config.textClass}`}
          >
            {config.label}
          </span>
          <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--color-obsidian)]">
            {item.title}
          </h3>
        </div>

        {/* Speaker row */}
        {item.speaker && (
          <div className="flex items-center gap-2.5 mt-1">
            {item.speaker.photo && (
              <div className="relative h-7 w-7 overflow-hidden rounded-full bg-[var(--color-mist)] flex-shrink-0">
                <Image
                  src={urlForImage(item.speaker.photo)}
                  alt={item.speaker.name}
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </div>
            )}
            <p className="font-[family-name:var(--font-body)] text-sm text-[var(--color-ink)]">
              {item.speaker.name}
              {item.speaker.jobTitle && (
                <span className="text-[var(--color-silver)]">
                  {" "}
                  &middot; {item.speaker.jobTitle}
                </span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
