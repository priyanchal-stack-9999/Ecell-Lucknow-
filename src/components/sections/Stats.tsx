"use client";

import { STATS } from "@/constants/content";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({
  value,
  suffix,
  prefix,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${prefix ?? ""}${Math.round(v)}${suffix ?? ""}`;
    });
    return () => unsub();
  }, [spring, prefix, suffix]);

  return <span ref={ref}>{`${prefix ?? ""}0${suffix ?? ""}`}</span>;
}

export function Stats() {
  return (
    <section className="relative px-6 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-4 rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-8 signal-shadow md:grid-cols-5 md:p-10">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="text-center md:text-left"
          >
            <p className="font-[family-name:var(--font-clash)] text-3xl text-[var(--chalk)] md:text-4xl">
              <Counter value={stat.value} suffix={stat.suffix} prefix={"prefix" in stat ? stat.prefix : undefined} />
            </p>
            <p className="mt-2 text-sm text-[var(--mute)]">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
