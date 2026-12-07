"use client";

import { motion } from "framer-motion";
import { BookOpen, Hammer, Target, Wifi } from "lucide-react";
import { currentOperations } from "@/lib/data";
import DecryptedText from "@/components/bits/DecryptedText";
import SpotlightCard from "@/components/bits/SpotlightCard";

export default function CurrentOperations() {
  const cards = [
    {
      icon: BookOpen,
      label: "CURRENTLY LEARNING",
      items: currentOperations.learning,
      color: "#00D4FF",
      bg: "rgba(0,212,255,0.06)",
      border: "rgba(0,212,255,0.22)",
      status: "ACTIVE",
    },
    {
      icon: Hammer,
      label: "CURRENTLY BUILDING",
      items: currentOperations.building,
      color: "#a794ff",
      bg: "rgba(123,97,255,0.06)",
      border: "rgba(123,97,255,0.24)",
      status: "IN PROGRESS",
    },
    {
      icon: Target,
      label: "CURRENT OBJECTIVE",
      items: [currentOperations.objective],
      color: "#00FF88",
      bg: "rgba(0,255,136,0.06)",
      border: "rgba(0,255,136,0.22)",
      status: "PRIORITY",
    },
  ];

  return (
    <section className="py-12 md:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-8 md:mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <div className="hidden md:flex items-center gap-3 mb-2.5">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-cyan-400/60" />
            <span className="text-xs font-mono text-cyan-400/75 tracking-[0.28em]">
              SECTION 06
            </span>
            <div className="h-px flex-1 bg-cyan-500/20" />
          </div>
          <p className="mobile-section-label md:hidden mb-2">Operations</p>
          <h2 className="text-2xl md:text-4xl font-bold font-mono neon-cyan">
            <DecryptedText text="CURRENT OPERATIONS" trigger="both" />
          </h2>
          <p className="hidden md:block text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-widest">
            ACTIVE FOCUS AREAS &amp; ENGINEERING STREAM
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, i) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.28, delay: i * 0.06 }}
              >
                <SpotlightCard
                  spotlightColor={`${card.color}26`}
                  className="rounded-xl hud-card h-full"
                  style={{
                    background: card.bg,
                    border: `1px solid ${card.border}`,
                  }}
                >
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: card.color }}
                />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: `${card.color}18`,
                        border: `1px solid ${card.color}35`,
                      }}
                    >
                      <Icon size={18} style={{ color: card.color }} />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ background: card.color }}
                      />
                      <span
                        className="text-xs font-mono tracking-wider font-semibold"
                        style={{ color: card.color }}
                      >
                        {card.status}
                      </span>
                    </div>
                  </div>

                  <div
                    className="text-xs font-mono tracking-widest mb-3 font-semibold"
                    style={{ color: card.color }}
                  >
                    {card.label}
                  </div>

                  <div className="space-y-2.5">
                    {card.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-2.5">
                        <div
                          className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                          style={{ background: card.color }}
                        />
                        <span className="text-sm font-mono text-slate-200 leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div
                    className="mt-5 pt-3.5 border-t flex items-center gap-2"
                    style={{ borderColor: `${card.color}20` }}
                  >
                    <Wifi size={11} style={{ color: card.color }} />
                    <span className="text-[11px] font-mono tracking-widest text-slate-400">
                      ACTIVE TRACK
                    </span>
                  </div>
                </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-6 jarvis-panel rounded-xl p-5 md:p-6"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="text-xs font-mono text-cyan-400/75 tracking-widest mb-4">
            SYSTEM ACTIVITY LOG // RECENT
          </div>
          <div className="space-y-3">
            {[
              {
                time: "NOW",
                action: "Engineering FinTech & Enterprise Salesforce AI SaaS backends",
                type: "BUILD",
              },
              {
                time: "RECENT",
                action: "Hardening PhishEye, VoiceDesk & Linux Monitoring open-source suites",
                type: "SHIP",
              },
              {
                time: "FOCUS",
                action: "Auditing distributed APIs for ISO 27001, SOC 2 & row-level security",
                type: "SEC",
              },
              {
                time: "ONGOING",
                action: "Available for Software Engineering roles (Backend, FinTech & AI)",
                type: "SEEK",
              },
            ].map((log, i) => (
              <div
                key={i}
                className="flex flex-wrap sm:flex-nowrap items-center gap-3 text-sm"
              >
                <span className="text-xs font-mono text-cyan-400/75 w-20 shrink-0 tracking-wider">
                  {log.time}
                </span>
                <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-cyan-400/70 shrink-0" />
                <span className="text-slate-200 font-mono text-xs md:text-sm flex-1 min-w-0">
                  {log.action}
                </span>
                <span
                  className="text-[11px] font-mono px-2 py-0.5 rounded shrink-0"
                  style={{
                    background: "rgba(0,212,255,0.09)",
                    border: "1px solid rgba(0,212,255,0.22)",
                    color: "#8ce9ff",
                  }}
                >
                  {log.type}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
