"use client";

import { TESTIMONIALS } from "@/constants/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export function Testimonials() {
  return (
    <section className="relative px-6 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Voices" title="Founders. Mentors. Members." />
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, rotateY: -12, y: 20 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <GlassCard className="h-full">
                <p className="text-lg leading-relaxed text-[var(--chalk)]/90">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-8">
                  <p className="font-[family-name:var(--font-clash)] text-base">{t.name}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--foundry)]">{t.role}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
