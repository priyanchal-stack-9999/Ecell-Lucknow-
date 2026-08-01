"use client";

import { WHY_JOIN } from "@/constants/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Rocket, Users, Handshake, Cpu, Trophy, GraduationCap, Briefcase, Sparkles } from "lucide-react";

const ICONS = [Rocket, Handshake, Users, Cpu, Trophy, GraduationCap, Briefcase, Sparkles];

export function WhyJoin() {
  return (
    <section id="initiatives" className="relative px-6 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why join"
          title="Everything a founder-in-training needs."
          body="Eight pillars. One community. Built to take you from curiosity to conviction."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_JOIN.map((item, i) => {
            const Icon = ICONS[i] ?? Sparkles;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <GlassCard className="h-full">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-[var(--signal)] text-white signal-shadow">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-[family-name:var(--font-clash)] text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--mute)]">{item.body}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
