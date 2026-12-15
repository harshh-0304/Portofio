"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { bootLines, profile } from "@/lib/data";

interface Props {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);
  const completedRef = useRef(false);

  const finishBoot = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLButtonElement && e.key !== "Escape") {
        return;
      }
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        finishBoot();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finishBoot]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(
      setTimeout(() => {
        setScanComplete(true);
      }, 280)
    );

    bootLines.forEach((line, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleLines((prev) => (prev.includes(i) ? prev : [...prev, i]));
          setProgress(Math.round(((i + 1) / bootLines.length) * 100));
        }, line.delay)
      );
    });

    const lastDelay = bootLines[bootLines.length - 1].delay;
    timers.push(
      setTimeout(() => {
        finishBoot();
      }, lastDelay + 420)
    );

    return () => timers.forEach(clearTimeout);
  }, [finishBoot]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center boot-terminal"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.01 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      role="status"
      aria-live="polite"
      aria-label="System initialization"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,212,255,0.015) 2px, rgba(0,212,255,0.015) 4px)",
        }}
      />

      <div className="md:hidden relative z-10 w-full flex flex-col items-center px-6 max-w-sm">
        <motion.div
          className="flex items-center gap-2.5 mb-8"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-base font-bold text-cyan-400"
            style={{
              background: "rgba(0,212,255,0.12)",
              border: "1px solid rgba(0,212,255,0.35)",
              boxShadow: "0 0 20px rgba(0,212,255,0.2)",
            }}
          >
            H
          </div>
          <span className="font-mono text-sm text-cyan-300/80 tracking-[0.3em]">HARSH.OS</span>
        </motion.div>

        <div className="w-full font-mono text-xs space-y-2 mb-6 min-h-[140px]">
          {bootLines.map((line, i) =>
            visibleLines.includes(i) ? (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={
                  i === bootLines.length - 1
                    ? "neon-green font-bold tracking-widest"
                    : i === bootLines.length - 2
                    ? "text-cyan-300 tracking-wider"
                    : "text-cyan-400/75"
                }
              >
                <span className="text-cyan-400/50 mr-2">{i < bootLines.length - 2 ? ">" : "✓"}</span>
                {line.text}
              </motion.div>
            ) : null
          )}
        </div>

        <div className="w-full mb-2">
          <div className="flex justify-between text-[11px] font-mono text-cyan-400/65 mb-1.5 tracking-widest">
            <span>SYSTEM LOAD</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.18)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #00D4FF, #00FF88)" }}
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={finishBoot}
          className="mt-7 px-4 py-2 rounded-lg text-xs font-mono text-cyan-300/75 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors tracking-widest border border-cyan-500/20"
        >
          SKIP BOOT
        </button>
      </div>

      <div className="hidden md:block relative z-10 w-full max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 items-center">
          <div className="flex flex-col items-center">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="absolute rounded-full border border-cyan-500/25"
                style={{ inset: "-28px" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute rounded-full"
                style={{ inset: "-14px", border: "1px dashed rgba(0,212,255,0.35)" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <div
                className="relative w-40 h-40 rounded-full overflow-hidden"
                style={{
                  border: "2px solid rgba(0,212,255,0.45)",
                  boxShadow: "0 0 28px rgba(0,212,255,0.18)",
                }}
              >
                <Image src={profile.avatar} alt="Harsh Jadav" fill className="object-cover" priority />
                {!scanComplete && (
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 pointer-events-none"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.85), transparent)" }}
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>
            </motion.div>

            <div className="mt-8 space-y-1.5 text-center font-mono text-xs">
              <div className="flex items-center justify-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: scanComplete ? "#00FF88" : "#00D4FF" }}
                />
                <span className="text-cyan-300/85 tracking-widest">
                  {scanComplete ? "IDENTITY CONFIRMED" : "SCANNING IDENTITY..."}
                </span>
              </div>
              {scanComplete && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-0.5">
                  <div className="text-green-400 tracking-widest font-semibold">✓ HARSH JADAV</div>
                  <div className="text-cyan-400/65 tracking-wider">SOFTWARE ENGINEER</div>
                </motion.div>
              )}
            </div>
          </div>

          <div className="w-full">
            <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,212,255,0.24)" }}>
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ borderBottom: "1px solid rgba(0,212,255,0.14)", background: "rgba(0,212,255,0.05)" }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                  </div>
                  <span className="ml-2 text-xs font-mono text-cyan-300/70 tracking-widest">
                    HARSH.OS // SECURE.BOOT
                  </span>
                </div>
                <button
                  type="button"
                  onClick={finishBoot}
                  className="text-[11px] font-mono text-cyan-300/75 hover:text-cyan-200 px-2.5 py-1 rounded border border-cyan-500/25 hover:bg-cyan-500/10 transition-colors tracking-wider"
                >
                  SKIP [ESC]
                </button>
              </div>

              <div className="p-5 min-h-[210px] font-mono text-sm space-y-2 bg-[#02080c]/90">
                {bootLines.map((line, i) =>
                  visibleLines.includes(i) ? (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15 }}
                      className={
                        i === bootLines.length - 1
                          ? "neon-green font-bold text-base tracking-widest pt-1"
                          : i === bootLines.length - 2
                          ? "text-cyan-300 tracking-wider"
                          : "text-cyan-400/80"
                      }
                    >
                      <span className="text-cyan-400/50 mr-2">
                        {i < bootLines.length - 2 ? ">" : "✓"}
                      </span>
                      {line.text}
                    </motion.div>
                  ) : null
                )}
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-xs font-mono text-cyan-400/70 mb-1.5 tracking-widest">
                <span>SYSTEM INITIALIZATION</span>
                <span className="tabular-nums">{progress}%</span>
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.18)" }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #00D4FF, #00FF88)",
                    boxShadow: "0 0 10px rgba(0,212,255,0.45)",
                  }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block absolute top-5 left-5 w-7 h-7 corner-tl pointer-events-none" />
      <div className="hidden md:block absolute top-5 right-5 w-7 h-7 corner-tr pointer-events-none" />
      <div className="hidden md:block absolute bottom-5 left-5 w-7 h-7 corner-bl pointer-events-none" />
      <div className="hidden md:block absolute bottom-5 right-5 w-7 h-7 corner-br pointer-events-none" />
    </motion.div>
  );
}
