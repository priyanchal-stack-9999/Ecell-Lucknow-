"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="mb-14 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mb-4 flex items-center gap-3"
      >
        <span className="volt-rule" />
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--signal)]">
          {eyebrow}
        </p>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: 0.05 }}
        className="font-[family-name:var(--font-clash)] text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--chalk)] md:text-5xl"
      >
        {title}
      </motion.h2>
      {body ? (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.1 }}
          className="mt-5 text-base leading-relaxed text-[var(--mute)] md:text-lg"
        >
          {body}
        </motion.p>
      ) : null}
    </div>
  );
}
