"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  Bot,
  CircuitBoard,
  Cpu,
  Eye,
  Gauge,
  Radar,
  Satellite,
  Wrench,
} from "lucide-react";

const PILLARS = [
  { icon: Cpu, title: "Autonomy Stack", body: "Perception → planning → control loops built end-to-end." },
  { icon: Eye, title: "Vision Systems", body: "Camera pipelines, SLAM experiments, and field testing." },
  { icon: CircuitBoard, title: "Embedded Lab", body: "MCUs, PCBs, and sensor fusion on real hardware." },
  { icon: Radar, title: "Field Robotics", body: "Ground bots, manipulators, and competition-ready builds." },
];

const MISSIONS = [
  { code: "M-01", title: "Line & Maze Bots", status: "ACTIVE" },
  { code: "M-02", title: "Drone Swarm Ops", status: "QUEUED" },
  { code: "M-03", title: "Arm Telemetry", status: "ACTIVE" },
  { code: "M-04", title: "Rescue Prototype", status: "R&D" },
];

const CREW = [
  { call: "NX-01", role: "Systems Lead" },
  { call: "VX-07", role: "Vision Eng." },
  { call: "HX-12", role: "Hardware" },
  { call: "CX-03", role: "Controls" },
];

export function RoboticsLanding() {
  const [hud, setHud] = useState(true);

  return (
    <main data-landing="robotics" className="robo-root relative min-h-screen overflow-x-hidden">
      <div className="robo-scanlines" aria-hidden />
      <div className="robo-circuit" aria-hidden />

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <span className="robo-badge flex h-10 w-10 items-center justify-center">
            <Bot size={20} />
          </span>
          <div>
            <p className="font-[family-name:var(--font-clash)] text-sm tracking-wide text-[var(--robo-lime)]">
              CU ROBOTICS
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--robo-dim)]">
              Lab // Lucknow Node
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--robo-dim)] md:flex">
          <a href="#ops" className="hover:text-[var(--robo-cyan)]">
            Ops
          </a>
          <a href="#missions" className="hover:text-[var(--robo-cyan)]">
            Missions
          </a>
          <a href="#crew" className="hover:text-[var(--robo-cyan)]">
            Crew
          </a>
          <a href="#uplink" className="hover:text-[var(--robo-cyan)]">
            Uplink
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setHud((v) => !v)}
          className="robo-chip font-mono text-[10px] uppercase tracking-[0.18em]"
        >
          HUD {hud ? "ON" : "OFF"}
        </button>
      </header>

      <section className="relative z-10 mx-auto grid max-w-6xl gap-10 px-6 pb-24 pt-10 md:grid-cols-[1.15fr_0.85fr] md:items-center md:px-8 md:pt-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--robo-cyan)]"
          >
            // systems online · chassis unlocked
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-[family-name:var(--font-clash)] text-[clamp(3.4rem,10vw,7.2rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-[var(--robo-white)]"
          >
            BUILD
            <br />
            <span className="robo-glitch">MACHINES</span>
            <br />
            THAT MOVE.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[var(--robo-dim)] md:text-lg"
          >
            Chandigarh University robotics frontline — wire, code, and field-test autonomous systems
            with a crew that ships hardware, not just slides.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#uplink" className="robo-btn-primary">
              Request Access
            </a>
            <a href="#missions" className="robo-btn-ghost">
              View Missions
            </a>
            <Link href="/ecell" className="robo-btn-ghost">
              Switch to E-Cell →
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className={`robo-hud relative aspect-square max-w-md ${hud ? "" : "opacity-50"}`}
        >
          <div className="robo-hud-frame absolute inset-0" />
          <div className="absolute inset-[12%] flex flex-col justify-between p-4">
            <div className="flex items-start justify-between font-mono text-[10px] text-[var(--robo-cyan)]">
              <span>NODE.CU.LKO</span>
              <span className="animate-pulse">● LIVE</span>
            </div>
            <div className="flex flex-1 items-center justify-center">
              <div className="robo-core relative flex h-40 w-40 items-center justify-center">
                <Satellite className="text-[var(--robo-lime)]" size={56} />
                <span className="robo-ring" />
                <span className="robo-ring delay" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-[var(--robo-dim)]">
              <div className="robo-meter">
                <Gauge size={12} /> PWR 98%
              </div>
              <div className="robo-meter">
                <Cpu size={12} /> CPU 61%
              </div>
              <div className="robo-meter">
                <Wrench size={12} /> SYS OK
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="ops" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-8">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--robo-lime)]">
          // operations
        </p>
        <h2 className="font-[family-name:var(--font-clash)] text-3xl md:text-5xl">
          Four stacks. One lab.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="robo-card"
              >
                <Icon className="mb-4 text-[var(--robo-cyan)]" size={22} />
                <h3 className="font-[family-name:var(--font-clash)] text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--robo-dim)]">{item.body}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="missions" className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:px-8">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--robo-cyan)]">
          // mission board
        </p>
        <h2 className="font-[family-name:var(--font-clash)] text-3xl md:text-5xl">Active deployments</h2>
        <div className="mt-8 overflow-hidden rounded-[12px] border border-[var(--robo-line)]">
          {MISSIONS.map((m, i) => (
            <div
              key={m.code}
              className={`grid grid-cols-[100px_1fr_100px] items-center gap-3 px-5 py-4 font-mono text-sm md:grid-cols-[120px_1fr_120px] ${
                i % 2 === 0 ? "bg-[var(--robo-panel)]" : "bg-transparent"
              } border-b border-[var(--robo-line)] last:border-b-0`}
            >
              <span className="text-[var(--robo-lime)]">{m.code}</span>
              <span className="text-[var(--robo-white)]">{m.title}</span>
              <span className="text-right text-[var(--robo-cyan)]">{m.status}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="crew" className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:px-8">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--robo-lime)]">
          // crew roster
        </p>
        <h2 className="font-[family-name:var(--font-clash)] text-3xl md:text-5xl">Call signs</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREW.map((c, i) => (
            <motion.div
              key={c.call}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="robo-card text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[10px] border border-[var(--robo-cyan)]/40 bg-black/40 font-[family-name:var(--font-clash)] text-lg text-[var(--robo-cyan)]">
                {c.call.split("-")[0]}
              </div>
              <p className="font-mono text-[var(--robo-lime)]">{c.call}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--robo-dim)]">{c.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="uplink" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-8">
        <div className="robo-card signal-edge grid gap-8 p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--robo-cyan)]">
              // uplink
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-clash)] text-3xl md:text-4xl">
              Plug into the lab.
            </h2>
            <p className="mt-4 text-[var(--robo-dim)]">
              Want chassis time, mentorship, or a competition squad? Drop a signal.
            </p>
          </div>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input className="robo-input" placeholder="Call sign / name" />
            <input className="robo-input" type="email" placeholder="uplink@email.com" />
            <textarea className="robo-input min-h-[100px]" placeholder="What do you want to build?" />
            <button type="submit" className="robo-btn-primary w-full">
              Transmit
            </button>
          </form>
        </div>
        <p className="mt-10 text-center font-mono text-[11px] text-[var(--robo-dim)]">
          © {new Date().getFullYear()} CU Robotics Node · refresh home to alternate with E-Cell ·{" "}
          <Link href="/ecell" className="text-[var(--robo-cyan)]">
            /ecell
          </Link>{" "}
          ·{" "}
          <Link href="/robotics" className="text-[var(--robo-lime)]">
            /robotics
          </Link>
        </p>
      </section>
    </main>
  );
}
