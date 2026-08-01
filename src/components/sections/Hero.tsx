"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Image from "next/image";
import { MagneticButton } from "@/components/ui/MagneticButton";

const ShaderCanvas = dynamic(
  () => import("@/components/ShaderCanvas").then((m) => m.ShaderCanvas),
  { ssr: false },
);

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      <ShaderCanvas />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[1.2fr_0.8fr] md:items-end md:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="volt-rule" />
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-[var(--signal)]">
              Foundry for student founders · CU Lucknow
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-[family-name:var(--font-clash)] text-[clamp(4.2rem,13vw,9.8rem)] font-semibold leading-[0.86] tracking-[-0.045em]"
          >
            <span className="gradient-text">E-CELL</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-lg font-[family-name:var(--font-clash)] text-2xl leading-tight text-[var(--chalk)] md:text-[2rem]"
          >
            Build before you&apos;re ready.
            <span className="text-[var(--signal)]"> Ship</span> before they believe you.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--mute)] md:text-lg"
          >
            Chandigarh University&apos;s entrepreneurship cell — where ideas get heat, pressure,
            mentors, and a runway. Not inspiration theater. Real ventures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton href="#contact">Join the Foundry</MagneticButton>
            <MagneticButton href="#events" variant="ghost">
              See What&apos;s Next
            </MagneticButton>
            <MagneticButton href="/robotics" variant="ghost">
              Robotics Lab →
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="panel signal-shadow corner-marks relative overflow-hidden rounded-[14px] p-4">
            <div className="absolute left-0 top-0 h-1 w-full bg-[linear-gradient(90deg,var(--signal),var(--foundry),var(--volt))]" />
            <div className="relative overflow-hidden rounded-[10px] bg-[var(--chalk)]">
              <Image
                src="/ecell-logo.png"
                alt="E-Cell Chandigarh University"
                width={720}
                height={720}
                priority
                className="h-auto w-full"
              />
            </div>
            <div className="relative mt-4 grid grid-cols-2 gap-3">
              <div className="panel-lift rounded-[10px] p-4">
                <p className="font-[family-name:var(--font-clash)] text-2xl text-[var(--signal)]">06</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--mute)]">Core leads</p>
              </div>
              <div className="panel-lift rounded-[10px] p-4">
                <p className="font-[family-name:var(--font-clash)] text-2xl text-[var(--foundry)]">2025</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--mute)]">Build season</p>
              </div>
            </div>
            <p className="relative mt-4 text-center text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--mute)]">
              Ignite · Scale · Innovate
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
