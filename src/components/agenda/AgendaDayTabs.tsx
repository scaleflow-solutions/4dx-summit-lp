"use client";

import { useState } from "react";
import { AgendaItem } from "./AgendaItem";
import type { AgendaItem as AgendaItemType } from "@/types";

interface AgendaDayTabsProps {
  items: AgendaItemType[];
}

function formatDayLabel(day: string): string {
  const d = new Date(day);
  if (!isNaN(d.getTime())) {
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
  }
  return day;
}

export function AgendaDayTabs({ items }: AgendaDayTabsProps) {
  const days = [...new Set(items.map((i) => i.day))].sort();
  const [activeDay, setActiveDay] = useState<string>(days[0] ?? "");

  if (!days.length) {
    return (
      <div className="py-20 text-center">
        <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-silver)]">
          Agenda coming soon
        </p>
      </div>
    );
  }

  const dayItems = items.filter((i) => i.day === activeDay);

  return (
    <div>
      {/* Day tab bar */}
      <div
        className="mb-10 flex flex-wrap border-b border-[var(--color-border)]"
        role="tablist"
        aria-label="Agenda days"
      >
        {days.map((day) => {
          const isActive = day === activeDay;
          return (
            <button
              key={day}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${day}`}
              id={`tab-${day}`}
              onClick={() => setActiveDay(day)}
              className={[
                "relative px-6 py-4 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-1",
                isActive
                  ? "text-[var(--color-gold)]"
                  : "text-[var(--color-silver-dark)] hover:text-[var(--color-obsidian)]",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {formatDayLabel(day)}
              {/* Active underline */}
              {isActive && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-gold)]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Items for active day */}
      <div
        role="tabpanel"
        id={`panel-${activeDay}`}
        aria-labelledby={`tab-${activeDay}`}
      >
        {dayItems.length > 0 ? (
          dayItems.map((item) => (
            <AgendaItem key={item._id} item={item} />
          ))
        ) : (
          <p className="py-12 text-center font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-silver)]">
            No sessions scheduled for this day
          </p>
        )}
      </div>
    </div>
  );
}
