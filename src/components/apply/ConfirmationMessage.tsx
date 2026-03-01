import { motion } from "framer-motion";

interface ConfirmationMessageProps {
  fullName: string;
}

export function ConfirmationMessage({ fullName }: ConfirmationMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center py-16 text-center"
      role="status"
      aria-live="polite"
    >
      {/* Animated checkmark circle */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 flex h-20 w-20 items-center justify-center border border-[var(--color-gold)] bg-[var(--color-gold)]/10"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M8 18l7 7 13-13"
            stroke="var(--color-gold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
          />
        </svg>
      </motion.div>

      {/* Gold eyebrow */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mb-3 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]"
      >
        Application Received
      </motion.p>

      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-obsidian)]"
      >
        Thank you, {fullName}.
      </motion.h2>

      {/* Body text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        className="max-w-sm font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-ink)]/70"
      >
        We&apos;ve received your application and sent a confirmation to your
        email. Our team will review it and get back to you within 5&ndash;7
        business days.
      </motion.p>

      {/* Separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.9, duration: 0.4 }}
        className="my-8 h-px w-16 origin-center bg-[var(--color-gold)]"
        aria-hidden="true"
      />

      {/* Sub-note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        className="font-[family-name:var(--font-body)] text-xs text-[var(--color-silver)]"
      >
        Please check your spam folder if you don&apos;t see our email.
      </motion.p>
    </motion.div>
  );
}
