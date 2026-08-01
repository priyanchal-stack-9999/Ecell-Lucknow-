"use client";

import { EcellLanding } from "@/components/landings/EcellLanding";
import { useEffect } from "react";

export default function EcellPage() {
  useEffect(() => {
    document.documentElement.dataset.landing = "ecell";
    return () => {
      delete document.documentElement.dataset.landing;
    };
  }, []);

  return <EcellLanding />;
}
