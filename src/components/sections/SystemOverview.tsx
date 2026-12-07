"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { metrics } from "@/lib/data";
import DecryptedText from "@/components/bits/DecryptedText";
import SpotlightCard from "@/components/bits/SpotlightCard";

function AnimatedCounter({
  target,
  suffix,
  started,
}: {
  target: number;
  suffix: string;
  started: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 800;
    const start = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, target]);

  return (
    <span className="tabular-nums">
      {current}
      {suffix}
    </span>
  );
}

export default function SystemOverview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="hidden md:block py-16 lg:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center gap-3 mb-2.5">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-cyan-400/60" />
            <span className="text-xs font-mono text-cyan-400/75 tracking-[0.28em]">
              SECTION 01
            </span>
            <div className="h-px flex-1 bg-cyan-500/20" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-mono neon-cyan">
            <DecryptedText text="SYSTEM OVERVIEW" trigger="both" />
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-widest">
            CORE ENGINEERING TELEMETRY &amp; AVAILABILITY
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
            >
              <SpotlightCard className="jarvis-panel rounded-xl p-6 hud-card cursor-default h-full">
                <div
                  className="absolute -right-2 -bottom-3 text-7xl font-bold font-mono opacity-[0.06] text-cyan-300 select-none pointer-events-none tabular-nums"
                  style={{ lineHeight: 1 }}
                  aria-hidden="true"
                >
                  {metric.value}
                  {metric.suffix}
                </div>

                <div
                  className="absolute top-0 right-0 w-5 h-5"
                  style={{
                    borderTop: "1px solid rgba(0,212,255,0.45)",
                    borderRight: "1px solid rgba(0,212,255,0.45)",
                  }}
                />

                <div className="text-xs font-mono text-cyan-400/60 tracking-widest mb-3">
                  SYS.{String(i + 1).padStart(2, "0")}
                </div>

                <div className="text-4xl md:text-5xl font-bold font-mono neon-cyan mb-2">
                  <AnimatedCounter
                    target={metric.value}
                    suffix={metric.suffix}
                    started={isInView}
                  />
                </div>

                <div className="text-xs font-mono text-slate-200/85 tracking-widest uppercase">
                  {metric.label}
                </div>

                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{
                    background: "linear-gradient(90deg, rgba(0,212,255,0.55), transparent)",
                  }}
                />
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-6 jarvis-panel rounded-xl px-6 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          {[
            { label: "AVAILABILITY", value: "OPEN TO ROLES", color: "text-green-400" },
            { label: "TIMEZONE", value: "IST (UTC+5:30)", color: "text-cyan-300" },
            { label: "WORK MODE", value: "REMOTE / HYBRID / ONSITE", color: "text-cyan-300" },
            { label: "PRIMARY FOCUS", value: "BACKEND · FINTECH · AI", color: "text-cyan-300" },
          ].map((item) => (
            <div key={item.label} className="text-left lg:text-center">
              <div className="text-[11px] font-mono text-cyan-400/60 tracking-widest mb-1">
                {item.label}
              </div>
              <div className={`text-xs md:text-sm font-mono font-bold ${item.color} tracking-wider`}>
                {item.value}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
