"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const bracket = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let x = mx;
    let y = my;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      hovering = Boolean(t?.closest("a, button, [data-cursor='hover']"));
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    let frame = 0;
    const loop = () => {
      x += (mx - x) * 0.28;
      y += (my - y) * 0.28;
      if (bracket.current) {
        const s = hovering ? 1.45 : 1;
        bracket.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s})`;
        bracket.current.style.borderColor = hovering ? "#ff4e00" : "#1b4dff";
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div
      ref={bracket}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-8 w-8 border-2 border-[#1b4dff] md:block"
      style={{ boxShadow: "inset 0 0 0 1px rgba(232,197,71,0.25)" }}
    />
  );
}
