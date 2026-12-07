"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  X,
  Globe,
  ChevronRight,
  ChevronLeft,
  GitBranch,
  Lock,
} from "lucide-react";
import { projects } from "@/lib/data";
import { useModalNavigation } from "@/lib/useModalNavigation";
import DecryptedText from "@/components/bits/DecryptedText";
import SpotlightCard from "@/components/bits/SpotlightCard";

const colorMap: Record<string, { accent: string; bg: string; border: string; glow: string }> = {
  cyan: {
    accent: "#00D4FF",
    bg: "rgba(0,212,255,0.05)",
    border: "rgba(0,212,255,0.24)",
    glow: "rgba(0,212,255,0.16)",
  },
  emerald: {
    accent: "#00FF88",
    bg: "rgba(0,255,136,0.05)",
    border: "rgba(0,255,136,0.24)",
    glow: "rgba(0,255,136,0.16)",
  },
  violet: {
    accent: "#9f8cff",
    bg: "rgba(123,97,255,0.06)",
    border: "rgba(123,97,255,0.28)",
    glow: "rgba(123,97,255,0.18)",
  },
  amber: {
    accent: "#FFB800",
    bg: "rgba(255,184,0,0.05)",
    border: "rgba(255,184,0,0.24)",
    glow: "rgba(255,184,0,0.16)",
  },
};

const statusBadge: Record<string, string> = {
  LIVE: "text-green-300 bg-green-500/15 border-green-400/35",
  BUILT: "text-cyan-300 bg-cyan-500/15 border-cyan-400/35",
  COMPLETED: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
};

const filterOptions = [
  "All",
  "Backend & FinTech",
  "AI & ML",
  "Security & Edge",
  "Full-Stack",
] as const;

type FilterOption = (typeof filterOptions)[number];

export default function ProjectArchive() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.domains.includes(activeFilter));
  }, [activeFilter]);

  const { closeButtonRef, triggerRef } = useModalNavigation(
    selectedIndex,
    visibleProjects.length,
    setSelectedIndex
  );

  const featured = useMemo(
    () => visibleProjects.filter((p) => p.featured),
    [visibleProjects]
  );
  const others = useMemo(
    () => visibleProjects.filter((p) => !p.featured),
    [visibleProjects]
  );

  const selected = selectedIndex !== null ? visibleProjects[selectedIndex] ?? null : null;

  const openProjectModal = (projectId: string, el: HTMLElement | null) => {
    const idx = visibleProjects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    triggerRef.current = el;
    setSelectedIndex(idx);
  };

  const closeModal = () => setSelectedIndex(null);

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
              SECTION 03
            </span>
            <div className="h-px flex-1 bg-cyan-500/20" />
          </div>
          <p className="mobile-section-label md:hidden mb-2">Projects</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold font-mono neon-cyan">
                <span className="md:hidden">Shipped Work</span>
                <span className="hidden md:inline">
                  <DecryptedText text="PROJECTS" trigger="both" />
                </span>
              </h2>
              <p className="hidden md:block text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-widest">
                FILTER BY DOMAIN OR CLICK ANY CARD FOR ARCHITECTURE BREAKDOWN
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 mt-5"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {filterOptions.map((option) => {
              const count =
                option === "All"
                  ? projects.length
                  : projects.filter((p) => p.domains.includes(option)).length;
              const active = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(option);
                    setSelectedIndex(null);
                  }}
                  className={`relative shrink-0 px-3.5 py-1.5 rounded-lg font-mono text-xs tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? "text-cyan-200 border border-cyan-400/50 bg-cyan-500/15"
                      : "text-slate-300/75 border border-cyan-500/15 hover:text-cyan-200 hover:border-cyan-400/35 bg-cyan-500/[0.03]"
                  }`}
                >
                  {option} <span className="text-cyan-400/80 ml-1 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="lg:hidden space-y-3.5">
          {visibleProjects.map((project, i) => {
            const colors = colorMap[project.color] ?? colorMap.cyan;
            return (
              <motion.div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={(e) => openProjectModal(project.id, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProjectModal(project.id, e.currentTarget);
                  }
                }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
                className="relative rounded-2xl overflow-hidden cursor-pointer active:scale-[0.99] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                style={{
                  background: colors.bg,
                  border: `1px solid ${colors.border}`,
                  borderLeft: `3px solid ${colors.accent}`,
                }}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-base font-bold font-mono leading-tight mb-0.5"
                        style={{ color: colors.accent }}
                      >
                        {project.name}
                      </h3>
                      <div className="text-xs text-slate-300/80 font-sans">{project.category}</div>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border shrink-0 ${
                        statusBadge[project.status] ?? statusBadge.BUILT
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded"
                        style={{
                          background: `${colors.accent}12`,
                          border: `1px solid ${colors.accent}30`,
                          color: "#e2f0f7",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[11px] font-mono text-slate-400 px-1">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-mono text-cyan-300 hover:text-cyan-200"
                        >
                          <GitBranch size={12} />
                          Code
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                          <Lock size={11} />
                          Case Study
                        </span>
                      )}
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-mono text-green-300 hover:text-green-200"
                        >
                          <Globe size={12} />
                          Live
                        </a>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-cyan-300/80">
                      Details <ChevronRight size={13} />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="hidden lg:block">
          {featured.length > 0 && (
            <>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono text-cyan-300/75 tracking-widest">
                  FEATURED ({featured.length})
                </span>
                <div className="h-px flex-1 bg-cyan-500/15" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-9">
                {featured.map((project, i) => (
                  <DesktopProjectCard
                    key={project.id}
                    project={project}
                    colors={colorMap[project.color] ?? colorMap.cyan}
                    onSelect={(el) => openProjectModal(project.id, el)}
                    delay={i * 0.05}
                  />
                ))}
              </div>
            </>
          )}

          {others.length > 0 && (
            <>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono text-cyan-300/75 tracking-widest">
                  ADDITIONAL PROJECTS ({others.length})
                </span>
                <div className="h-px flex-1 bg-cyan-500/15" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {others.map((project, i) => (
                  <DesktopProjectCard
                    key={project.id}
                    project={project}
                    colors={colorMap[project.color] ?? colorMap.cyan}
                    onSelect={(el) => openProjectModal(project.id, el)}
                    delay={i * 0.05}
                    compact
                  />
                ))}
              </div>
            </>
          )}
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
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-2xl max-h-[90vh] md:max-h-[85vh] overflow-y-auto rounded-t-2xl md:rounded-xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,22,42,0.98) 0%, rgba(3,10,14,0.98) 100%)",
                border: `1px solid ${colorMap[selected.color]?.accent ?? "#00D4FF"}55`,
                boxShadow: `0 0 60px ${colorMap[selected.color]?.glow ?? "rgba(0,212,255,0.14)"}`,
              }}
              initial={{ scale: 0.95, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 12, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <div
                className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 backdrop-blur-md"
                style={{
                  background: "rgba(3,12,20,0.92)",
                  borderBottom: "1px solid rgba(0,212,255,0.16)",
                }}
              >
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300/80">
                  <span>{selected.tag.toUpperCase()}</span>
                  <span className="text-slate-500">·</span>
                  <span>
                    {selectedIndex + 1} / {visibleProjects.length}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleProjects.length) % visibleProjects.length
                      )
                    }
                    aria-label="Previous project"
                    className="p-1.5 rounded-lg border border-cyan-500/25 text-cyan-300/85 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visibleProjects.length)
                    }
                    aria-label="Next project"
                    className="p-1.5 rounded-lg border border-cyan-500/25 text-cyan-300/85 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeModal}
                    aria-label="Close modal"
                    className="p-1.5 rounded-lg border border-cyan-500/25 text-cyan-300/85 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors ml-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="p-6 md:p-7">
                <div className="mb-5">
                  <div className="text-xs font-mono text-cyan-300/70 tracking-widest mb-1.5">
                    {selected.category}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl font-bold font-mono mb-2"
                    style={{ color: colorMap[selected.color]?.accent }}
                  >
                    {selected.name}
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-xs font-mono px-2 py-0.5 rounded-sm border ${
                        statusBadge[selected.status] ?? statusBadge.BUILT
                      }`}
                    >
                      {selected.status}
                    </span>
                    <span className="text-xs font-mono text-slate-300">{selected.tag}</span>
                  </div>
                </div>

                {(selected.url || selected.github) && (
                  <div className="flex flex-wrap gap-3 mb-6">
                    {selected.url && (
                      <a
                        href={selected.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono font-medium transition-transform hover:scale-[1.02]"
                        style={{
                          background: `${colorMap[selected.color]?.accent}18`,
                          border: `1px solid ${colorMap[selected.color]?.accent}45`,
                          color: colorMap[selected.color]?.accent,
                        }}
                      >
                        <Globe size={14} />
                        VISIT LIVE SITE
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {selected.github && (
                      <a
                        href={selected.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono font-medium transition-transform hover:scale-[1.02]"
                        style={{
                          background: "rgba(0,212,255,0.1)",
                          border: "1px solid rgba(0,212,255,0.35)",
                          color: "#00D4FF",
                        }}
                      >
                        <GitBranch size={14} />
                        SOURCE CODE
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                )}

                <div className="mb-6">
                  <div className="text-xs font-mono text-cyan-400/75 tracking-widest mb-2">
                    OVERVIEW
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{selected.description}</p>
                </div>

                <div className="mb-6">
                  <div className="text-xs font-mono text-cyan-400/75 tracking-widest mb-3">
                    KEY CAPABILITIES
                  </div>
                  <div className="space-y-2.5">
                    {selected.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-200">
                        <div
                          className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                          style={{ background: colorMap[selected.color]?.accent }}
                        />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-xs font-mono text-cyan-400/75 tracking-widest mb-3">
                    TECH STACK
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs md:text-sm font-mono px-3 py-1 rounded"
                        style={{
                          background: `${colorMap[selected.color]?.accent}14`,
                          border: `1px solid ${colorMap[selected.color]?.accent}35`,
                          color: colorMap[selected.color]?.accent,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-lg p-4"
                  style={{
                    background: `${colorMap[selected.color]?.accent}10`,
                    border: `1px solid ${colorMap[selected.color]?.accent}30`,
                  }}
                >
                  <div
                    className="text-xs font-mono tracking-widest mb-1"
                    style={{ color: colorMap[selected.color]?.accent }}
                  >
                    KEY OUTCOME
                  </div>
                  <div
                    className="text-sm font-mono font-bold"
                    style={{ color: colorMap[selected.color]?.accent }}
                  >
                    {selected.highlight}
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

function DesktopProjectCard({
  project,
  colors,
  onSelect,
  delay,
  compact = false,
}: {
  project: (typeof projects)[0];
  colors: { accent: string; bg: string; border: string; glow: string };
  onSelect: (el: HTMLElement | null) => void;
  delay: number;
  compact?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.28, delay }}
    >
      <SpotlightCard
        role="button"
        tabIndex={0}
        spotlightColor={`${colors.accent}26`}
        onClick={(e) => onSelect(e.currentTarget)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(e.currentTarget);
          }
        }}
        className="rounded-xl cursor-pointer group hud-card flex flex-col justify-between h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        style={{
          background: colors.bg,
          border: `1px solid ${colors.border}`,
        }}
      >
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: colors.accent }} />

      <div className={`${compact ? "p-5" : "p-6"} flex-1 flex flex-col`}>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex-1 min-w-0">
            <h3
              className="text-base font-bold font-mono leading-tight mb-0.5"
              style={{ color: colors.accent }}
            >
              {project.name}
            </h3>
            <div className="text-xs font-mono text-slate-300/80">{project.category}</div>
          </div>
          <span
            className={`text-[11px] font-mono px-2 py-0.5 rounded-sm border shrink-0 ${
              statusBadge[project.status] ?? statusBadge.BUILT
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed mb-3.5 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
          {project.tech.slice(0, compact ? 4 : 5).map((t) => (
            <span
              key={t}
              className="text-xs font-mono px-2 py-0.5 rounded"
              style={{
                background: `${colors.accent}12`,
                border: `1px solid ${colors.accent}28`,
                color: "#e2f0f7",
              }}
            >
              {t}
            </span>
          ))}
          {project.tech.length > (compact ? 4 : 5) && (
            <span className="text-xs font-mono text-slate-400 px-1 py-0.5">
              +{project.tech.length - (compact ? 4 : 5)}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <GitBranch size={12} />
                Code
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <Lock size={11} />
                Architecture Case Study
              </span>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-green-300 hover:text-green-200 transition-colors"
              >
                <Globe size={12} />
                Live
              </a>
            )}
          </div>
          <span
            className="inline-flex items-center gap-1 text-xs font-mono shrink-0"
            style={{ color: colors.accent }}
          >
            DETAILS
            <ChevronRight
              size={13}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
      </SpotlightCard>
    </motion.div>
  );
}
