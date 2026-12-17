"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { profile } from "@/lib/data";
import { useModalNavigation } from "@/lib/useModalNavigation";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: Props) {
  const { closeButtonRef } = useModalNavigation(open ? 0 : null, 0, (next) => {
    if (next === null) onClose();
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <div className="absolute inset-0 cmd-overlay" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="relative w-full max-w-4xl h-[86vh] flex flex-col rounded-xl overflow-hidden"
            style={{
              background: "rgba(3, 12, 20, 0.98)",
              border: "1px solid rgba(0, 212, 255, 0.35)",
              boxShadow: "0 0 60px rgba(0, 212, 255, 0.14)",
            }}
            initial={{ scale: 0.96, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 12, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <div
              className="flex items-center justify-between gap-3 px-4 md:px-6 py-3.5 border-b"
              style={{ borderColor: "rgba(0, 212, 255, 0.16)" }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText size={16} className="text-green-400 shrink-0" aria-hidden="true" />
                <h3
                  id="resume-modal-title"
                  className="text-xs md:text-sm font-mono font-bold text-cyan-200 tracking-wider truncate"
                >
                  Harsh_Jadav_Resume.pdf
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-cyan-300 border border-cyan-500/25 hover:bg-cyan-500/12 transition-colors"
                >
                  <ExternalLink size={12} aria-hidden="true" />
                  <span className="hidden sm:inline">OPEN TAB</span>
                </a>
                <a
                  href={profile.resumeUrl}
                  download="Harsh_Jadav_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-green-300 border border-green-400/35 bg-green-500/10 hover:bg-green-500/20 transition-colors"
                >
                  <Download size={12} aria-hidden="true" />
                  <span>DOWNLOAD</span>
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="p-1.5 rounded-lg border border-cyan-500/25 text-cyan-300/85 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <iframe
              src={`${profile.resumeUrl}#view=FitH`}
              title="Harsh Jadav Resume PDF"
              className="w-full flex-1 bg-slate-900"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
