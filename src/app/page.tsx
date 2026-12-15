"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import BootSequence from "@/components/BootSequence";
import MainDashboard from "@/components/MainDashboard";

const BOOT_STORAGE_KEY = "harsh_os_booted";

export default function Home() {
  const [bootState, setBootState] = useState<"checking" | "boot" | "ready">("checking");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyBooted = sessionStorage.getItem(BOOT_STORAGE_KEY) === "1";
    const timer = setTimeout(
      () => setBootState(prefersReducedMotion || alreadyBooted ? "ready" : "boot"),
      0
    );
    return () => clearTimeout(timer);
  }, []);

  const handleComplete = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
    }
    setBootState("ready");
  }, []);

  const handleReplayBoot = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(BOOT_STORAGE_KEY);
    }
    setBootState("boot");
  }, []);

  const showBoot = bootState === "boot";

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showBoot && <BootSequence key="boot" onComplete={handleComplete} />}
      </AnimatePresence>
      <div inert={showBoot || undefined}>
        <MainDashboard onReplayBoot={handleReplayBoot} />
      </div>
    </MotionConfig>
  );
}
