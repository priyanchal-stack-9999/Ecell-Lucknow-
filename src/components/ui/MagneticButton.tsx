"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/utils/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "ghost";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

export function MagneticButton({
  children,
  className,
  href,
  variant = "primary",
  type = "button",
  onClick,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  };

  const styles = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-[10px] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] transition-[box-shadow,transform,background] duration-200 will-change-transform",
    variant === "primary" &&
      "bg-[var(--signal)] text-white signal-shadow hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_0_var(--signal)]",
    variant === "ghost" &&
      "panel text-[var(--chalk)] signal-shadow-blue hover:bg-[var(--panel-lift)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_0_var(--foundry)]",
    className,
  );

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        data-cursor="hover"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={styles}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      data-cursor="hover"
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={styles}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
