import { SectionHeader } from "@/components/ui/SectionHeader";

// ─── Custom SVG icons — architectural, editorial style ────────────────────────

function IconPeers() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="14" cy="13" r="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="26" cy="13" r="5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M4 34c0-6.627 4.477-12 10-12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M26 22c5.523 0 10 5.373 10 12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M14 22h12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="2 2"
      />
      <circle cx="20" cy="22" r="2.5" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

function IconInsight() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="9" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20" cy="20" r="4" stroke="currentColor" strokeWidth="1.4" />
      <line x1="20" y1="4" x2="20" y2="10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="20" y1="30" x2="20" y2="36" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="4" y1="20" x2="10" y2="20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="30" y1="20" x2="36" y2="20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="20" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconCatalyst() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M22 6L12 22h9l-3 12 12-18h-9L22 6z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconLegacy() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 5L6 12v10c0 8.284 5.999 13.732 14 16 8-2.268 14-7.716 14-16V12L20 5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M14 20l4 4 8-8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const reasons = [
  {
    icon: <IconPeers />,
    title: "Curated Peer Network",
    body: "Every seat is selected. You will not find a more intentionally assembled room of 300 founders, investors, and executives in this region.",
  },
  {
    icon: <IconInsight />,
    title: "Actionable Intelligence",
    body: "No panels for the sake of panels. Every session is engineered to deliver at least one concrete insight you can act on the following week.",
  },
  {
    icon: <IconCatalyst />,
    title: "Career-Defining Conversations",
    body: "Former attendees cite chance hallway conversations as pivotal moments in their careers. We design for those moments — not against them.",
  },
  {
    icon: <IconLegacy />,
    title: "A Reputation for Trust",
    body: "Chatham House rules apply throughout. What is said at the summit stays at the summit — which is precisely why people speak freely here.",
  },
];

export function WhyAttend() {
  return (
    <section className="bg-[var(--color-obsidian)] py-24 lg:py-36" aria-label="Why attend">
      {/* Subtle grain */}
      <div
        className="absolute pointer-events-none opacity-[0.03] inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Apex Summit"
          headline="Built for the 1% of Leaders Who Refuse to Plateau"
          align="center"
          light
        />

        <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon, title, body }) => (
            <div
              key={title}
              className="group relative bg-[var(--color-obsidian)] p-8 lg:p-10 hover:bg-[#111] transition-colors duration-300"
            >
              {/* Gold left rule on hover */}
              <div className="absolute left-0 top-8 bottom-8 w-[2px] bg-[var(--color-gold)] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-400" />

              <div className="mb-6 text-[var(--color-gold)]">{icon}</div>
              <h3 className="mb-3 font-[family-name:var(--font-display)] text-base font-bold uppercase tracking-[0.08em] text-white">
                {title}
              </h3>
              <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-white/55">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
