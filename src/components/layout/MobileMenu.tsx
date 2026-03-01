"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { Navigation } from "@/types";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: Navigation | null;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2, delay: 0.1 } },
};

const drawerVariants = {
  hidden: { x: "100%" },
  visible: {
    x: "0%",
    transition: { type: "spring" as const, stiffness: 380, damping: 40 },
  },
  exit: {
    x: "100%",
    transition: { type: "spring" as const, stiffness: 400, damping: 38, delay: 0.05 },
  },
};

function navItemVariant(i: number) {
  return {
    opacity: 1,
    x: 0,
    transition: { delay: 0.15 + i * 0.07, duration: 0.35, ease: "easeOut" as const },
  };
}

const navItemHidden = { opacity: 0, x: 20 };

export function MobileMenu({ isOpen, onClose, navigation }: MobileMenuProps) {
  const pathname = usePathname();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on route change
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  const sortedItems = [...(navigation?.items ?? [])].sort(
    (a, b) => a.order - b.order
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-obsidian/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.nav
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 z-50 flex h-full w-[min(340px,90vw)] flex-col bg-[var(--color-ivory)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-5">
              <span className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.15em] text-[var(--color-obsidian)]">
                Menu
              </span>
              <button
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center text-[var(--color-obsidian)] transition-colors hover:text-[var(--color-gold)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <ul className="flex flex-1 flex-col gap-0 overflow-y-auto px-6 py-8">
              {sortedItems.map((item, i) => {
                const isActive = pathname === item.href;
                return (
                  <motion.li
                    key={item.href}
                    initial={navItemHidden}
                    animate={navItemVariant(i)}
                  >
                    <Link
                      href={item.href}
                      className={[
                        "flex items-center justify-between border-b border-[var(--color-border)] py-4",
                        "font-[family-name:var(--font-display)] text-base font-semibold uppercase tracking-[0.08em]",
                        "transition-colors duration-150",
                        isActive
                          ? "text-[var(--color-gold)]"
                          : "text-[var(--color-obsidian)] hover:text-[var(--color-gold)]",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            {/* CTA at bottom */}
            {navigation?.ctaLabel && navigation?.ctaHref && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.35, duration: 0.35 },
                }}
                className="border-t border-[var(--color-border)] p-6"
              >
                <Link
                  href={navigation.ctaHref}
                  className="flex h-12 w-full items-center justify-center bg-[var(--color-gold)] font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[var(--shadow-gold)] transition-colors hover:bg-[var(--color-gold-dark)]"
                >
                  {navigation.ctaLabel}
                </Link>
              </motion.div>
            )}
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
