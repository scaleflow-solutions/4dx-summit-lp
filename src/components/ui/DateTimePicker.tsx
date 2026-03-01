import { forwardRef, type InputHTMLAttributes, useId } from "react";

interface DateTimePickerProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helper?: string;
}

export const DateTimePicker = forwardRef<HTMLInputElement, DateTimePickerProps>(
  ({ label, error, helper, className = "", id: providedId, ...rest }, ref) => {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const errorId = `${id}-error`;

    return (
      <div className="flex flex-col gap-1.5">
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

        <input
          ref={ref}
          type="datetime-local"
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={[
            "w-full min-h-[44px] px-4 py-3",
            "bg-[var(--color-white)] border border-[var(--color-border)]",
            "text-[var(--color-obsidian)] font-[family-name:var(--font-body)] text-sm",
            "rounded-none",
            "transition-all duration-200",
            "focus:outline-none focus:border-[var(--color-gold)]",
            "focus:ring-1 focus:ring-[var(--color-gold)] focus:ring-offset-0",
            "[color-scheme:light]",
            error ? "border-red-400 focus:border-red-500 focus:ring-red-400" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...rest}
        />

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
          <p className="text-xs text-[var(--color-silver-dark)] font-[family-name:var(--font-body)]">
            {helper}
          </p>
        )}
      </div>
    );
  }
);

DateTimePicker.displayName = "DateTimePicker";
