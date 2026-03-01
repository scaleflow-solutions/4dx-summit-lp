"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log to monitoring service in production
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-ivory)] px-4 text-center">
      {/* Gold accent */}
      <span className="mb-8 block h-px w-12 bg-[var(--color-gold)]" aria-hidden="true" />

      <p className="mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
        Something went wrong
      </p>

      <h1 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-obsidian)]">
        An unexpected error occurred
      </h1>

      <p className="mb-8 max-w-md font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-ink)]/70">
        We apologise for the inconvenience. Please try refreshing the page or
        return to the home page.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={reset}
          className="border border-[var(--color-obsidian)] bg-transparent px-6 py-3 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-obsidian)] transition-colors hover:bg-[var(--color-obsidian)] hover:text-white"
        >
          Try Again
        </button>
        <a
          href="/"
          className="bg-[var(--color-gold)] px-6 py-3 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90"
        >
          Go Home
        </a>
      </div>
    </section>
  );
}
