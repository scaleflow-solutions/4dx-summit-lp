import type { Metadata } from "next";
import { getAgenda, getSummit } from "@/lib/sanity/queries";
import { MOCK_AGENDA, MOCK_SUMMIT } from "@/lib/mock/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AgendaDayTabs } from "@/components/agenda/AgendaDayTabs";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Explore the full schedule of keynotes, panels, and workshops at the summit.",
};

export default async function AgendaPage() {
  const [agendaRaw, summitRaw] = await Promise.all([getAgenda(), getSummit()]);
  const agenda = agendaRaw.length > 0 ? agendaRaw : MOCK_AGENDA;
  const summit = summitRaw ?? MOCK_SUMMIT;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: summit.name,
    subEvent: agenda.map((item) => ({
      "@type": "Event",
      name: item.title,
      startDate: `${item.day}T${item.startTime}`,
      endDate: `${item.day}T${item.endTime}`,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      ...(item.speaker
        ? { performer: { "@type": "Person", name: item.speaker.name } }
        : {}),
    })),
  };

  return (
    <section className="bg-[var(--color-ivory)] pb-24 pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Schedule"
          headline="The Full Agenda"
          subtext="Every session, keynote, and networking opportunity — planned for your growth."
          align="center"
        />

        <div className="mt-16">
          <AgendaDayTabs items={agenda} />
        </div>
      </div>
    </section>
  );
}
