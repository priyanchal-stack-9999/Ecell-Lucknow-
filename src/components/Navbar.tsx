"use client";

import { NAV_LINKS } from "@/constants/content";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed inset-x-0 top-0 z-[100] px-5 py-4 md:px-8"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-[12px] px-4 py-3 transition-colors ${
            scrolled ? "panel signal-shadow" : ""
          }`}
        >
          <a href="#home" className="flex items-center gap-3" data-cursor="hover">
            <span className="relative h-9 w-9 overflow-hidden rounded-[8px] bg-[var(--chalk)] signal-shadow">
              <Image src="/ecell-logo.png" alt="E-Cell logo" fill className="object-cover scale-110" />
            </span>
            <span className="font-[family-name:var(--font-clash)] text-sm font-semibold tracking-wide md:text-base">
              E-CELL <span className="text-[var(--mute)]">CU</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="hover"
                className="group relative rounded-[8px] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--mute)] transition hover:bg-[var(--panel-lift)] hover:text-[var(--chalk)]"
              >
                {link.label}
                <span className="absolute inset-x-3 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-[var(--signal)] transition group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <button
            type="button"
            data-cursor="hover"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="panel rounded-[10px] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] lg:hidden"
          >
            Menu
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[var(--ink)]/95"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-[family-name:var(--font-clash)] text-lg">E-CELL</span>
              <button
                type="button"
                data-cursor="hover"
                onClick={() => setOpen(false)}
                className="panel rounded-[10px] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em]"
              >
                Close
              </button>
            </div>
            <div className="flex flex-col gap-1 px-6 pt-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-[var(--line)] py-4 text-2xl font-semibold"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
