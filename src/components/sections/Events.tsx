"use client";

import { EVENTS } from "@/constants/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { useState } from "react";

export function Events() {
  const [tab, setTab] = useState<"Upcoming" | "Past" | "Featured">("Upcoming");

  return (
    <section id="events" className="relative px-6 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Events" title="Stay in the loop." />
        <div className="mb-10 flex flex-wrap gap-2">
          {(["Upcoming", "Past", "Featured"] as const).map((t) => (
            <button
              key={t}
              type="button"
              data-cursor="hover"
              onClick={() => setTab(t)}
              className={`rounded-[10px] px-5 py-2 text-sm font-semibold transition ${
                tab === t
                  ? "bg-[var(--signal)] text-white signal-shadow"
                  : "panel text-[var(--mute)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {EVENTS.filter((e) => (tab === "Past" ? false : tab === "Featured" ? e.tag === "Featured" : true)).map(
            (event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <GlassCard className="overflow-hidden p-0">
                  <div className="h-40 bg-[linear-gradient(135deg,var(--signal)_0%,var(--foundry)_100%)]" />
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--foundry)]">{event.date}</p>
                    <h3 className="mt-2 font-[family-name:var(--font-clash)] text-xl">{event.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--mute)]">{event.blurb}</p>
                    <div className="mt-6 flex gap-3">
                      <MagneticButton className="!px-4 !py-2 text-xs">Register</MagneticButton>
                      <MagneticButton href="#contact" variant="ghost" className="!px-4 !py-2 text-xs">
                        Know More
                      </MagneticButton>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ),
          )}
          {tab === "Past" ? (
            <p className="text-[var(--mute)] md:col-span-3">Past events archive coming soon.</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
