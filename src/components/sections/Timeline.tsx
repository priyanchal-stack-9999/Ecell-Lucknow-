"use client";

import { TIMELINE } from "@/constants/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export function Timeline() {
  return (
    <section id="hub" className="relative px-6 py-28 md:px-8">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-64 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,78,0,0.18),transparent_65%)]" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Mission path"
          title="From idea to global startup."
          body="A clear runway — each stage designed to compound conviction."
        />
        <div className="relative">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-[var(--signal)] via-[var(--foundry)] to-[var(--volt)] md:block" />
          <div className="grid gap-8 md:grid-cols-6">
            {TIMELINE.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative"
              >
                <div className="mb-5 h-3 w-3 rounded-[3px] bg-[var(--signal)] md:mx-auto" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--foundry)] md:text-center">
                  Stage 0{i + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-clash)] text-xl text-[var(--chalk)] md:text-center">
                  {step}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
