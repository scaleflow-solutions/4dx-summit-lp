import { forwardRef, type InputHTMLAttributes, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helper?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helper, className = "", id: providedId, ...rest }, ref) => {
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
            <span
              className="ml-1 text-[var(--color-gold)]"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>

        {/* Input wrapper */}
        <div className="relative">
          <input
            ref={ref}
            id={id}
            aria-invalid={!!error}
            aria-describedby={
              [error ? errorId : "", helper ? helperId : ""]
                .filter(Boolean)
                .join(" ") || undefined
            }
            className={[
              "w-full min-h-[44px] px-4 py-3",
              "bg-[var(--color-white)] border border-[var(--color-border)]",
              "text-[var(--color-obsidian)] font-[family-name:var(--font-body)] text-sm",
              "placeholder:text-[var(--color-silver)] placeholder:text-sm",
              "rounded-none", // sharp corners — 4DX brand
              "transition-all duration-200",
              // Focus
              "focus:outline-none focus:border-[var(--color-gold)]",
              "focus:ring-1 focus:ring-[var(--color-gold)] focus:ring-offset-0",
              // Error state
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                : "",
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            {...rest}
          />

          {/* Gold bottom accent on focus */}
          <div
            className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-gold)] transition-all duration-300 group-focus-within:w-full"
            aria-hidden="true"
          />
        </div>

        {/* Helper / Error text */}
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

Input.displayName = "Input";
