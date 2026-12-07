"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import DecryptedText from "@/components/bits/DecryptedText";

interface Props {
  section: string;
  mobileLabel?: string;
  title: string;
  mobileTitle?: string;
  subtitle: string;
  hideMobileEyebrow?: boolean;
  hideMobileSubtitle?: boolean;
  titleSlot?: ReactNode;
  children?: ReactNode;
}

export default function SectionHeader({
  section,
  mobileLabel,
  title,
  mobileTitle,
  subtitle,
  hideMobileEyebrow = false,
  hideMobileSubtitle = false,
  titleSlot,
  children,
}: Props) {
  return (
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
          SECTION {section}
        </span>
        <div className="h-px flex-1 bg-cyan-500/20" />
      </div>

      {mobileLabel && !hideMobileEyebrow && (
        <p className="mobile-section-label md:hidden mb-2">{mobileLabel}</p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <h2 className="text-2xl md:text-4xl font-bold font-mono neon-cyan">
          {mobileTitle ? (
            <>
              <span className="md:hidden">{mobileTitle}</span>
              <span className="hidden md:inline">
                <DecryptedText text={title} trigger="both" />
              </span>
            </>
          ) : (
            <DecryptedText text={title} trigger="both" />
          )}
        </h2>
        {titleSlot}
      </div>

      <p
        className={`${
          hideMobileSubtitle ? "hidden md:block" : ""
        } text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-widest`}
      >
        {subtitle}
      </p>

      {children}
    </motion.div>
  );
}
