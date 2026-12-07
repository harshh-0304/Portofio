"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Server,
  Monitor,
  Database,
  Brain,
  Shield,
  Cloud,
  Wrench,
  Code2,
  LucideIcon,
  ChevronRight,
} from "lucide-react";
import { skills } from "@/lib/data";
import DecryptedText from "@/components/bits/DecryptedText";

const iconMap: Record<string, LucideIcon> = {
  Server,
  Monitor,
  Database,
  Brain,
  Shield,
  Cloud,
  Wrench,
  Code2,
};

function getTier(level: number) {
  if (level >= 88) {
    return {
      label: "CORE",
      color: "#00FF88",
      bg: "rgba(0,255,136,0.12)",
      border: "rgba(0,255,136,0.3)",
      gradient: "linear-gradient(90deg, #00FF88, #00D4FF)",
    };
  }
  if (level >= 82) {
    return {
      label: "PRODUCTION",
      color: "#00D4FF",
      bg: "rgba(0,212,255,0.1)",
      border: "rgba(0,212,255,0.28)",
      gradient: "linear-gradient(90deg, #00D4FF, #38bdf8)",
    };
  }
  return {
    label: "APPLIED",
    color: "#b7a6ff",
    bg: "rgba(123,97,255,0.12)",
    border: "rgba(123,97,255,0.3)",
    gradient: "linear-gradient(90deg, #7B61FF, #00D4FF)",
  };
}

function MobileSkillGroup({
  skill,
  defaultOpen,
}: {
  skill: (typeof skills)[0];
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = iconMap[skill.icon] ?? Server;

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: "rgba(0,212,255,0.03)",
        border: "1px solid rgba(0,212,255,0.14)",
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between px-4 py-3.5 min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: open ? "rgba(0,212,255,0.16)" : "rgba(0,212,255,0.06)" }}
          >
            <Icon size={15} className={open ? "text-cyan-300" : "text-slate-300"} />
          </div>
          <div className="text-left">
            <div
              className={`text-sm font-mono font-semibold ${
                open ? "text-cyan-200" : "text-slate-200"
              }`}
            >
              {skill.category}
            </div>
            <div className="text-[11px] text-slate-400 font-sans">
              {skill.items.length} capabilities
            </div>
          </div>
        </div>
        <motion.div animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.16 }}>
          <ChevronRight size={15} className="text-cyan-400/70" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className="px-4 pb-4 pt-3 space-y-2.5"
              style={{ borderTop: "1px solid rgba(0,212,255,0.1)" }}
            >
              {skill.items.map((item) => {
                const tier = getTier(item.level);
                return (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-200 font-sans">{item.name}</span>
                      <span
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                        style={{
                          background: tier.bg,
                          border: `1px solid ${tier.border}`,
                          color: tier.color,
                        }}
                      >
                        {tier.label}
                      </span>
                    </div>
                    <div
                      className="h-1 rounded-full relative overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.08)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.level}%`,
                          background: tier.gradient,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SkillMatrix() {
  const [activeCategory, setActiveCategory] = useState(0);
  const activeSkills = skills[activeCategory];
  const ActiveIcon = iconMap[activeSkills.icon] ?? Server;

  return (
    <section className="py-12 md:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-7 md:mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <div className="hidden md:flex items-center gap-3 mb-2.5">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-cyan-400/60" />
            <span className="text-xs font-mono text-cyan-400/75 tracking-[0.28em]">
              SECTION 04
            </span>
            <div className="h-px flex-1 bg-cyan-500/20" />
          </div>
          <p className="mobile-section-label md:hidden mb-2">Skills</p>
          <h2 className="text-2xl md:text-4xl font-bold font-mono neon-cyan">
            <span className="md:hidden">Skills</span>
            <span className="hidden md:inline">
              <DecryptedText text="SKILL MATRIX" trigger="both" />
            </span>
          </h2>
          <p className="hidden md:block text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-widest">
            PRODUCTION CAPABILITY TIERS — SELECT A DOMAIN TO INSPECT
          </p>
          <p className="md:hidden text-sm text-slate-400 mt-1">Tap a category to expand</p>
        </motion.div>

        <div className="lg:hidden space-y-2.5">
          {skills.map((skill, i) => (
            <MobileSkillGroup key={skill.category} skill={skill} defaultOpen={i === 0} />
          ))}
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-6">
          <div className="space-y-2.5" role="tablist" aria-label="Skill categories">
            {skills.map((skill, i) => {
              const Icon = iconMap[skill.icon] ?? Server;
              const isActive = i === activeCategory;
              return (
                <button
                  key={skill.category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(i)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  style={{
                    background: isActive ? "rgba(0,212,255,0.12)" : "rgba(0,212,255,0.03)",
                    border: isActive
                      ? "1px solid rgba(0,212,255,0.45)"
                      : "1px solid rgba(0,212,255,0.12)",
                    boxShadow: isActive ? "0 0 20px rgba(0,212,255,0.12)" : "none",
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: isActive ? "rgba(0,212,255,0.2)" : "rgba(0,212,255,0.06)",
                    }}
                  >
                    <Icon size={16} className={isActive ? "text-cyan-300" : "text-slate-300"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-sm font-mono font-bold tracking-wider ${
                        isActive ? "text-cyan-200" : "text-slate-300"
                      }`}
                    >
                      {skill.category.toUpperCase()}
                    </div>
                    <div className="text-xs font-mono text-cyan-400/65">
                      {skill.items.length} CAPABILITIES
                    </div>
                  </div>
                  {isActive && (
                    <motion.div
                      className="w-1 h-6 rounded-full bg-cyan-400"
                      layoutId="active-skill-tab"
                      style={{ boxShadow: "0 0 8px rgba(0,212,255,0.7)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-2 jarvis-panel rounded-xl p-6" role="tabpanel">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-cyan-500/15">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-cyan-500/15 border border-cyan-400/25">
                  <ActiveIcon size={17} className="text-cyan-300" />
                </div>
                <div>
                  <div className="text-sm font-mono font-bold text-cyan-200 tracking-wider">
                    {activeSkills.category.toUpperCase()} MODULE
                  </div>
                  <div className="text-xs font-mono text-slate-400 tracking-wider">
                    {activeSkills.items.length} VERIFIED CAPABILITIES
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="text-green-300">● CORE</span>
                <span className="text-cyan-300">● PRODUCTION</span>
                <span className="text-violet-300">● APPLIED</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              {activeSkills.items.map((item, i) => {
                const tier = getTier(item.level);
                return (
                  <motion.div
                    key={`${activeSkills.category}-${item.name}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.03 }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-sm font-mono text-slate-100 tracking-wide">
                        {item.name}
                      </span>
                      <span
                        className="text-[10px] font-mono px-2 py-0.5 rounded shrink-0 tracking-wider"
                        style={{
                          background: tier.bg,
                          border: `1px solid ${tier.border}`,
                          color: tier.color,
                        }}
                      >
                        {tier.label}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full skill-bar-track relative overflow-hidden">
                      <motion.div
                        className="absolute top-0 left-0 h-full rounded-full"
                        style={{
                          background: tier.gradient,
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.level}%` }}
                        transition={{ duration: 0.45, delay: i * 0.03, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
