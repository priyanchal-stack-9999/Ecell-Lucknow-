"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28 md:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(255,78,0,0.2),transparent_55%)]" />
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build together."
            body="Membership, partnerships, press — reach out any way that's convenient."
          />
          <div className="space-y-4 text-sm text-[var(--mute)]">
            <a href="mailto:ecell@culucknow.edu.in" data-cursor="hover" className="block hover:text-[var(--chalk)]">
              ecell@culucknow.edu.in
            </a>
            <p>LinkedIn — E-Cell CU Lucknow</p>
            <p>Instagram — @ecell.culko</p>
          </div>
        </div>
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="panel signal-shadow rounded-[14px] p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="mb-5 block text-xs uppercase tracking-[0.18em] text-[var(--mute)]">
            Name
            <input
              className="mt-2 w-full rounded-xl border border-[var(--line)] bg-black/30 px-4 py-3 text-sm text-[var(--chalk)] outline-none focus:border-[var(--signal)]"
              placeholder="Your name"
            />
          </label>
          <label className="mb-5 block text-xs uppercase tracking-[0.18em] text-[var(--mute)]">
            Email
            <input
              type="email"
              className="mt-2 w-full rounded-xl border border-[var(--line)] bg-black/30 px-4 py-3 text-sm text-[var(--chalk)] outline-none focus:border-[var(--signal)]"
              placeholder="you@example.com"
            />
          </label>
          <label className="mb-6 block text-xs uppercase tracking-[0.18em] text-[var(--mute)]">
            Message
            <textarea
              rows={4}
              className="mt-2 w-full rounded-xl border border-[var(--line)] bg-black/30 px-4 py-3 text-sm text-[var(--chalk)] outline-none focus:border-[var(--signal)]"
              placeholder="Tell us what's on your mind"
            />
          </label>
          <MagneticButton type="submit" className="w-full">
            Send Message
          </MagneticButton>
        </motion.form>
      </div>
    </section>
  );
}
