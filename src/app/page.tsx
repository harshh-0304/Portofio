"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import BootSequence from "@/components/BootSequence";
import MainDashboard from "@/components/MainDashboard";

const BOOT_STORAGE_KEY = "harsh_os_booted";

export default function Home() {
  const [showBoot, setShowBoot] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyBooted = sessionStorage.getItem(BOOT_STORAGE_KEY) === "1";

    if (prefersReducedMotion || alreadyBooted) {
      const timer = setTimeout(() => setShowBoot(false), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleComplete = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
    }
    setShowBoot(false);
  }, []);

  const handleReplayBoot = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(BOOT_STORAGE_KEY);
    }
    setShowBoot(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showBoot && <BootSequence key="boot" onComplete={handleComplete} />}
      </AnimatePresence>
      <MainDashboard onReplayBoot={handleReplayBoot} />
    </MotionConfig>
  );
}
