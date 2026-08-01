"use client";

import { ABOUT_CARDS } from "@/constants/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="An operating system for student founders."
          body="Not a notice board. A launchpad — infrastructure for ideas that deserve more than applause."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.04 }}
            >
              <GlassCard className="h-full min-h-[180px]">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--signal)]">
                  0{i + 1}
                </p>
                <h3 className="font-[family-name:var(--font-clash)] text-xl text-[var(--chalk)]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--mute)]">{card.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
