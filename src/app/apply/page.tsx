import type { Metadata } from "next";
import { getSummit } from "@/lib/sanity/queries";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ApplicationForm } from "@/components/apply/ApplicationForm";

export async function generateMetadata(): Promise<Metadata> {
  const summit = await getSummit();
  return {
    title: summit ? `Apply — ${summit.name}` : "Apply",
    description:
      "Submit your application to attend the summit. Limited seats available.",
    robots: { index: false }, // keep application page out of search index
  };
}

export default async function ApplyPage() {
  const summit = await getSummit();

  // ── Registration closed guard ──────────────────────────────────────────────
  if (summit && !summit.registrationOpen) {
    return (
      <section className="bg-[var(--color-ivory)] pb-24 pt-32">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="border border-[var(--color-border)] bg-white px-8 py-16 text-center">
            {/* Gold accent */}
            <span className="mb-6 inline-block h-px w-12 bg-[var(--color-gold)]" />

            <p className="mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Registration
            </p>
            <h1 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-obsidian)]">
              Applications are closed
            </h1>
            <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-ink)]/70">
              Registration for this summit has closed. Follow us for
              announcements about future events.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[var(--color-ivory)] pb-24 pt-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Applications"
          headline="Request Your Seat"
          subtext="Fill in your details below. We'll review your application and be in touch within 5–7 business days."
          align="center"
        />

        {/* Form card */}
        <div className="mt-14 border border-[var(--color-border)] bg-white px-6 py-10 sm:px-10">
          <ApplicationForm />
        </div>

        {/* Capacity note */}
        <p className="mt-6 text-center font-[family-name:var(--font-body)] text-xs text-[var(--color-silver)]">
          Seating is strictly limited. Early applications are reviewed first.
        </p>
      </div>
    </section>
  );
}
