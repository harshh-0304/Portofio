"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  MapPin,
  ChevronRight,
  ExternalLink,
  Download,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { profile, experiences, projects, skills } from "@/lib/data";

interface Props {
  onNavigate?: (section: string) => void;
}

export default function HeroProfile({ onNavigate }: Props) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const activeRoles = experiences.filter((e) => e.status === "ACTIVE").length;
  const totalTech = skills.reduce((acc, s) => acc + s.items.length, 0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="relative">
      <div
        className="lg:hidden min-h-screen flex flex-col justify-center px-5"
        style={{
          paddingTop: "calc(env(safe-area-inset-top, 0px) + 74px)",
          paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 84px)",
        }}
      >
        <motion.div
          className="flex items-center gap-4 mb-5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
        >
          <div className="relative shrink-0 w-16 h-16">
            <motion.div
              className="absolute inset-[-6px] rounded-full border border-cyan-500/25"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-[-2px] rounded-full border border-dashed border-cyan-400/40"
              animate={{ rotate: -360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-cyan-400/60">
              <Image src={profile.avatar} alt="Harsh Jadav" fill className="object-cover" priority />
            </div>
            <div
              className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-[#030A0E]"
              style={{ boxShadow: "0 0 8px rgba(0,255,136,0.7)" }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="text-[1.65rem] font-bold font-mono neon-cyan tracking-tight leading-none mb-1">
              {profile.name}
            </h1>
            <div className="text-sm text-cyan-200/80 font-mono">{profile.role}</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
              <MapPin size={11} className="text-cyan-400/70" />
              <span>{profile.location}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="flex items-center gap-2 mb-5 self-start px-3 py-1.5 rounded-full"
          style={{
            background: "rgba(0, 255, 136, 0.07)",
            border: "1px solid rgba(0, 255, 136, 0.25)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.06 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[10px] font-mono text-green-300 tracking-[0.1em] uppercase">
            Available for engineering roles
          </span>
        </motion.div>

        <motion.p
          className="text-sm text-slate-300 leading-relaxed mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.1 }}
        >
          {profile.summary}
        </motion.p>

        <motion.div
          className="grid grid-cols-4 gap-2 mb-6"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.14 }}
        >
          {[
            { value: "2+", label: "Years" },
            { value: `${projects.length}+`, label: "Systems" },
            { value: `${totalTech}+`, label: "Skills" },
            { value: `${activeRoles}`, label: "Active" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center py-2.5 rounded-xl"
              style={{
                background: "rgba(0,212,255,0.05)",
                border: "1px solid rgba(0,212,255,0.14)",
              }}
            >
              <div className="text-base font-bold font-mono text-cyan-300 leading-none">
                {s.value}
              </div>
              <div className="text-[10px] text-slate-400 mt-1 font-sans">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-col gap-2.5"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.18 }}
        >
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-sm font-semibold active:scale-[0.98] transition-transform"
              style={{
                background: "rgba(0,212,255,0.12)",
                border: "1px solid rgba(0,212,255,0.32)",
                color: "#00D4FF",
              }}
            >
              <ChevronRight size={14} />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-sm font-semibold active:scale-[0.98] transition-transform"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#e2f0f7",
              }}
            >
              <ExternalLink size={14} />
              LinkedIn
            </a>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={profile.resumeUrl}
              download="Harsh_Jadav_Resume.pdf"
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-sm font-medium active:scale-[0.98] transition-transform"
              style={{
                background: "rgba(0,255,136,0.09)",
                border: "1px solid rgba(0,255,136,0.25)",
                color: "#00FF88",
              }}
            >
              <Download size={13} />
              Resume
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-sm font-medium active:scale-[0.98] transition-transform"
              style={{
                background: "rgba(123,97,255,0.09)",
                border: "1px solid rgba(123,97,255,0.28)",
                color: "#b7a6ff",
              }}
            >
              {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
              {copiedEmail ? "Copied!" : "Copy Email"}
            </button>
          </div>
        </motion.div>
      </div>

      <div className="hidden lg:flex relative min-h-screen items-center px-6 pt-20 pb-12">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-[260px_1fr_270px] gap-8 xl:gap-10 items-center">
          <motion.div
            className="flex flex-col items-center gap-5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="relative">
              <motion.div
                className="absolute rounded-full"
                style={{ inset: "-24px", border: "1px solid rgba(0,212,255,0.16)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute rounded-full"
                style={{ inset: "-14px", border: "1px dashed rgba(0,212,255,0.32)" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute rounded-full overflow-hidden pointer-events-none"
                style={{ inset: "-6px" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 65%, rgba(0,212,255,0.22) 82%, rgba(0,212,255,0.5) 100%)",
                  }}
                />
              </motion.div>
              <div
                className="relative w-44 h-44 rounded-full overflow-hidden"
                style={{
                  border: "2px solid rgba(0,212,255,0.45)",
                  boxShadow: "0 0 28px rgba(0,212,255,0.18)",
                }}
              >
                <Image src={profile.avatar} alt="Harsh Jadav" fill className="object-cover" priority />
                <div className="absolute inset-0" style={{ background: "rgba(0,212,255,0.03)" }} />
                <motion.div
                  className="absolute left-0 right-0 h-px pointer-events-none"
                  style={{
                    background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.55), transparent)",
                  }}
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </div>
              {[
                "top-0 left-0 border-t border-l",
                "top-0 right-0 border-t border-r",
                "bottom-0 left-0 border-b border-l",
                "bottom-0 right-0 border-b border-r",
              ].map((cls, i) => (
                <div
                  key={i}
                  className={`absolute w-3.5 h-3.5 ${cls} border-cyan-400/70`}
                  style={{ margin: "-1px" }}
                />
              ))}
              <div
                className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#030A0E]"
                style={{ boxShadow: "0 0 10px rgba(0,255,136,0.75)" }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 w-full max-w-[228px]">
              {[
                { label: "STATUS", value: "ACTIVE", green: true },
                { label: "LOCATION", value: "INDIA" },
                { label: "EXPERIENCE", value: "2+ YRS" },
                { label: "OPEN TO", value: "WORK" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="jarvis-panel rounded-lg p-2.5 text-center transition-transform hover:scale-[1.03]"
                >
                  <div className="text-[10px] font-mono text-cyan-400/60 tracking-wider mb-0.5">
                    {item.label}
                  </div>
                  <div
                    className={`text-xs font-mono font-bold tracking-widest ${
                      item.green ? "text-green-400" : "text-cyan-300"
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="w-full max-w-[228px] rounded-lg px-3 py-2.5 flex items-center gap-2.5"
              style={{
                background: "rgba(0,255,136,0.06)",
                border: "1px solid rgba(0,255,136,0.24)",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 shrink-0 animate-pulse" />
              <div>
                <div className="text-[11px] font-mono text-green-400 tracking-widest font-bold leading-tight">
                  AVAILABLE
                </div>
                <div className="text-[10px] font-mono text-green-300/70 tracking-wider leading-tight">
                  FOR ENGINEERING ROLES
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col min-w-0"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-sm mb-4 w-fit font-mono text-xs tracking-widest"
              style={{
                background: "rgba(0,212,255,0.09)",
                border: "1px solid rgba(0,212,255,0.28)",
                color: "#00D4FF",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
              ENGINEER PROFILE · ACTIVE
            </div>

            <h1 className="text-5xl xl:text-7xl font-bold leading-[0.95] mb-3">
              <span className="neon-cyan font-mono tracking-tight">{profile.name}</span>
            </h1>

            <div className="text-lg xl:text-xl font-mono text-cyan-300/90 mb-1.5 tracking-wide">
              <span className="text-cyan-400/50">{"// "}</span>
              {profile.role}, Backend &amp; Full-Stack
            </div>

            <div className="text-xs xl:text-sm font-mono text-cyan-300/65 mb-4 tracking-wider">
              {profile.tagline}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-300 mb-5">
              <span className="flex items-center gap-1.5">
                <MapPin size={12} className="text-cyan-400" />
                {profile.location}
              </span>
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
              >
                harshjadav.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-cyan-300/80 hover:text-cyan-200 transition-colors"
              >
                {copiedEmail ? <Check size={12} className="text-green-400" /> : <Mail size={12} />}
                <span>{copiedEmail ? "Copied bakasakuta33@gmail.com" : profile.email}</span>
              </button>
            </div>

            <div className="jarvis-panel rounded-xl p-5 mb-6">
              <div className="text-[11px] font-mono text-cyan-400/70 tracking-widest mb-2">
                ABOUT ME
              </div>
              <p className="text-slate-200 leading-relaxed text-sm xl:text-[15px]">
                {profile.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,212,255,0.25)]"
                style={{
                  background: "rgba(0,212,255,0.12)",
                  border: "1px solid rgba(0,212,255,0.35)",
                  color: "#00D4FF",
                }}
              >
                <ChevronRight size={14} />
                GITHUB
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:bg-cyan-500/12"
                style={{
                  background: "rgba(0,212,255,0.06)",
                  border: "1px solid rgba(0,212,255,0.22)",
                  color: "#a5e8ff",
                }}
              >
                <ExternalLink size={13} />
                LINKEDIN
              </a>
              <a
                href={profile.resumeUrl}
                download="Harsh_Jadav_Resume.pdf"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:shadow-[0_0_16px_rgba(0,255,136,0.2)]"
                style={{
                  background: "rgba(0,255,136,0.09)",
                  border: "1px solid rgba(0,255,136,0.3)",
                  color: "#00FF88",
                }}
              >
                <Download size={13} />
                RESUME
              </a>
              <button
                type="button"
                onClick={() =>
                  onNavigate
                    ? onNavigate("contact")
                    : (window.location.href = `mailto:${profile.email}`)
                }
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:bg-violet-500/15"
                style={{
                  background: "rgba(123,97,255,0.1)",
                  border: "1px solid rgba(123,97,255,0.32)",
                  color: "#c3b5ff",
                }}
              >
                <ChevronRight size={14} />
                CONTACT
              </button>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
          >
            <div className="text-xs font-mono text-cyan-400/70 tracking-[0.25em] mb-0.5">
              SYSTEM STATUS
            </div>
            {[
              { label: "EXPERIENCE", val: "2+ YRS", sub: "In Tech" },
              { label: "SHIPPED SYSTEMS", val: `${projects.length}+`, sub: "Prod & Open Source" },
              { label: "TECH STACK", val: `${totalTech}+`, sub: "Core Capabilities" },
              { label: "ACTIVE ROLES", val: `${activeRoles}`, sub: "Current" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="jarvis-panel rounded-xl px-4 py-3 relative overflow-hidden hud-card"
              >
                <div className="text-[10px] font-mono text-cyan-400/65 tracking-widest mb-0.5">
                  {stat.label}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono neon-cyan tabular-nums">
                    {stat.val}
                  </span>
                  <span className="text-xs font-mono text-slate-300/80">{stat.sub}</span>
                </div>
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{
                    background: "linear-gradient(90deg, rgba(0,212,255,0.5), transparent)",
                  }}
                />
              </div>
            ))}

            <div className="jarvis-panel rounded-xl px-4 py-3.5">
              <div className="text-[10px] font-mono text-cyan-400/65 tracking-widest mb-2.5">
                CORE STACK
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "TypeScript",
                  "Next.js 16",
                  "Python",
                  "NestJS",
                  "FastAPI",
                  "PostgreSQL",
                  "Workers",
                  "Docker",
                ].map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded"
                    style={{
                      background: "rgba(0,212,255,0.08)",
                      border: "1px solid rgba(0,212,255,0.22)",
                      color: "#8ce9ff",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="rounded-xl px-4 py-3"
              style={{
                background: "rgba(0,255,136,0.06)",
                border: "1px solid rgba(0,255,136,0.25)",
              }}
            >
              <div className="text-[10px] font-mono text-green-300/75 tracking-widest mb-1">
                CURRENT FOCUS
              </div>
              <div className="text-sm font-mono font-bold text-green-400">
                Enterprise FinTech &amp; SaaS
              </div>
              <div className="text-[11px] font-mono text-green-300/70 mt-0.5">
                Software Engineer · Jul 2026
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => onNavigate?.("overview")}
        className="hidden lg:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-2 py-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
      >
        <div className="text-[10px] font-mono text-cyan-300/60 group-hover:text-cyan-300 tracking-widest transition-colors">
          SCROLL TO EXPLORE
        </div>
        <motion.div
          className="w-px h-7 bg-gradient-to-b from-cyan-400/70 to-transparent"
          animate={{ scaleY: [1, 0.55, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </motion.button>
    </section>
  );
}
