import { forwardRef, type SelectHTMLAttributes, useId } from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
  helper?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      options,
      error,
      placeholder,
      helper,
      className = "",
      id: providedId,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const errorId = `${id}-error`;
    const helperId = `${id}-helper`;

    return (
      <div className="group flex flex-col gap-1.5">
        {/* Label */}
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-obsidian)] font-[family-name:var(--font-display)]"
        >
          {label}
          {rest.required && (
            <span className="ml-1 text-[var(--color-gold)]" aria-hidden="true">
              *
            </span>
          )}
        </label>

        {/* Select wrapper */}
        <div className="relative">
          <select
            ref={ref}
            id={id}
            aria-invalid={!!error}
            aria-describedby={
              [error ? errorId : "", helper ? helperId : ""]
                .filter(Boolean)
                .join(" ") || undefined
            }
            className={[
              "w-full min-h-[44px] px-4 py-3 pr-10",
              "bg-[var(--color-white)] border border-[var(--color-border)]",
              "text-[var(--color-obsidian)] font-[family-name:var(--font-body)] text-sm",
              "appearance-none rounded-none cursor-pointer",
              "transition-all duration-200",
              "focus:outline-none focus:border-[var(--color-gold)]",
              "focus:ring-1 focus:ring-[var(--color-gold)] focus:ring-offset-0",
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "",
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Custom chevron */}
          <div
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <svg
              className="h-4 w-4 text-[var(--color-silver)]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>

          {/* Gold bottom accent on focus */}
          <div
            className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-gold)] transition-all duration-300 group-focus-within:w-full"
            aria-hidden="true"
          />
        </div>

        {error && (
          <p
            id={errorId}
            className="text-xs text-red-500 font-[family-name:var(--font-body)]"
            role="alert"
          >
            {error}
          </p>
        )}
        {!error && helper && (
          <p
            id={helperId}
            className="text-xs text-[var(--color-silver-dark)] font-[family-name:var(--font-body)]"
          >
            {helper}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
