"use client";

import { RoboticsLanding } from "@/components/landings/RoboticsLanding";
import { useEffect } from "react";

export default function RoboticsPage() {
  useEffect(() => {
    document.documentElement.dataset.landing = "robotics";
    return () => {
      delete document.documentElement.dataset.landing;
    };
  }, []);

  return <RoboticsLanding />;
}
