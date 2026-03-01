"use client";

import { motion, cubicBezier } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { urlForImage } from "@/lib/sanity/image";
import { AiImage } from "@/components/ui/AiImage";
import type { Summit } from "@/types";

const HERO_PROMPT =
  "Editorial luxury leadership summit aerial view of Dubai skyline at dusk, golden hour light, dramatic architecture, cinematic wide angle, dark atmospheric moody, 4K photography";

interface HeroProps {
  summit: Summit | null;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 44 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: cubicBezier(0.22, 1, 0.36, 1) },
  },
};

function formatEventDates(start?: string, end?: string): string {
  if (!start) return "";
  const opts: Intl.DateTimeFormatOptions = { month: "long", day: "numeric" };
  const s = new Date(start).toLocaleDateString("en-US", opts);
  if (!end || end === start) {
    return `${s}, ${new Date(start).getFullYear()}`;
  }
  const e = new Date(end).toLocaleDateString("en-US", {
    ...opts,
    year: "numeric",
  });
  return `${s} – ${e}`;
}

export function Hero({ summit }: HeroProps) {
  const name = summit?.name ?? "The Summit";
  const tagline = summit?.tagline;
  const dateStr = formatEventDates(summit?.startDate, summit?.endDate);
  const location = summit?.location;

  return (
    <section
      className="relative flex min-h-screen items-end overflow-hidden bg-[var(--color-obsidian)]"
      aria-label="Hero section"
    >
      {/* Full-bleed hero background — Sanity image when available, rich gradient otherwise */}
      {summit?.heroImage ? (
        <>
          <Image
            src={urlForImage(summit.heroImage)}
            alt={summit.heroImage.alt ?? name}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian)] via-[var(--color-obsidian)]/55 to-[var(--color-obsidian)]/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-obsidian)]/70 to-transparent" />
        </>
      ) : (
        /* AI-generated backdrop with CSS gradient fallback */
        <>
          {/* AI image layer — fades in when ready */}
          <AiImage
            prompt={HERO_PROMPT}
            alt="Summit venue backdrop"
            fill
            className="object-cover object-center opacity-45"
            priority
            fallback={
              /* CSS gradient fallback when AI image not yet loaded */
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 65% 40%, #1a1200 0%, #0A0A0A 60%), radial-gradient(ellipse 50% 80% at 20% 80%, #1e1100 0%, transparent 60%)",
                }}
                aria-hidden="true"
              />
            }
          />
          {/* Gradient overlays — ensure text legibility regardless of image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian)] via-[var(--color-obsidian)]/60 to-[var(--color-obsidian)]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-obsidian)]/80 to-transparent" />
          {/* Gold mesh glow — always on */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 60% 38%, rgba(201,150,58,0.4) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* Decorative gold vertical rule — large breakpoints only */}
      <div
        className="absolute left-[max(2rem,calc(50vw-44rem))] top-[22%] h-[28%] w-px bg-gradient-to-b from-transparent via-[var(--color-gold)]/50 to-transparent hidden xl:block"
        aria-hidden="true"
      />

      {/* Enormous ghost numeral — depth texture */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-[family-name:var(--font-display)] text-[28vw] font-extrabold leading-none text-white/[0.025] select-none pointer-events-none hidden xl:block"
        aria-hidden="true"
      >
        4DX
      </div>

      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-7xl px-4 pb-28 pt-32 sm:px-6 lg:px-8 lg:pb-40"
        >
          {/* Eyebrow — date + location */}
          {(dateStr || location) && (
            <motion.div
              variants={itemVariants}
              className="mb-8 flex flex-wrap items-center gap-3 sm:gap-5"
            >
              <span className="h-px w-8 bg-[var(--color-gold)] flex-shrink-0" aria-hidden="true" />
              {dateStr && (
                <span className="font-[family-name:var(--font-display)] text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
                  {dateStr}
                </span>
              )}
              {dateStr && location && (
                <span className="h-3 w-px bg-white/25" aria-hidden="true" />
              )}
              {location && (
                <span className="font-[family-name:var(--font-display)] text-[11px] font-semibold uppercase tracking-[0.24em] text-white/50">
                  {location}
                </span>
              )}
            </motion.div>
          )}

          {/* Summit name — the dominant typographic element */}
          <motion.h1
            variants={itemVariants}
            className="mb-8 max-w-5xl font-[family-name:var(--font-display)] text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.88] tracking-[-0.03em] text-white"
          >
            {name}
          </motion.h1>

          {/* Tagline in Cormorant italic */}
          {tagline && (
            <motion.p
              variants={itemVariants}
              className="mb-12 max-w-xl font-[family-name:var(--font-serif)] text-[clamp(1.1rem,2.5vw,1.6rem)] italic leading-relaxed text-white/65"
            >
              {tagline}
            </motion.p>
          )}

          {/* Gold rule */}
          <motion.div
            variants={itemVariants}
            className="mb-12 h-px w-20 bg-[var(--color-gold)]"
            aria-hidden="true"
          />

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <Link
              href="/apply"
              className="inline-flex h-14 items-center px-8 bg-[var(--color-gold)] font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-[var(--color-gold-dark)] active:scale-[0.98]"
            >
              Apply to Attend
            </Link>
            <Link
              href="/speakers"
              className="inline-flex h-14 items-center px-8 border border-white/30 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.15em] text-white/80 transition-all duration-200 hover:border-white/60 hover:text-white"
            >
              View Speakers
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="font-[family-name:var(--font-display)] text-[9px] uppercase tracking-[0.3em] text-white/30">
            Scroll
          </span>
          <motion.svg
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            className="text-[var(--color-gold)]"
          >
            <path
              d="M9 2v14M3 10l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      </div>
    </section>
  );
}
