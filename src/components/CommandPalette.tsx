"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ArrowRight, Search, X } from "lucide-react";
import { profile } from "@/lib/data";

interface Command {
  id: string;
  label: string;
  description: string;
  shortcut?: string;
  action: () => void;
  category: string;
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (section: string) => void;
  onOpenResume?: () => void;
  onReplayBoot?: () => void;
}

export default function CommandPalette({
  open,
  onOpenChange,
  onNavigate,
  onOpenResume,
  onReplayBoot,
}: Props) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const commands = useMemo<Command[]>(() => {
    const base: Command[] = [
      {
        id: "profile",
        label: "Show Profile",
        description: "Navigate to engineer profile",
        shortcut: "P",
        action: () => onNavigate("profile"),
        category: "NAVIGATION",
      },
      {
        id: "overview",
        label: "Show System Overview",
        description: "View key engineering metrics and availability",
        shortcut: "O",
        action: () => onNavigate("overview"),
        category: "NAVIGATION",
      },
      {
        id: "experience",
        label: "Show Experience",
        description: "Browse work history and production impact",
        shortcut: "E",
        action: () => onNavigate("experience"),
        category: "NAVIGATION",
      },
      {
        id: "projects",
        label: "Show Projects",
        description: "Browse the architecture and open-source archive",
        shortcut: "J",
        action: () => onNavigate("projects"),
        category: "NAVIGATION",
      },
      {
        id: "skills",
        label: "Show Skills",
        description: "Explore engineering stack and proficiency tiers",
        shortcut: "S",
        action: () => onNavigate("skills"),
        category: "NAVIGATION",
      },
      {
        id: "education",
        label: "Show Education",
        description: "View B.E. Computer Engineering & knowledge map",
        shortcut: "D",
        action: () => onNavigate("education"),
        category: "NAVIGATION",
      },
      {
        id: "operations",
        label: "Show Current Operations",
        description: "View current builds, focus, and system activity log",
        shortcut: "L",
        action: () => onNavigate("operations"),
        category: "NAVIGATION",
      },
      {
        id: "github-section",
        label: "Show GitHub Activity",
        description: "Inspect repository stats and language mix",
        shortcut: "G",
        action: () => onNavigate("github"),
        category: "NAVIGATION",
      },
      {
        id: "contact",
        label: "Contact Terminal",
        description: "Open interactive terminal & direct links",
        shortcut: "C",
        action: () => onNavigate("contact"),
        category: "NAVIGATION",
      },
      {
        id: "preview-resume",
        label: "Preview Resume",
        description: "Open interactive PDF resume viewer",
        shortcut: "R",
        action: () =>
          onOpenResume
            ? onOpenResume()
            : window.open(profile.resumeUrl, "_blank", "noopener,noreferrer"),
        category: "ACTION",
      },
      {
        id: "resume",
        label: "Download Resume PDF",
        description: "Download Harsh Jadav Resume PDF",
        action: () => {
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = "Harsh_Jadav_Resume.pdf";
          a.click();
        },
        category: "ACTION",
      },
      {
        id: "copy-email",
        label: "Copy Email Address",
        description: profile.email,
        action: () => {
          navigator.clipboard?.writeText(profile.email);
        },
        category: "ACTION",
      },
      {
        id: "email",
        label: "Send Email",
        description: `Compose email to ${profile.email}`,
        action: () => {
          window.location.href = `mailto:${profile.email}`;
        },
        category: "ACTION",
      },
      {
        id: "github",
        label: "Open GitHub",
        description: "Visit github.com/harshh-0304",
        action: () => window.open(profile.github, "_blank", "noopener,noreferrer"),
        category: "EXTERNAL",
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        description: "Visit linkedin.com/in/harshh33",
        action: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
        category: "EXTERNAL",
      },
      {
        id: "website",
        label: "Open harshjadav.com",
        description: "Visit primary portfolio domain",
        action: () => window.open(profile.website, "_blank", "noopener,noreferrer"),
        category: "EXTERNAL",
      },
    ];

    if (onReplayBoot) {
      base.push({
        id: "replay-boot",
        label: "Replay Boot Sequence",
        description: "Restart HARSH.OS initialization animation",
        action: onReplayBoot,
        category: "SYSTEM",
      });
    }

    return base;
  }, [onNavigate, onOpenResume, onReplayBoot]);

  const filtered = useMemo(
    () =>
      commands.filter(
        (cmd) =>
          !query ||
          cmd.label.toLowerCase().includes(query.toLowerCase()) ||
          cmd.description.toLowerCase().includes(query.toLowerCase()) ||
          cmd.category.toLowerCase().includes(query.toLowerCase())
      ),
    [commands, query]
  );

  const closePalette = useCallback(() => {
    onOpenChange(false);
    setQuery("");
    setActiveIndex(0);
  }, [onOpenChange]);

  const execute = useCallback(
    (cmd: Command) => {
      cmd.action();
      closePalette();
    },
    [closePalette]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        Boolean(target?.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          closePalette();
        } else {
          setQuery("");
          setActiveIndex(0);
          onOpenChange(true);
        }
      } else if (
        e.key === "/" &&
        !open &&
        !isTyping &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !document.querySelector('[role="dialog"][aria-modal="true"]')
      ) {
        e.preventDefault();
        setQuery("");
        setActiveIndex(0);
        onOpenChange(true);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onOpenChange, closePalette]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => inputRef.current?.focus(), 30);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
        previousFocusRef.current?.focus?.();
      };
    }
  }, [open]);

  useEffect(() => {
    const activeCmd = filtered[activeIndex];
    if (activeCmd) {
      itemRefs.current[activeCmd.id]?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, filtered]);

  const handleDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      execute(filtered[activeIndex]);
    } else if (e.key === "Tab" && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'input, button, [href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const grouped = filtered.reduce(
    (acc, cmd) => {
      if (!acc[cmd.category]) acc[cmd.category] = [];
      acc[cmd.category].push(cmd);
      return acc;
    },
    {} as Record<string, Command[]>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] md:pt-[15vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <div className="absolute inset-0 cmd-overlay" onClick={closePalette} />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onKeyDown={handleDialogKeyDown}
            className="relative w-full max-w-2xl rounded-xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(0,20,35,0.98) 0%, rgba(3,10,14,0.98) 100%)",
              border: "1px solid rgba(0,212,255,0.35)",
              boxShadow: "0 0 60px rgba(0,212,255,0.14), 0 20px 60px rgba(0,0,0,0.6)",
            }}
            initial={{ scale: 0.96, y: -12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: -12, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(0,212,255,0.85) 50%, transparent)",
              }}
            />

            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: "rgba(0,212,255,0.14)" }}
            >
              <Search size={16} className="text-cyan-400/75 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search sections, actions, or links..."
                aria-label="Search commands"
                className="flex-1 bg-transparent font-mono text-sm text-cyan-100 outline-none placeholder:text-slate-400 tracking-wide"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="text-cyan-400/70 hover:text-cyan-300 transition-colors p-1"
                >
                  <X size={14} />
                </button>
              )}
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="text-xs font-mono px-2 py-0.5 rounded text-cyan-300/75 hover:text-cyan-200 hover:bg-cyan-500/10 shrink-0"
                style={{ border: "1px solid rgba(0,212,255,0.2)" }}
              >
                ESC
              </button>
            </div>

            <div className="max-h-[400px] overflow-y-auto p-2">
              {Object.keys(grouped).length === 0 ? (
                <div className="text-center py-8 text-slate-400 font-mono text-sm">
                  No commands found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                Object.entries(grouped).map(([category, cmds]) => (
                  <div key={category} className="mb-2">
                    <div className="px-3 py-1.5 text-[11px] font-mono text-cyan-400/60 tracking-[0.25em]">
                      {category}
                    </div>
                    {cmds.map((cmd) => {
                      const globalIndex = filtered.indexOf(cmd);
                      const isActive = globalIndex === activeIndex;

                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          ref={(el) => {
                            itemRefs.current[cmd.id] = el;
                          }}
                          onClick={() => execute(cmd)}
                          onMouseEnter={() => setActiveIndex(globalIndex)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                          style={{
                            background: isActive ? "rgba(0,212,255,0.12)" : "transparent",
                            border: isActive
                              ? "1px solid rgba(0,212,255,0.28)"
                              : "1px solid transparent",
                          }}
                        >
                          <div
                            className="w-7 h-7 rounded flex items-center justify-center shrink-0"
                            style={{
                              background: isActive
                                ? "rgba(0,212,255,0.2)"
                                : "rgba(0,212,255,0.06)",
                            }}
                          >
                            <Terminal
                              size={13}
                              className={isActive ? "text-cyan-300" : "text-cyan-400/60"}
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div
                              className={`text-sm font-mono font-medium ${
                                isActive ? "text-cyan-100" : "text-cyan-200/80"
                              }`}
                            >
                              {cmd.label}
                            </div>
                            <div className="text-xs font-mono text-slate-400 truncate mt-0.5">
                              {cmd.description}
                            </div>
                          </div>

                          {cmd.shortcut && (
                            <kbd
                              className="text-xs font-mono px-1.5 py-0.5 rounded text-cyan-300/70 shrink-0"
                              style={{ border: "1px solid rgba(0,212,255,0.18)" }}
                            >
                              {cmd.shortcut}
                            </kbd>
                          )}

                          {isActive && <ArrowRight size={14} className="text-cyan-300 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div
              className="flex items-center justify-between px-4 py-2 border-t text-xs font-mono text-slate-400"
              style={{ borderColor: "rgba(0,212,255,0.12)" }}
            >
              <div className="flex items-center gap-4 tracking-wider">
                <span>↑↓ navigate</span>
                <span>↵ execute</span>
                <span>ESC close</span>
              </div>
              <div className="text-cyan-400/55 tracking-widest">HARSH.OS</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
