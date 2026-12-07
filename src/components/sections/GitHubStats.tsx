"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Star, GitFork, Eye, Code2, ExternalLink, RotateCw } from "lucide-react";
import { profile } from "@/lib/data";
import DecryptedText from "@/components/bits/DecryptedText";

interface GitHubPayload {
  user: {
    public_repos: number;
    followers: number;
    totalStars: number;
    languageCount: number;
  };
  languages: { name: string; pct: number }[];
  repos: {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
  }[];
}

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C#": "#178600",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
};

export default function GitHubStats() {
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [reloadTick, setReloadTick] = useState(0);

  const loadStats = useCallback(() => {
    setLoading(true);
    setError(false);
    setReloadTick((n) => n + 1);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json() as Promise<GitHubPayload>;
      })
      .then((json) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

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
            <span className="text-xs font-mono text-cyan-400/75 tracking-[0.28em]">SECTION 07</span>
            <div className="h-px flex-1 bg-cyan-500/20" />
          </div>
          <p className="mobile-section-label md:hidden mb-2">Open Source</p>
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-2xl md:text-4xl font-bold font-mono neon-cyan">
              <DecryptedText text="GITHUB" trigger="both" />
            </h2>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300/80 hover:text-cyan-200 transition-colors tracking-widest"
            >
              <ExternalLink size={12} />
              harshh-0304
            </a>
          </div>
          <p className="hidden md:block text-slate-400 font-mono text-xs md:text-sm mt-1.5 tracking-widest">
            REPOSITORY TELEMETRY — CACHED HOURLY
          </p>
        </motion.div>

        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" aria-label="Loading GitHub metrics">
            {[0, 1, 2, 3].map((n) => (
              <div key={n} className="jarvis-panel rounded-xl p-5 h-28 animate-pulse bg-cyan-500/5" />
            ))}
          </div>
        )}

        {error && (
          <div className="jarvis-panel rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-sm text-red-300/90">
              {">"} GITHUB TELEMETRY TEMPORARILY UNAVAILABLE
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={loadStats}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-cyan-200 border border-cyan-400/35 hover:bg-cyan-500/15 transition-colors"
              >
                <RotateCw size={12} />
                RETRY
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-green-300 border border-green-400/35 hover:bg-green-500/10 transition-colors"
              >
                OPEN GITHUB <ExternalLink size={12} />
              </a>
            </div>
          </div>
        )}

        {!loading && !error && data && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
              {[
                { label: "REPOSITORIES", value: data.user.public_repos, icon: GitBranch },
                { label: "TOTAL STARS", value: data.user.totalStars, icon: Star },
                { label: "FOLLOWERS", value: data.user.followers, icon: Eye },
                { label: "LANGUAGES", value: data.user.languageCount, icon: Code2 },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: i * 0.05 }}
                    className="jarvis-panel rounded-xl p-5 relative overflow-hidden hud-card"
                  >
                    <Icon size={15} className="text-cyan-400/75 mb-2.5" />
                    <div className="text-3xl font-bold font-mono neon-cyan tabular-nums mb-1">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-mono text-slate-300/80 tracking-widest">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="jarvis-panel rounded-xl p-6">
                <div className="text-xs font-mono text-cyan-400/75 tracking-widest mb-4">
                  LANGUAGE DISTRIBUTION
                </div>
                <div className="space-y-3.5">
                  {data.languages.map((lang, i) => {
                    const color = langColors[lang.name] ?? "#00D4FF";
                    return (
                      <div key={lang.name}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                            <span className="text-xs font-mono text-slate-200">{lang.name}</span>
                          </div>
                          <span className="text-xs font-mono text-cyan-300/80 tabular-nums">
                            {lang.pct}%
                          </span>
                        </div>
                        <div
                          className="h-1.5 rounded-full overflow-hidden"
                          style={{ background: "rgba(0,212,255,0.1)" }}
                        >
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: color }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${lang.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: i * 0.05 }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-2 space-y-2.5">
                <div className="text-xs font-mono text-cyan-400/75 tracking-widest mb-3">
                  RECENT REPOSITORIES
                </div>
                {data.repos.map((repo) => {
                  const color = langColors[repo.language ?? ""] ?? "#00D4FF";
                  return (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-xl group hud-card"
                      style={{
                        background: "rgba(0,212,255,0.04)",
                        border: "1px solid rgba(0,212,255,0.14)",
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <GitBranch size={14} className="text-cyan-400/70 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-mono text-cyan-200 font-semibold truncate group-hover:text-cyan-300 transition-colors">
                            {repo.name}
                          </div>
                          {repo.description && (
                            <div className="text-xs text-slate-400 truncate mt-0.5">
                              {repo.description}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3.5 shrink-0 ml-3">
                        {repo.language && (
                          <div className="hidden sm:flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                            <span className="text-xs font-mono text-slate-300">{repo.language}</span>
                          </div>
                        )}
                        <span className="flex items-center gap-1 text-xs font-mono text-slate-300 tabular-nums">
                          <Star size={11} className="text-amber-400/80" />
                          {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-mono text-slate-300 tabular-nums">
                          <GitFork size={11} className="text-cyan-400/75" />
                          {repo.forks_count}
                        </span>
                        <ExternalLink
                          size={12}
                          className="text-slate-400 group-hover:text-cyan-300 transition-colors"
                        />
                      </div>
                    </a>
                  );
                })}

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-mono tracking-widest text-cyan-300/85 hover:text-cyan-200 hover:bg-cyan-500/8 transition-colors"
                  style={{ border: "1px solid rgba(0,212,255,0.2)" }}
                >
                  <ExternalLink size={12} />
                  VIEW ALL REPOSITORIES ON GITHUB
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
