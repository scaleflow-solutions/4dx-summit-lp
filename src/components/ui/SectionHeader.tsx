"use client";

import { motion, cubicBezier } from "framer-motion";

interface SectionHeaderProps {
  eyebrow?: string;
  headline: string;
  subtext?: string;
  align?: "left" | "center";
  /** If true, renders the headline in Cormorant Garamond for an editorial serif accent */
  serif?: boolean;
  /** If true, renders text in white/light variants for dark backgrounds */
  light?: boolean;
  className?: string;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1) },
  },
};

export function SectionHeader({
  eyebrow,
  headline,
  subtext,
  align = "left",
  serif = false,
  light = false,
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={[
        "flex flex-col",
        isCenter ? "items-center text-center" : "items-start text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Eyebrow */}
      {eyebrow && (
        <motion.p
          variants={itemVariants}
          className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold)] font-[family-name:var(--font-display)]"
        >
          {eyebrow}
        </motion.p>
      )}

      {/* Gold divider — above headline for left-aligned */}
      {!isCenter && (
        <motion.div
          variants={itemVariants}
          className="divider-gold mb-5"
          aria-hidden="true"
        />
      )}

      {/* Headline */}
      <motion.h2
        variants={itemVariants}
        className={[
          light ? "text-white" : "text-[var(--color-obsidian)]",
          "leading-[1.1] tracking-[-0.02em]",
          "text-[var(--font-size-3xl)]",
          serif
            ? "font-[family-name:var(--font-serif)] font-normal italic"
            : "font-[family-name:var(--font-display)] font-bold",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {headline}
      </motion.h2>

      {/* Gold divider — below headline for center-aligned */}
      {isCenter && (
        <motion.div
          variants={itemVariants}
          className="divider-gold mt-5"
          style={{ margin: isCenter ? "1.25rem auto 0" : undefined }}
          aria-hidden="true"
        />
      )}

      {/* Subtext */}
      {subtext && (
        <motion.p
          variants={itemVariants}
          className={[
            light ? "text-white/55" : "text-[var(--color-ink-muted)]",
            "mt-5 font-[family-name:var(--font-body)] leading-relaxed",
            "text-[var(--font-size-base)]",
            isCenter ? "max-w-2xl" : "max-w-prose",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {subtext}
        </motion.p>
      )}
    </motion.div>
  );
}
