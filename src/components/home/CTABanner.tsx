import Link from "next/link";

export function CTABanner() {
  return (
    <section
      className="relative overflow-hidden bg-[var(--color-gold)] py-20 lg:py-28"
      aria-label="Apply to attend"
    >
      {/* Diagonal stripe texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #000 0, #000 1px, transparent 0, transparent 50%)",
          backgroundSize: "12px 12px",
        }}
        aria-hidden="true"
      />

      {/* Ghost numeral */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-[family-name:var(--font-display)] text-[20vw] font-extrabold leading-none text-white/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        2025
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="mb-4 font-[family-name:var(--font-display)] text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70">
          Limited Seats — Apply Now
        </p>

        <h2 className="mb-6 font-[family-name:var(--font-display)] text-[clamp(2rem,6vw,4rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-white">
          Ready to Lead Differently?
        </h2>

        <p className="mb-10 mx-auto max-w-xl font-[family-name:var(--font-serif)] text-lg italic leading-relaxed text-white/75">
          Applications are reviewed individually. Every accepted attendee is there for a reason.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/apply"
            className="inline-flex h-14 items-center px-10 bg-[var(--color-obsidian)] font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-[#111] active:scale-[0.98]"
          >
            Apply to Attend
          </Link>
          <Link
            href="/faq"
            className="inline-flex h-14 items-center px-10 border border-white/40 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.15em] text-white hover:border-white hover:bg-white/10 transition-all duration-200"
          >
            Read FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
