"use client";

interface AttendeeTypeSelectorProps {
  value: "local" | "traveler";
  onChange: (type: "local" | "traveler") => void;
  disabled?: boolean;
}

const OPTIONS = [
  {
    value: "local" as const,
    label: "Local Attendee",
    description: "I am based in the summit city and will commute on my own.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 3C10.134 3 7 6.134 7 10c0 5.25 7 15 7 15s7-9.75 7-15c0-3.866-3.134-7-7-7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle
          cx="14"
          cy="10"
          r="2.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    value: "traveler" as const,
    label: "Traveling Attendee",
    description: "I am flying in from another city and need flight coordination.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 18l3-1.5 2 3.5 6-9 8 3-11 5-8-1Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M18 7l2 2-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 12l1.5 1.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
] as const;

export function AttendeeTypeSelector({
  value,
  onChange,
  disabled,
}: AttendeeTypeSelectorProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="mb-4 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-silver)]">
        Attendance Type
      </legend>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {OPTIONS.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={[
                "group relative flex cursor-pointer gap-4 border p-5 transition-all duration-200",
                isSelected
                  ? "border-[var(--color-gold)] bg-[var(--color-gold)]/5"
                  : "border-[var(--color-border)] bg-white hover:border-[var(--color-obsidian)]/30",
                disabled ? "pointer-events-none opacity-50" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {/* Hidden radio */}
              <input
                type="radio"
                name="attendeeType"
                value={opt.value}
                checked={isSelected}
                onChange={() => onChange(opt.value)}
                disabled={disabled}
                className="sr-only"
              />

              {/* Gold selection indicator bar */}
              <span
                className={[
                  "absolute left-0 top-0 h-full w-[3px] bg-[var(--color-gold)] transition-transform duration-200 origin-left",
                  isSelected ? "scale-y-100" : "scale-y-0 group-hover:scale-y-50",
                ].join(" ")}
                aria-hidden="true"
              />

              {/* Icon */}
              <span
                className={[
                  "mt-0.5 flex-shrink-0 transition-colors duration-200",
                  isSelected
                    ? "text-[var(--color-gold)]"
                    : "text-[var(--color-silver)] group-hover:text-[var(--color-obsidian)]",
                ].join(" ")}
              >
                {opt.icon}
              </span>

              {/* Text */}
              <span className="flex flex-col gap-1">
                <span
                  className={[
                    "font-[family-name:var(--font-display)] text-sm font-bold transition-colors duration-200",
                    isSelected
                      ? "text-[var(--color-obsidian)]"
                      : "text-[var(--color-ink)]",
                  ].join(" ")}
                >
                  {opt.label}
                </span>
                <span className="font-[family-name:var(--font-body)] text-xs leading-relaxed text-[var(--color-silver)]">
                  {opt.description}
                </span>
              </span>

              {/* Check dot */}
              {isSelected && (
                <span
                  className="absolute right-4 top-4 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-gold)]"
                  aria-hidden="true"
                >
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path
                      d="M1.5 4l2 2 3-3"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
