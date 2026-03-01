import type { Metadata } from "next";
import { getFaq } from "@/lib/sanity/queries";
import { MOCK_FAQS } from "@/lib/mock/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to the most common questions about the summit — registration, travel, and more.",
};

export default async function FaqPage() {
  const faqsRaw = await getFaq();
  const faqs = faqsRaw.length > 0 ? faqsRaw : MOCK_FAQS;

  return (
    <section className="bg-[var(--color-ivory)] pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          headline="Questions & Answers"
          subtext="Everything you need to know before you arrive."
          align="center"
        />

        <div className="mt-16">
          <FaqAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
