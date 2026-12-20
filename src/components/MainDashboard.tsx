"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp, Search, Terminal } from "lucide-react";
import HUDBackground from "./HUDBackground";
import HeroProfile from "./sections/HeroProfile";
import SystemOverview from "./sections/SystemOverview";
import ExperienceDatabase from "./sections/ExperienceDatabase";
import ProjectArchive from "./sections/ProjectArchive";
import SkillMatrix from "./sections/SkillMatrix";
import Education from "./sections/Education";
import CurrentOperations from "./sections/CurrentOperations";
import GitHubStats from "./sections/GitHubStats";
import ContactTerminal from "./sections/ContactTerminal";
import CommandPalette from "./CommandPalette";
import MobileNav from "./MobileNav";
import ResumeModal from "./ResumeModal";
import ClickSpark from "./bits/ClickSpark";

function SectionDivider() {
  return <div className="section-divider lg:hidden" aria-hidden="true" />;
}

const sections: Record<string, string> = {
  profile: "section-profile",
  overview: "section-overview",
  experience: "section-experience",
  projects: "section-projects",
  skills: "section-skills",
  education: "section-education",
  operations: "section-operations",
  github: "section-github",
  contact: "section-contact",
};

const desktopNavItems = [
  { label: "PROFILE", key: "profile" },
  { label: "EXPERIENCE", key: "experience" },
  { label: "PROJECTS", key: "projects" },
  { label: "SKILLS", key: "skills" },
  { label: "OPERATIONS", key: "operations" },
  { label: "GITHUB", key: "github" },
  { label: "CONTACT", key: "contact" },
];

function formatIST() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

interface Props {
  onReplayBoot?: () => void;
}

export default function MainDashboard({ onReplayBoot }: Props) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [istTime, setIstTime] = useState("");
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowBackToTop(latest > 0.14);
  });

  useEffect(() => {
    const syncClock = () => setIstTime(formatIST());
    const initTimer = setTimeout(syncClock, 0);
    const interval = setInterval(syncClock, 30000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const idToKey = new Map<string, string>();
    const elements: HTMLElement[] = [];

    Object.entries(sections).forEach(([key, domId]) => {
      const el = document.getElementById(domId);
      if (!el) return;
      idToKey.set(domId, key);
      elements.push(el);
    });

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = idToKey.get(entry.target.id);
          if (key) setActiveSection(key);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((sectionKey: string) => {
    const id = sections[sectionKey];
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <motion.div
      className="relative min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <HUDBackground />
      <ClickSpark />

      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none"
        style={{
          scaleX: scrollYProgress,
          background: "linear-gradient(90deg, #00D4FF, #00FF88)",
          boxShadow: "0 0 10px rgba(0,212,255,0.65)",
        }}
        aria-hidden="true"
      />

      <header
        className="fixed top-0 left-0 right-0 z-30 md:hidden flex items-center justify-between px-4 py-2.5"
        style={{
          background: "rgba(3, 10, 14, 0.9)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(0, 212, 255, 0.14)",
          paddingTop: "calc(env(safe-area-inset-top, 0px) + 10px)",
        }}
      >
        <button
          type="button"
          onClick={() => scrollTo("profile")}
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          <div
            className="w-7 h-7 rounded flex items-center justify-center font-mono text-xs font-bold text-cyan-300"
            style={{
              background: "rgba(0,212,255,0.12)",
              border: "1px solid rgba(0,212,255,0.35)",
            }}
          >
            H
          </div>
          <span className="font-mono text-xs text-cyan-300/85 tracking-[0.2em]">HARSH.OS</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-green-500/10 border border-green-500/25">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] font-mono text-green-400 tracking-wider">
              {istTime ? `${istTime} IST` : "ONLINE"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Open command palette"
            className="p-2 rounded-lg text-cyan-300/80 hover:text-cyan-200 hover:bg-cyan-500/10 border border-cyan-500/20 transition-colors"
          >
            <Search size={15} aria-hidden="true" />
          </button>
        </div>
      </header>

      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-30 hidden md:flex items-center justify-between px-6 py-3"
        style={{
          background: "rgba(3, 10, 14, 0.86)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(0, 212, 255, 0.14)",
        }}
      >
        <button
          type="button"
          onClick={() => scrollTo("profile")}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          <div
            className="w-7 h-7 rounded flex items-center justify-center font-mono text-xs font-bold text-cyan-300"
            style={{
              background: "rgba(0,212,255,0.12)",
              border: "1px solid rgba(0,212,255,0.35)",
            }}
          >
            H
          </div>
          <span className="font-mono text-sm text-cyan-300/85 tracking-widest hidden lg:block">
            HARSH.OS
          </span>
        </button>

        <div className="flex items-center gap-1">
          {desktopNavItems.map((item) => {
            const isActive =
              activeSection === item.key ||
              (item.key === "profile" && activeSection === "overview") ||
              (item.key === "skills" && activeSection === "education");
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollTo(item.key)}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-2 lg:px-3 py-1.5 rounded-md font-mono text-[11px] lg:text-xs tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                  isActive
                    ? "text-cyan-300 bg-cyan-500/12"
                    : "text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/8"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="desktop-nav-active"
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-cyan-400"
                    style={{ boxShadow: "0 0 8px rgba(0,212,255,0.7)" }}
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-mono text-xs text-cyan-300/85 hover:text-cyan-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            style={{
              background: "rgba(0,212,255,0.08)",
              border: "1px solid rgba(0,212,255,0.22)",
            }}
          >
            <Terminal size={12} />
            <span className="hidden lg:inline">CMD</span>
            <kbd
              className="px-1.5 py-0.5 rounded text-[10px] text-cyan-300"
              style={{
                background: "rgba(0,212,255,0.12)",
                border: "1px solid rgba(0,212,255,0.25)",
              }}
            >
              ⌘K
            </kbd>
          </button>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-mono text-green-400/85 tracking-widest hidden lg:block tabular-nums">
              {istTime ? `${istTime} IST` : "ONLINE"}
            </span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pb-24 md:pb-12">
        <div id="section-profile" className="scroll-mt-14 md:scroll-mt-16">
          <HeroProfile
            onNavigate={scrollTo}
            onOpenResume={() => setResumeOpen(true)}
          />
        </div>
        <SectionDivider />
        <div id="section-overview" className="scroll-mt-16 md:scroll-mt-20">
          <SystemOverview />
        </div>
        <div id="section-experience" className="scroll-mt-16 md:scroll-mt-20">
          <ExperienceDatabase />
        </div>
        <SectionDivider />
        <div id="section-projects" className="scroll-mt-16 md:scroll-mt-20">
          <ProjectArchive />
        </div>
        <SectionDivider />
        <div id="section-skills" className="scroll-mt-16 md:scroll-mt-20">
          <SkillMatrix />
        </div>
        <SectionDivider />
        <div id="section-education" className="scroll-mt-16 md:scroll-mt-20">
          <Education />
        </div>
        <SectionDivider />
        <div id="section-operations" className="scroll-mt-16 md:scroll-mt-20">
          <CurrentOperations />
        </div>
        <SectionDivider />
        <div id="section-github" className="scroll-mt-16 md:scroll-mt-20">
          <GitHubStats />
        </div>
        <SectionDivider />
        <div id="section-contact" className="scroll-mt-16 md:scroll-mt-20">
          <ContactTerminal onOpenResume={() => setResumeOpen(true)} />
        </div>
      </main>

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onNavigate={scrollTo}
        onOpenResume={() => setResumeOpen(true)}
        onReplayBoot={onReplayBoot}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => scrollTo("profile")}
          aria-label="Scroll back to top"
          className="fixed bottom-20 md:bottom-7 xl:bottom-24 right-4 md:right-6 z-30 flex items-center gap-1.5 px-3 py-2 rounded-full font-mono text-[11px] tracking-wider text-cyan-200 border border-cyan-400/35 bg-[#030A0E]/90 backdrop-blur-md hover:border-cyan-300 hover:bg-cyan-500/15 transition-all shadow-[0_0_20px_rgba(0,212,255,0.16)]"
        >
          <ArrowUp size={13} className="text-cyan-300" />
          <span>TOP</span>
        </button>
      )}

      <MobileNav activeSection={activeSection} onNavigate={scrollTo} />
    </motion.div>
  );
}
