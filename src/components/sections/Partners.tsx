"use client";

import { PARTNERS } from "@/constants/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Partners() {
  const row = [...PARTNERS, ...PARTNERS];
  return (
    <section id="partners" className="relative overflow-hidden px-6 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Partners" title="Ecosystem allies." />
      </div>
      <div className="relative mt-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#070b16] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#070b16] to-transparent" />
        <div className="marquee-track gap-4 px-4">
          {row.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="panel flex h-20 min-w-[180px] items-center justify-center rounded-2xl px-8 text-sm font-semibold tracking-wide text-[var(--chalk)]/80 shadow-[0_0_24px_rgba(255,78,0,0.12)]"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
