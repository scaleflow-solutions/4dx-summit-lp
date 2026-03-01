"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

// Omit React's DOM event types that conflict with Framer Motion's event handlers
interface ButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "onAnimationStart" | "onDragStart"
  > {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-sm tracking-[0.06em]",
  md: "px-7 py-3.5 text-sm tracking-[0.08em]",
  lg: "px-9 py-4.5 text-base tracking-[0.1em]",
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-[var(--color-gold)] text-white",
    "hover:bg-[var(--color-gold-dark)]",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    "shadow-[0_2px_12px_rgba(201,150,58,0.3)]",
    "hover:shadow-[0_4px_20px_rgba(201,150,58,0.45)]",
  ].join(" "),
  secondary: [
    "bg-[var(--color-obsidian)] text-white",
    "hover:bg-[var(--color-ink-muted)]",
    "disabled:opacity-40 disabled:cursor-not-allowed",
  ].join(" "),
  ghost: [
    "bg-transparent text-[var(--color-obsidian)]",
    "border border-[var(--color-obsidian)]",
    "hover:bg-[var(--color-obsidian)] hover:text-white",
    "disabled:opacity-40 disabled:cursor-not-allowed",
  ].join(" "),
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      disabled,
      children,
      className = "",
      ...rest
    },
    ref
  ) => {
    const springConfig = { stiffness: 400, damping: 25 };
    const scaleSpring = useSpring(1, springConfig);
    const scale = useTransform(scaleSpring, (v) => v);

    return (
      <motion.button
        ref={ref}
        style={{ scale }}
        onHoverStart={() => !disabled && !loading && scaleSpring.set(1.02)}
        onHoverEnd={() => scaleSpring.set(1)}
        onTapStart={() => !disabled && !loading && scaleSpring.set(0.97)}
        onTap={() => scaleSpring.set(1)}
        onTapCancel={() => scaleSpring.set(1)}
        disabled={disabled || loading}
        className={[
          "relative inline-flex items-center justify-center",
          "font-[family-name:var(--font-display)] font-semibold uppercase",
          "transition-colors duration-200",
          "rounded-none", // 4DX brand: sharp corners
          "min-h-[44px] min-w-[44px]", // accessibility touch target
          sizeStyles[size],
          variantStyles[variant],
          fullWidth ? "w-full" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        {...(rest as any)}
      >
        {/* Loading spinner */}
        {loading && (
          <span
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <svg
              className="h-4 w-4 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          </span>
        )}
        <span className={loading ? "invisible" : undefined}>{children}</span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
