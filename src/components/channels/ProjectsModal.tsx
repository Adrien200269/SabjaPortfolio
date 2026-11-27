"use client";

import React from "react";
import { PROFILE } from "@/data/portfolio";
import { useLiveProjects } from "@/hooks/use-live-projects";
import { ExternalLink, Code2 } from "lucide-react";

export function ProjectsModal({ onClose }: { onClose: () => void }) {
  const { projects, loading, lastSynced, refresh } = useLiveProjects();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#1E1813] text-[#FAF3E3] border border-[#D6BE96]/35 shadow-[12px_12px_0_#0A0806] p-6 sm:p-9"
      >
        <div className="absolute top-5 right-5 flex items-center gap-2">
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="font-mono text-xs border border-[#F59E0B]/50 px-2.5 py-1 text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#1E1813] transition-colors cursor-pointer disabled:opacity-50"
          >
            {loading ? "SYNCING..." : "↻ SYNC"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs border border-[#D6BE96]/40 px-2.5 py-1 text-[#D6BE96] hover:bg-[#FAF3E3] hover:text-[#1E1813] transition-colors cursor-pointer"
          >
            CLOSE ✕
          </button>
        </div>

        <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#F59E0B] mb-2 pr-36">
          THE ORANGE CHANNEL · {loading ? "SYNCING VERCEL..." : `${projects.length} LIVE ON VERCEL`}{lastSynced ? ` · UPDATED ${lastSynced}` : ""}
        </div>
        <h2 className="font-serif italic font-bold text-4xl sm:text-5xl text-[#FAF3E3] mb-2">
          Projects I Built
        </h2>
        <p className="text-sm text-[#D6BE96]/80 mb-7 max-w-xl">
          Selected web applications built with Next.js, React, Vite, TypeScript, and Tailwind CSS — synced live from Vercel by {PROFILE.name}.
        </p>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className={`border border-[#D6BE96]/25 bg-[#15100C] p-5 flex flex-col justify-between transition-colors hover:border-[#F59E0B]/70 ${
                idx === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="font-mono text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 text-white"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.framework}
                  </span>
                  <span className="font-mono text-[10px] text-[#3BFF88] flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3BFF88]" />
                    LIVE · {project.year}
                  </span>
                </div>

                <h3 className="font-serif italic font-bold text-2xl text-[#FAF3E3] mb-2">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D6BE96]/80 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-0.5 border border-[#D6BE96]/25 text-[#D6BE96]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-[#D6BE96]/15">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#FAF3E3] text-[#1E1813] font-mono text-xs font-bold px-3.5 py-2 hover:bg-[#F59E0B] hover:text-[#1E1813] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  LIVE SITE
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D6BE96]/35 text-[#D6BE96] font-mono text-xs px-3.5 py-2 hover:border-[#FAF3E3] hover:text-[#FAF3E3] transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  SOURCE
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
