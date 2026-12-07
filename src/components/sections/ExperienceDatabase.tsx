"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  X,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Code2,
  ExternalLink,
  Calendar,
} from "lucide-react";
import { experiences } from "@/lib/data";
import { useModalNavigation } from "@/lib/useModalNavigation";
import DecryptedText from "@/components/bits/DecryptedText";
import SpotlightCard from "@/components/bits/SpotlightCard";

const badgeStyle: Record<string, { text: string; border: string; bg: string }> = {
  INTERNSHIP: { text: "text-cyan-300", border: "border-cyan-400/35", bg: "bg-cyan-400/10" },
  CONTRACT: { text: "text-violet-300", border: "border-violet-400/35", bg: "bg-violet-400/10" },
  "AI ENGINEERING": { text: "text-amber-300", border: "border-amber-400/35", bg: "bg-amber-400/10" },
  BACKEND: { text: "text-emerald-300", border: "border-emerald-400/35", bg: "bg-emerald-400/10" },
  "FULL-STACK": { text: "text-green-300", border: "border-green-400/35", bg: "bg-green-400/10" },
};

export default function ExperienceDatabase() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { closeButtonRef, triggerRef } = useModalNavigation(
    selectedIndex,
    experiences.length,
    setSelectedIndex
  );

  const selected = selectedIndex !== null ? experiences[selectedIndex] : null;

  const openModal = (index: number, el: HTMLElement | null) => {
    triggerRef.current = el;
    setSelectedIndex(index);
  };

  const closeModal = () => setSelectedIndex(null);

  return (
    <section className="py-12 md:py-20 px-5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="mb-8 md:mb-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <div className="hidden md:flex items-center gap-3 mb-2.5">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-cyan-400/60" />
            <span className="text-xs font-mono text-cyan-400/75 tracking-[0.28em]">
              SECTION 02
            </span>
            <div className="h-px flex-1 bg-cyan-500/20" />
          </div>
          <p className="mobile-section-label md:hidden mb-2">Work Experience</p>
          <h2 className="text-2xl md:text-4xl font-bold font-mono neon-cyan">
            <span className="md:hidden">Experience</span>
            <span className="hidden md:inline">
              <DecryptedText text="EXPERIENCE" trigger="both" />
            </span>
          </h2>
          <p className="hidden md:block text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-widest">
            WORK HISTORY — SELECT ANY ROLE FOR ARCHITECTURE &amp; IMPACT DETAILS
          </p>
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-[15px] md:left-[19px] top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,212,255,0.4) 0%, rgba(0,212,255,0.06) 100%)",
            }}
          />

          <div className="space-y-4 md:space-y-5">
            {experiences.map((exp, i) => {
              const bs = badgeStyle[exp.badge] ?? badgeStyle.INTERNSHIP;
              const isActive = exp.status === "ACTIVE";

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.28, delay: i * 0.04 }}
                  className="relative pl-10 md:pl-14"
                >
                  <div className="absolute left-0 top-4 flex items-center justify-center">
                    <div
                      className="w-7 h-7 md:w-9 md:h-9 rounded-full flex items-center justify-center"
                      style={{
                        background: isActive ? "rgba(0,255,136,0.12)" : "rgba(0,212,255,0.08)",
                        border: isActive
                          ? "1px solid rgba(0,255,136,0.4)"
                          : "1px solid rgba(0,212,255,0.25)",
                      }}
                    >
                      <Briefcase
                        size={13}
                        className={isActive ? "text-green-400" : "text-cyan-300"}
                      />
                    </div>
                  </div>

                  <SpotlightCard
                    role="button"
                    tabIndex={0}
                    spotlightColor={isActive ? "rgba(0, 255, 136, 0.14)" : "rgba(0, 212, 255, 0.14)"}
                    onClick={(e) => openModal(i, e.currentTarget)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openModal(i, e.currentTarget);
                      }
                    }}
                    className="jarvis-panel hud-card rounded-xl p-4 md:p-5 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    style={{
                      borderLeft: isActive ? "3px solid rgba(0,255,136,0.65)" : undefined,
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                          <h3 className="text-sm md:text-base font-bold font-mono text-white group-hover:text-cyan-300 transition-colors">
                            {exp.title}
                          </h3>
                          <span className="text-xs font-mono text-cyan-200/75">
                            · {exp.company}
                          </span>
                          {exp.url && (
                            <a
                              href={exp.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`Visit ${exp.company}`}
                              className="text-cyan-400/70 hover:text-cyan-300 transition-colors"
                            >
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2.5">
                          <Calendar size={11} className="text-cyan-400/70" />
                          <span>
                            {exp.period} · {exp.type}
                          </span>
                        </div>

                        <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-3">
                          {exp.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.stack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-mono px-2 py-0.5 rounded"
                              style={{
                                background: "rgba(0,212,255,0.07)",
                                border: "1px solid rgba(0,212,255,0.18)",
                                color: "#8eeaff",
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                          {exp.stack.length > 5 && (
                            <span className="text-[11px] font-mono text-cyan-300/65 px-1 py-0.5">
                              +{exp.stack.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border tracking-wide ${bs.text} ${bs.border} ${bs.bg}`}
                        >
                          {exp.badge}
                        </span>
                        <span
                          className={`text-[10px] font-mono flex items-center gap-1.5 ${
                            isActive ? "text-green-400" : "text-slate-400"
                          }`}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full inline-block"
                            style={{ background: isActive ? "#00FF88" : "rgba(148,163,184,0.6)" }}
                          />
                          {exp.status}
                        </span>
                        <span className="text-[10px] font-mono text-cyan-300/60 group-hover:text-cyan-300 flex items-center gap-0.5 mt-1 transition-colors">
                          DETAILS
                          <ChevronRight
                            size={12}
                            className="group-hover:translate-x-0.5 transition-transform"
                          />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <div className="absolute inset-0 cmd-overlay" onClick={closeModal} />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="exp-modal-title"
              className="relative w-full max-w-2xl max-h-[90vh] md:max-h-[85vh] overflow-y-auto rounded-t-2xl md:rounded-xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,22,42,0.98) 0%, rgba(3,10,14,0.98) 100%)",
                border: "1px solid rgba(0,212,255,0.3)",
                boxShadow: "0 0 60px rgba(0,212,255,0.12)",
              }}
              initial={{ scale: 0.95, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 12, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <div
                className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 backdrop-blur-md"
                style={{
                  background: "rgba(3,12,20,0.9)",
                  borderBottom: "1px solid rgba(0,212,255,0.15)",
                }}
              >
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300/75">
                  <span>{selected.code}</span>
                  <span className="text-slate-500">·</span>
                  <span>
                    {selectedIndex + 1} / {experiences.length}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + experiences.length) % experiences.length
                      )
                    }
                    aria-label="Previous experience"
                    className="p-1.5 rounded-lg border border-cyan-500/20 text-cyan-300/80 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % experiences.length)}
                    aria-label="Next experience"
                    className="p-1.5 rounded-lg border border-cyan-500/20 text-cyan-300/80 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeModal}
                    aria-label="Close modal"
                    className="p-1.5 rounded-lg border border-cyan-500/20 text-cyan-300/80 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors ml-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="p-6 md:p-7">
                <div className="mb-6">
                  <div className="text-xs font-mono text-cyan-400/70 tracking-[0.25em] mb-1.5">
                    {selected.type}
                  </div>
                  <h3
                    id="exp-modal-title"
                    className="text-2xl font-bold font-mono neon-cyan mb-1"
                  >
                    {selected.title}
                  </h3>
                  <div className="flex items-center gap-2 font-mono text-cyan-200/85 text-base">
                    {selected.company}
                    {selected.url && (
                      <a
                        href={selected.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400/70 hover:text-cyan-300 transition-colors"
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "PERIOD", value: selected.period },
                    { label: "TYPE", value: selected.type },
                    { label: "STATUS", value: selected.status },
                  ].map((m) => (
                    <div key={m.label} className="jarvis-panel rounded-lg p-3 text-center">
                      <div className="text-[11px] font-mono text-cyan-400/65 tracking-wider mb-1">
                        {m.label}
                      </div>
                      <div className="text-xs md:text-sm font-mono text-cyan-200 font-bold">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3 text-xs font-mono text-cyan-400/75 tracking-widest">
                    <Code2 size={12} />
                    KEY WORK &amp; ARCHITECTURE
                  </div>
                  <div className="space-y-2.5">
                    {selected.responsibilities.map((r, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                      >
                        <ChevronRight size={14} className="text-cyan-400 mt-1 shrink-0" />
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3 text-xs font-mono text-green-400/80 tracking-widest">
                    <CheckCircle size={12} />
                    HIGHLIGHTS
                  </div>
                  <div className="space-y-2">
                    {selected.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-green-300/90">
                        <CheckCircle size={14} className="text-green-400 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <div className="text-xs font-mono text-cyan-400/75 tracking-widest mb-3">
                    TECH STACK
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-3 py-1 rounded"
                        style={{
                          background: "rgba(0,212,255,0.09)",
                          border: "1px solid rgba(0,212,255,0.24)",
                          color: "#8ce9ff",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-lg p-4"
                  style={{
                    background: "rgba(0,255,136,0.06)",
                    border: "1px solid rgba(0,255,136,0.2)",
                  }}
                >
                  <div className="text-xs font-mono text-green-400/75 tracking-widest mb-1">
                    SUMMARY
                  </div>
                  <div className="text-sm font-mono text-green-200/90 leading-relaxed">
                    {selected.summary}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
