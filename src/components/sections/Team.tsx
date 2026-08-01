"use client";

import { TEAM } from "@/constants/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export function Team() {
  return (
    <section id="team" className="relative px-6 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Team"
          title="The six people steering this season."
          body="Student operators across leadership, marketing, events, and tech."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              data-cursor="hover"
              className="panel group rounded-[14px] p-7 text-center transition hover:border-[var(--signal)] hover:shadow-[6px_6px_0_0_var(--signal)]"
            >
              <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[10px] bg-[conic-gradient(from_120deg,var(--signal),var(--foundry),var(--volt),var(--signal))] p-[2px] transition group-hover:scale-105">
                <div className="flex h-full w-full items-center justify-center rounded-[8px] bg-[var(--panel)] font-[family-name:var(--font-clash)] text-2xl">
                  {member.initials}
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-clash)] text-xl">{member.name}</h3>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[var(--foundry)]">{member.role}</p>
              <div className="mt-5 flex justify-center gap-3 text-xs text-[var(--mute)]">
                <a href="#" className="rounded-[8px] border border-[var(--line)] px-3 py-2 hover:border-[var(--foundry)]">
                  in
                </a>
                <a href="#" className="rounded-[8px] border border-[var(--line)] px-3 py-2 hover:border-[var(--signal)]">
                  ig
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
