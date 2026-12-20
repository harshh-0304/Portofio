"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  MapPin,
  ChevronRight,
  ExternalLink,
  FileText,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { profile, experiences, projects, skills } from "@/lib/data";
import DecryptedText from "@/components/bits/DecryptedText";
import RotatingText from "@/components/bits/RotatingText";
import SpotlightCard from "@/components/bits/SpotlightCard";
import { Magnet, StarBorder } from "@/components/bits/MotionWrappers";

interface Props {
  onNavigate?: (section: string) => void;
  onOpenResume?: () => void;
}

function AvatarOrbit({ sizeClass }: { sizeClass: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`relative shrink-0 ${sizeClass}`}>
      <motion.div
        className="absolute inset-[-12%] rounded-full border border-cyan-500/20"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[-6%] rounded-full border border-dashed border-cyan-400/35"
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
      <div
        className="relative w-full h-full rounded-full overflow-hidden"
        style={{
          border: "2px solid rgba(0,212,255,0.45)",
          boxShadow: "0 0 28px rgba(0,212,255,0.18)",
        }}
      >
        <Image src={profile.avatar} alt="Harsh Jadav" fill className="object-cover" priority />
        {!prefersReducedMotion && (
          <motion.div
            className="hidden lg:block absolute left-0 right-0 h-px pointer-events-none"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.55), transparent)",
            }}
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>
      <div
        className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#030A0E]"
        style={{ boxShadow: "0 0 10px rgba(0,255,136,0.75)" }}
      />
    </div>
  );
}

export default function HeroProfile({ onNavigate, onOpenResume }: Props) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRoles = experiences.filter((e) => e.status === "ACTIVE").length;
  const totalTech = skills.reduce((acc, s) => acc + s.items.length, 0);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = profile.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!copied) throw new Error("Copy failed");
      }
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      setCopiedEmail(true);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const quickStats = [
    { label: "EXPERIENCE", val: "2+ YRS", sub: "In Tech" },
    { label: "SHIPPED", val: `${projects.length}+`, sub: "Systems" },
    { label: "TECH STACK", val: `${totalTech}+`, sub: "Tools" },
    { label: "ACTIVE", val: `${activeRoles}`, sub: "Role" },
  ];

  const coreStack = [
    "TypeScript",
    "Next.js 16",
    "Python",
    "NestJS",
    "FastAPI",
    "PostgreSQL",
    "Workers",
    "Docker",
  ];

  const ctaItems = (
    <>
      <Magnet>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 lg:py-2.5 rounded-xl lg:rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,212,255,0.25)]"
          style={{
            background: "rgba(0,212,255,0.12)",
            border: "1px solid rgba(0,212,255,0.35)",
            color: "#00D4FF",
          }}
        >
          <ChevronRight size={14} />
          GITHUB
        </a>
      </Magnet>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl lg:rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:bg-cyan-500/12"
        style={{
          background: "rgba(0,212,255,0.06)",
          border: "1px solid rgba(0,212,255,0.22)",
          color: "#a5e8ff",
        }}
      >
        <ExternalLink size={13} />
        LINKEDIN
      </a>
      <Magnet>
        <button
          type="button"
          onClick={() =>
            onOpenResume
              ? onOpenResume()
              : window.open(profile.resumeUrl, "_blank", "noopener,noreferrer")
          }
          className="w-full flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl lg:rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:shadow-[0_0_16px_rgba(0,255,136,0.2)]"
          style={{
            background: "rgba(0,255,136,0.09)",
            border: "1px solid rgba(0,255,136,0.3)",
            color: "#00FF88",
          }}
        >
          <FileText size={13} />
          RESUME
        </button>
      </Magnet>
      <button
        type="button"
        onClick={() =>
          onNavigate
            ? onNavigate("contact")
            : (window.location.href = `mailto:${profile.email}`)
        }
        className="flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl lg:rounded-lg font-mono text-sm font-medium tracking-wider transition-all hover:scale-[1.02] hover:bg-violet-500/15"
        style={{
          background: "rgba(123,97,255,0.1)",
          border: "1px solid rgba(123,97,255,0.32)",
          color: "#c3b5ff",
        }}
      >
        <ChevronRight size={14} />
        CONTACT
      </button>
    </>
  );

  return (
    <section className="relative min-h-screen flex items-center px-5 lg:px-6 pt-20 pb-24 lg:pt-24 lg:pb-12">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr_265px] gap-7 lg:gap-9 items-center">
        <motion.div
          className="flex lg:flex-col items-center gap-4 lg:gap-5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AvatarOrbit sizeClass="w-16 h-16 lg:w-44 lg:h-44" />

          <div className="lg:hidden flex-1 min-w-0">
            <h1 className="text-[1.65rem] font-bold font-mono neon-cyan tracking-tight leading-none mb-1">
              {profile.name}
            </h1>
            <div className="text-sm text-cyan-200/80 font-mono">{profile.role}</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
              <MapPin size={11} className="text-cyan-400/70" />
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-2 w-full max-w-[228px]">
            {[
              { label: "STATUS", value: "ACTIVE", green: true },
              { label: "LOCATION", value: "INDIA" },
              { label: "EXPERIENCE", value: "2+ YRS" },
              { label: "OPEN TO", value: "WORK" },
            ].map((item) => (
              <div key={item.label} className="jarvis-panel rounded-lg p-2.5 text-center">
                <div className="text-[10px] font-mono text-cyan-400/65 tracking-wider mb-0.5">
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
            className="hidden lg:flex w-full max-w-[228px] rounded-lg px-3 py-2.5 items-center gap-2.5"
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <StarBorder color="#00FF88" className="rounded-full lg:rounded-sm mb-4 w-fit">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full lg:rounded-sm font-mono text-[10px] lg:text-xs tracking-widest"
              style={{
                background: "rgba(3, 18, 16, 0.96)",
                color: "#00FF88",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
              AVAILABLE FOR ENGINEERING ROLES
            </div>
          </StarBorder>

          <h1 className="hidden lg:block text-5xl xl:text-7xl font-bold leading-[0.95] mb-3">
            <DecryptedText
              text={profile.name}
              trigger="both"
              className="neon-cyan font-mono tracking-tight"
            />
          </h1>

          <div className="text-base lg:text-lg xl:text-xl font-mono text-cyan-300/90 mb-1.5 tracking-wide flex flex-wrap items-center gap-x-2">
            <span className="text-cyan-400/50">{"//"}</span>
            <span>{profile.role} ·</span>
            <RotatingText
              texts={[
                "Backend & Distributed Systems",
                "Idempotent FinTech Ledgers",
                "Cloudflare Edge Platforms",
                "Production AI & Voice Pipelines",
              ]}
              className="text-green-300"
            />
          </div>

          <div className="text-xs xl:text-sm font-mono text-cyan-300/70 mb-4 tracking-wider">
            {profile.tagline}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-300 mb-5">
            <span className="hidden lg:inline-flex items-center gap-1.5">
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
              className="inline-flex items-center gap-1.5 text-cyan-300/85 hover:text-cyan-200 transition-colors"
            >
              {copiedEmail ? (
                <Check size={12} className="text-green-400" />
              ) : (
                <>
                  <Mail size={12} className="hidden sm:inline" />
                  <Copy size={11} className="sm:hidden" />
                </>
              )}
              <span>{copiedEmail ? "Copied email!" : profile.email}</span>
            </button>
          </div>

          <SpotlightCard className="jarvis-panel rounded-xl p-4 lg:p-5 mb-5 lg:mb-6">
            <div className="hidden lg:block text-[11px] font-mono text-cyan-400/70 tracking-widest mb-2">
              ABOUT ME
            </div>
            <p className="text-slate-200 leading-relaxed text-sm xl:text-[15px]">
              {profile.summary}
            </p>
          </SpotlightCard>

          <div className="lg:hidden grid grid-cols-4 gap-2 mb-5">
            {quickStats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center py-2.5 rounded-xl"
                style={{
                  background: "rgba(0,212,255,0.05)",
                  border: "1px solid rgba(0,212,255,0.16)",
                }}
              >
                <div className="text-base font-bold font-mono text-cyan-300 leading-none tabular-nums">
                  {s.val}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">{s.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:flex lg:flex-wrap gap-2.5 lg:gap-3">{ctaItems}</div>
        </motion.div>

        <motion.div
          className="hidden lg:flex flex-col gap-3"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="text-xs font-mono text-cyan-400/70 tracking-[0.25em] mb-0.5">
            SYSTEM STATUS
          </div>
          {quickStats.map((stat) => (
            <SpotlightCard
              key={stat.label}
              className="jarvis-panel rounded-xl px-4 py-3 hud-card"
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
                style={{ background: "linear-gradient(90deg, rgba(0,212,255,0.5), transparent)" }}
              />
            </SpotlightCard>
          ))}

          <div className="jarvis-panel rounded-xl px-4 py-3.5">
            <div className="text-[10px] font-mono text-cyan-400/65 tracking-widest mb-2.5">
              CORE STACK
            </div>
            <div className="flex flex-wrap gap-1.5">
              {coreStack.map((t) => (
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

      <motion.button
        type="button"
        onClick={() => onNavigate?.("overview")}
        className="hidden lg:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-2 py-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.25 }}
      >
        <div className="text-[10px] font-mono text-cyan-300/65 group-hover:text-cyan-300 tracking-widest transition-colors">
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
