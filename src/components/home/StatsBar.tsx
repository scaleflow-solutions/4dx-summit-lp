"use client";

import { animate, motion, useInView, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 300, suffix: "+", label: "Curated Attendees" },
  { value: 2, suffix: " Days", label: "Intensive Programme" },
  { value: 18, suffix: "+", label: "World-Class Speakers" },
  { value: 27, suffix: "", label: "Countries Represented" },
];

function CounterNumber({ to, delay }: { to: number; delay: number }) {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = count.on("change", (v) => setDisplay(Math.round(v)));
    const controls = animate(count, to, {
      duration: 1.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [count, to, delay]);

  return <>{display}</>;
}

function StatItem({
  value,
  suffix,
  label,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const delay = index * 0.12;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center px-6 py-10 border-r border-[var(--color-border)] last:border-r-0"
    >
      <span className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em] text-[var(--color-obsidian)]">
        <CounterNumber to={value} delay={delay} />
        <span className="text-[var(--color-gold)]">{suffix}</span>
      </span>
      <span className="mt-2 font-[family-name:var(--font-display)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-silver)]">
        {label}
      </span>
    </motion.div>
  );
}

export function StatsBar() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-white border-y border-[var(--color-border)]"
      aria-label="Summit at a glance"
    >
      {inView && (
        <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
