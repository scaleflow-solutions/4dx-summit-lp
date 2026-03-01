"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Navigation, Summit } from "@/types";
import { urlForImage } from "@/lib/sanity/image";
import { MobileMenu } from "./MobileMenu";

interface NavbarProps {
  navigation: Navigation | null;
  summit: Pick<Summit, "name" | "logo"> | null;
}

export function Navbar({ navigation, summit }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (y) => setScrolled(y > 20));
    return unsub;
  }, [scrollY]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const sortedItems = useMemo(
    () => [...(navigation?.items ?? [])].sort((a, b) => a.order - b.order),
    [navigation]
  );

  // On the home page the navbar floats over the dark hero — use white text until scrolled
  const isHome = pathname === "/";
  const isLight = isHome && !scrolled;

  // Background opacity transition
  const bgOpacity = useTransform(scrollY, [0, 60], [0, 1]);
  const borderOpacity = useTransform(scrollY, [20, 80], [0, 1]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[var(--z-nav)]"
        style={{}}
      >
        {/* Background fill — fades in on scroll */}
        <motion.div
          className="absolute inset-0 bg-[var(--color-ivory)]"
          style={{ opacity: bgOpacity }}
          aria-hidden="true"
        />
        {/* Border bottom — fades in on scroll */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px bg-[var(--color-border)]"
          style={{ opacity: borderOpacity }}
          aria-hidden="true"
        />
        {/* Backdrop blur when scrolled */}
        {scrolled && (
          <div
            className="absolute inset-0 backdrop-blur-sm"
            aria-hidden="true"
          />
        )}

        <nav
          className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2"
            aria-label={summit?.name ?? "Summit home"}
          >
            {summit?.logo ? (
              <div className="relative h-8 w-auto min-w-[80px]">
                <Image
                  src={urlForImage(summit.logo)}
                  alt={summit.name}
                  height={32}
                  width={120}
                  className="h-8 w-auto object-contain"
                  priority
                />
              </div>
            ) : (
              <span className={[
                "font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-[0.12em] transition-colors duration-300",
                isLight ? "text-white" : "text-[var(--color-obsidian)]",
              ].join(" ")}>
                {summit?.name ?? "4DX Summit"}
              </span>
            )}
          </Link>

          {/* Desktop nav links — centered */}
          <ul className="hidden items-center gap-8 lg:flex">
            {sortedItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={[
                      "relative py-1 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.12em]",
                      "transition-colors duration-150",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]",
                      isActive
                        ? "text-[var(--color-gold)]"
                        : isLight
                          ? "text-white/80 hover:text-white"
                          : "text-[var(--color-ink)] hover:text-[var(--color-gold)]",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    {/* Active underline */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-[var(--color-gold)] rounded-full"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right side: CTA + hamburger */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            {navigation?.ctaLabel && navigation?.ctaHref && (
              <Link
                href={navigation.ctaHref}
                className={[
                "hidden sm:flex h-9 items-center px-5 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-300 hover:bg-[var(--color-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2",
                isLight
                  ? "bg-white/15 border border-white/30 text-white hover:border-transparent hover:text-white"
                  : "bg-[var(--color-obsidian)] text-white",
              ].join(" ")}
              >
                {navigation.ctaLabel}
              </Link>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={[
                "flex h-11 w-11 items-center justify-center transition-colors duration-300 lg:hidden",
                isLight ? "text-white" : "text-[var(--color-obsidian)]",
              ].join(" ")}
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
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu drawer */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={closeMobile}
        navigation={navigation}
      />
    </>
  );
}
