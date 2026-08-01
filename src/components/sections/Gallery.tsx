"use client";

import { GALLERY } from "@/constants/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative px-6 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Gallery" title="Moments from the build." />
        <div className="grid auto-rows-[140px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {GALLERY.map((item, i) => (
            <motion.button
              key={item.tag}
              type="button"
              data-cursor="hover"
              onClick={() => setActive(item.tag)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[linear-gradient(145deg,#101522,#1a1430)] text-left ${
                item.span === "lg"
                  ? "col-span-2 row-span-2"
                  : item.span === "md"
                    ? "col-span-2"
                    : ""
              }`}
            >
              <div
                className={`absolute inset-0 opacity-70 transition duration-500 group-hover:scale-110 ${
                  i % 3 === 0
                    ? "bg-[radial-gradient(circle_at_30%_20%,var(--signal),transparent_55%)]"
                    : i % 3 === 1
                      ? "bg-[radial-gradient(circle_at_70%_30%,var(--foundry),transparent_55%)]"
                      : "bg-[radial-gradient(circle_at_40%_70%,#e11d2e,transparent_55%)]"
                }`}
              />
              <span className="absolute bottom-3 left-4 text-xs uppercase tracking-[0.18em] text-[var(--chalk)]/80">
                {item.tag}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="panel max-w-lg rounded-[14px] p-10 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--foundry)]">Gallery</p>
              <h3 className="mt-4 font-[family-name:var(--font-clash)] text-3xl">{active}</h3>
              <p className="mt-3 text-sm text-[var(--mute)]">Photo archive will live here.</p>
              <button
                type="button"
                data-cursor="hover"
                onClick={() => setActive(null)}
                className="mt-8 rounded-[10px] bg-white px-5 py-2 text-sm font-semibold text-[#070b16]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
