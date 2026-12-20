"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, ChevronRight } from "lucide-react";
import { education, concepts } from "@/lib/data";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/bits/SpotlightCard";

export default function Education() {
  const edu = education[0];

  return (
    <section className="py-12 md:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          section="05"
          mobileLabel="Education"
          title="EDUCATION"
          subtitle="ACADEMIC FOUNDATION & ENGINEERING KNOWLEDGE MAP"
          hideMobileSubtitle
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <SpotlightCard className="jarvis-panel rounded-xl p-6 md:p-7 h-full">
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: "linear-gradient(90deg, #00D4FF, rgba(0,212,255,0.12))" }}
            />

            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
              style={{
                background: "rgba(0,212,255,0.1)",
                border: "1px solid rgba(0,212,255,0.28)",
              }}
            >
              <GraduationCap size={20} className="text-cyan-300" aria-hidden="true" />
            </div>

            <div className="text-xs font-mono text-cyan-400/70 tracking-widest mb-1.5">
              DEGREE
            </div>
            <h3 className="text-xl font-bold font-mono text-cyan-100 mb-1">{edu.degree}</h3>
            <div className="text-base font-mono text-cyan-300/90 mb-0.5">{edu.institution}</div>
            <div className="text-sm font-mono text-slate-400 mb-4">{edu.location}</div>

            <div className="flex flex-wrap gap-4 mb-5">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <Calendar size={12} className="text-cyan-400" aria-hidden="true" />
                {edu.period}
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <Award size={12} className="text-amber-400" aria-hidden="true" />
                <span className="text-amber-300 font-bold">CGPA: {edu.cgpa}</span>
              </div>
            </div>

            <div className="space-y-2">
              {edu.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <ChevronRight size={14} className="text-cyan-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="absolute bottom-4 right-4 w-5 h-5 corner-br opacity-75" />
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.08 }}
          >
            <SpotlightCard className="jarvis-panel rounded-xl p-6 md:p-7 h-full">
            <div className="text-xs font-mono text-cyan-400/70 tracking-widest mb-1.5">
              CORE CONCEPTS
            </div>
            <h3 className="text-lg font-bold font-mono text-cyan-100 mb-4">
              Engineering Knowledge Map
            </h3>

            <div className="flex flex-wrap gap-2">
              {concepts.map((concept) => (
                <span
                  key={concept}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg"
                  style={{
                    background: "rgba(0,212,255,0.08)",
                    border: "1px solid rgba(0,212,255,0.22)",
                    color: "#9ae8ff",
                  }}
                >
                  {concept}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(0,212,255,0.14)" }}>
              <div className="text-xs font-mono text-cyan-400/70 tracking-widest mb-3">
                CURRENT FOCUS
              </div>
              <div className="space-y-2.5">
                {[
                  "Idempotent payment ledgers & distributed transaction locks (PostgreSQL, Redis)",
                  "Edge-serverless APIs & compliance-hardened SaaS (ISO 27001, SOC 2, GDPR)",
                  "Applied AI systems across multi-engine LLMs, voice AI & threat intelligence",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                      style={{ background: "#00FF88" }}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
