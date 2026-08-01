"use client";

import { useEffect, useState } from "react";
import { EcellLanding } from "@/components/landings/EcellLanding";
import { RoboticsLanding } from "@/components/landings/RoboticsLanding";

const KEY = "cu-landing-variant";

type Variant = "ecell" | "robotics";

export function LandingAlternator() {
  const [variant, setVariant] = useState<Variant | null>(null);

  useEffect(() => {
    const last = window.localStorage.getItem(KEY) as Variant | null;
    const next: Variant = last === "ecell" ? "robotics" : "ecell";
    window.localStorage.setItem(KEY, next);
    setVariant(next);
    document.documentElement.dataset.landing = next;
  }, []);

  if (!variant) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0c0d10] font-mono text-xs tracking-[0.2em] text-[#8b93a7]">
        BOOTING INTERFACE…
      </div>
    );
  }

  return variant === "robotics" ? <RoboticsLanding /> : <EcellLanding />;
}
