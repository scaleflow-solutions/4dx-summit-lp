"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PortableText } from "@portabletext/react";
import type { FaqEntry } from "@/types";

interface FaqItemProps {
  faq: FaqEntry;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqItem({ faq, isOpen, onToggle }: FaqItemProps) {
  const answerId = `faq-answer-${faq._id}`;
  const triggerId = `faq-trigger-${faq._id}`;

  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        id={triggerId}
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2"
      >
        <span className="font-[family-name:var(--font-display)] text-base font-semibold leading-snug text-[var(--color-obsidian)]">
          {faq.question}
        </span>

        {/* Rotating plus/minus icon */}
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="mt-0.5 flex-shrink-0 text-[var(--color-gold)]"
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 4v12M4 10h12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={answerId}
            id={answerId}
            role="region"
            aria-labelledby={triggerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="pb-6 font-[family-name:var(--font-body)] text-sm leading-[1.9] text-[var(--color-ink)]/75 space-y-3">
              <PortableText value={faq.answer} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FaqAccordionProps {
  faqs: FaqEntry[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  if (!faqs.length) {
    return (
      <div className="py-20 text-center">
        <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-silver)]">
          FAQ coming soon
        </p>
      </div>
    );
  }

  // Group by category if at least one FAQ has a category
  const hasCategories = faqs.some((f) => !!f.category);

  if (hasCategories) {
    const grouped = faqs.reduce<Record<string, FaqEntry[]>>((acc, faq) => {
      const key = faq.category ?? "General";
      if (!acc[key]) acc[key] = [];
      acc[key].push(faq);
      return acc;
    }, {});

    return (
      <div className="space-y-14">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <h3 className="mb-4 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
              {category}
            </h3>
            <div className="border-t border-[var(--color-border)]">
              {items.map((faq) => (
                <FaqItem
                  key={faq._id}
                  faq={faq}
                  isOpen={openId === faq._id}
                  onToggle={() => toggle(faq._id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="border-t border-[var(--color-border)]">
      {faqs.map((faq) => (
        <FaqItem
          key={faq._id}
          faq={faq}
          isOpen={openId === faq._id}
          onToggle={() => toggle(faq._id)}
        />
      ))}
    </div>
  );
}
