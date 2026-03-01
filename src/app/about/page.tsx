import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import { getPage } from "@/lib/sanity/queries";
import { MOCK_ABOUT_PAGE } from "@/lib/mock/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = (await getPage("about")) ?? MOCK_ABOUT_PAGE;
  return {
    title: page.seoTitle ?? page.title,
    description: page.seoDescription,
  };
}

const ptComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-6 font-[family-name:var(--font-body)] text-[length:var(--font-size-base)] leading-[1.9] text-[var(--color-ink)]/80">
        {children}
      </p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="mb-4 mt-12 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.015em] text-[var(--color-obsidian)]">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="mb-3 mt-8 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-obsidian)]">
        {children}
      </h3>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="my-8 border-l-2 border-[var(--color-gold)] pl-6 font-[family-name:var(--font-serif)] text-xl italic text-[var(--color-ink)]/70">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mb-6 space-y-2 font-[family-name:var(--font-body)] text-[length:var(--font-size-base)] leading-relaxed text-[var(--color-ink)]/80">
        {children}
      </ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mb-6 list-decimal space-y-2 pl-5 font-[family-name:var(--font-body)] text-[length:var(--font-size-base)] leading-relaxed text-[var(--color-ink)]/80">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <li className="flex gap-3">
        <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-gold)]" aria-hidden="true" />
        <span>{children}</span>
      </li>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <li>{children}</li>
    ),
  },
};

export default async function AboutPage() {
  const page = (await getPage("about")) ?? MOCK_ABOUT_PAGE;

  return (
    <article className="bg-[var(--color-ivory)] pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <header className="mb-16 border-b border-[var(--color-border)] pb-12">
          <p className="mb-5 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)]">
            About
          </p>
          <div className="mb-5 h-px w-12 bg-[var(--color-gold)]" aria-hidden="true" />
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.025em] text-[var(--color-obsidian)]">
            {page.title}
          </h1>
        </header>

        {/* Page content */}
        <div>
          <PortableText value={page.content} components={ptComponents} />
        </div>
      </div>
    </article>
  );
}
