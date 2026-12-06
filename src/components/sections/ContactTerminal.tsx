"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  GitBranch,
  Link2,
  Mail,
  Download,
  Terminal,
  Send,
  ChevronRight,
  Globe,
  Copy,
  Check,
} from "lucide-react";
import { profile } from "@/lib/data";

const contactLinks = [
  {
    icon: GitBranch,
    label: "GitHub",
    sub: "github.com/harshh-0304",
    href: profile.github,
    color: "#00D4FF",
    command: "open github",
  },
  {
    icon: Link2,
    label: "LinkedIn",
    sub: "linkedin.com/in/harshh33",
    href: profile.linkedin,
    color: "#38bdf8",
    command: "open linkedin",
  },
  {
    icon: Mail,
    label: "Email",
    sub: profile.email,
    href: `mailto:${profile.email}`,
    color: "#00FF88",
    command: "send email",
    copyable: true,
  },
  {
    icon: Download,
    label: "Resume",
    sub: "Download Resume PDF",
    href: profile.resumeUrl,
    color: "#b7a6ff",
    command: "download resume",
    download: true,
  },
  {
    icon: Globe,
    label: "Website",
    sub: "harshjadav.com",
    href: profile.website,
    color: "#FFB800",
    command: "open website",
  },
];

const quickCommands = ["help", "whoami", "copy email", "download resume"];

export default function ContactTerminal() {
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "> HARSH.OS COMMUNICATION TERMINAL",
    "> READY — TYPE 'help' OR SELECT A QUICK COMMAND",
  ]);
  const [input, setInput] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [terminalLines]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
      return true;
    } catch {
      return false;
    }
  };

  const runCommand = async (rawCmd: string, executeAction: boolean) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    const line = `> $ ${rawCmd.trim()}`;

    if (cmd === "clear") {
      setTerminalLines(["> TERMINAL CLEARED"]);
      return;
    }

    const actions: Record<string, () => Promise<string> | string> = {
      "open github": () => {
        if (executeAction) window.open(profile.github, "_blank", "noopener,noreferrer");
        return "> OPENING GITHUB: github.com/harshh-0304";
      },
      "open linkedin": () => {
        if (executeAction) window.open(profile.linkedin, "_blank", "noopener,noreferrer");
        return "> OPENING LINKEDIN: linkedin.com/in/harshh33";
      },
      "open website": () => {
        if (executeAction) window.open(profile.website, "_blank", "noopener,noreferrer");
        return "> OPENING WEBSITE: harshjadav.com";
      },
      "send email": () => {
        if (executeAction) window.location.href = `mailto:${profile.email}`;
        return `> LAUNCHING MAIL CLIENT TO ${profile.email}`;
      },
      "copy email": async () => {
        const ok = await copyEmail();
        return ok
          ? `> COPIED ${profile.email} TO CLIPBOARD`
          : `> EMAIL: ${profile.email}`;
      },
      "download resume": () => {
        if (executeAction) {
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = "Harsh_Jadav_Resume.pdf";
          a.click();
        }
        return "> DOWNLOADING Harsh_Jadav_Resume.pdf...";
      },
      whoami: () => `> ${profile.name} — ${profile.role} (${profile.location})`,
      stack: () => `> ${profile.tagline}`,
      help: () =>
        "> COMMANDS: open github | open linkedin | open website | copy email | send email | download resume | whoami | stack | clear",
    };

    const handler = actions[cmd];
    const response = handler
      ? await handler()
      : `> ERROR: Unknown command '${rawCmd.trim()}'. Type 'help'.`;

    setTerminalLines((prev) => [...prev.slice(-10), line, response]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    runCommand(input, true);
    setInput("");
  };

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
            <span className="text-xs font-mono text-cyan-400/75 tracking-[0.28em]">SECTION 08</span>
            <div className="h-px flex-1 bg-cyan-500/20" />
          </div>
          <p className="mobile-section-label md:hidden mb-2">Contact</p>
          <h2 className="text-2xl md:text-4xl font-bold font-mono neon-cyan">
            <span className="md:hidden">Get in Touch</span>
            <span className="hidden md:inline">CONTACT TERMINAL</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-wider">
            DIRECT CHANNELS &amp; INTERACTIVE COMMAND LINE
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="space-y-3">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <div
                  key={link.label}
                  className="flex items-center gap-3.5 p-3.5 md:p-4 rounded-xl hud-card"
                  style={{
                    background: "rgba(0,212,255,0.03)",
                    border: "1px solid rgba(0,212,255,0.16)",
                  }}
                >
                  <a
                    href={link.href}
                    target={link.download || link.copyable ? undefined : "_blank"}
                    rel={link.download ? undefined : "noopener noreferrer"}
                    download={link.download ? "Harsh_Jadav_Resume.pdf" : undefined}
                    onClick={() => runCommand(link.command, false)}
                    className="flex items-center gap-3.5 flex-1 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: `${link.color}18`,
                        border: `1px solid ${link.color}35`,
                      }}
                    >
                      <Icon size={20} style={{ color: link.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className="font-mono font-bold text-sm tracking-wider"
                        style={{ color: link.color }}
                      >
                        {link.label.toUpperCase()}
                      </div>
                      <div className="text-xs font-mono text-slate-300 mt-0.5 truncate">
                        {link.sub}
                      </div>
                    </div>
                    <ChevronRight
                      size={16}
                      className="text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all shrink-0"
                    />
                  </a>

                  {link.copyable && (
                    <button
                      type="button"
                      onClick={() => runCommand("copy email", true)}
                      aria-label="Copy email address"
                      className="px-2.5 py-2 rounded-lg text-xs font-mono flex items-center gap-1.5 border border-green-400/30 text-green-300 bg-green-500/10 hover:bg-green-500/20 transition-colors shrink-0"
                    >
                      {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedEmail ? "COPIED" : "COPY"}</span>
                    </button>
                  )}
                </div>
              );
            })}

            <div
              className="p-4 rounded-xl flex items-center gap-3"
              style={{
                background: "rgba(0,255,136,0.06)",
                border: "1px solid rgba(0,255,136,0.24)",
              }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0" />
              <div>
                <div className="text-sm font-mono font-bold text-green-400 tracking-wider">
                  AVAILABLE FOR OPPORTUNITIES
                </div>
                <div className="text-xs font-mono text-green-300/75 mt-0.5 tracking-wider">
                  OPEN TO FULL-TIME &amp; CONTRACT SOFTWARE ENGINEERING ROLES
                </div>
              </div>
            </div>
          </div>

          <div
            className="hidden md:flex flex-col rounded-xl overflow-hidden"
            style={{
              background: "rgba(2, 8, 14, 0.88)",
              border: "1px solid rgba(0,212,255,0.24)",
            }}
          >
            <div
              className="flex items-center justify-between px-4 py-3 border-b"
              style={{ borderColor: "rgba(0,212,255,0.16)" }}
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/75" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/75" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/75" />
                </div>
                <div className="flex items-center gap-2 ml-2 text-xs font-mono text-cyan-300/75 tracking-widest">
                  <Terminal size={12} />
                  HARSH.OS // TERMINAL
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {quickCommands.map((qc) => (
                  <button
                    key={qc}
                    type="button"
                    onClick={() => runCommand(qc, true)}
                    className="text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/20 text-cyan-300/75 hover:text-cyan-200 hover:bg-cyan-500/12 transition-colors"
                  >
                    {qc}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 font-mono text-xs space-y-1.5 flex-1 min-h-[220px] max-h-[300px] overflow-y-auto">
              {terminalLines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.includes("ERROR")
                      ? "text-red-400"
                      : line.includes("$ ")
                      ? "text-white"
                      : "text-cyan-300/90"
                  }
                >
                  {line}
                </div>
              ))}
              <div ref={logEndRef} />
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 border-t"
              style={{ borderColor: "rgba(0,212,255,0.16)" }}
            >
              <Send size={13} className="text-cyan-400/75 shrink-0" />
              <span className="text-cyan-400 font-mono text-xs">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Terminal command input"
                placeholder="Type 'help', 'copy email', 'open github'..."
                className="flex-1 bg-transparent font-mono text-xs text-cyan-100 outline-none placeholder:text-slate-500 tracking-wide"
              />
            </form>
          </div>
        </div>

        <footer className="mt-14 pt-6 border-t border-cyan-500/15 text-center">
          <div className="text-xs font-mono text-slate-400">
            &copy; {new Date().getFullYear()} Harsh Jadav · HARSH.OS
          </div>
          <div className="text-[11px] font-mono text-slate-500 mt-1">
            Next.js · TypeScript · Tailwind CSS · Framer Motion
          </div>
        </footer>
      </div>
    </section>
  );
}
