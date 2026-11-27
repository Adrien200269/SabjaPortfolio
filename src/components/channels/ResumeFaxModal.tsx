"use client";

import React from "react";
import { PROFILE, SKILLS } from "@/data/portfolio";
import { useLiveProjects } from "@/hooks/use-live-projects";

export function ResumeFaxModal({ onClose }: { onClose: () => void }) {
  const { projects } = useLiveProjects();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto flex flex-col items-center"
      >
        {/* Retro Fax Hardware Header */}
        <div className="w-full rounded-t-xl bg-gradient-to-b from-[#2E2E32] to-[#1A1A1D] border-2 border-[#09090B] p-4 shadow-xl">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400">
              TELEFUNKEN FAX-900 · KATHMANDU NODE
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#3BFF88] shadow-[0_0_8px_#3BFF88]" />
          </div>
          <div className="bg-[#09140E] border border-[#1E3A28] px-3 py-1.5 font-mono text-xs text-[#3BFF88] tracking-widest">
            ▸ TRANSMISSION COMPLETE — SABJA_SHRESTHA_RESUME.PDF
          </div>
          {/* Paper feed slot */}
          <div className="mt-3 h-2.5 w-full rounded-full bg-[#09090B] border-b border-white/15" />
        </div>

        {/* Crisp White Fax Paper */}
        <div className="w-[94%] bg-white text-[#1A1410] px-7 sm:px-10 pt-7 pb-9 shadow-2xl border-x border-zinc-300">
          <div className="border-b-2 border-[#1A1410] pb-4 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-serif font-bold text-3xl text-[#1A1410]">
                {PROFILE.name}
              </h2>
              <p className="font-mono text-xs text-[#C84B31] font-semibold mt-0.5">
                {PROFILE.role} · {PROFILE.internshipRole}
              </p>
            </div>
            <div className="font-mono text-[11px] text-zinc-600 sm:text-right space-y-0.5">
              <div>{PROFILE.location}</div>
              <div>{PROFILE.email}</div>
              <div>{PROFILE.phone}</div>
            </div>
          </div>

          <div className="space-y-5 text-sm">
            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#C84B31] mb-1.5">
                Experience
              </h3>
              <div className="flex flex-wrap justify-between font-semibold">
                <span>
                  {PROFILE.internshipRole} — {PROFILE.internshipCompany}
                </span>
                <span className="font-mono text-xs text-zinc-500">Current</span>
              </div>
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                Building engaging web experiences, translating Figma designs into responsive React &amp; Next.js applications, and collaborating with a production engineering team.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#C84B31] mb-1.5">
                Education
              </h3>
              <div className="flex flex-wrap justify-between font-semibold">
                <span>BSc (Hons) Computing &amp; IT (BCsIT)</span>
                <span className="font-mono text-xs text-zinc-500">Ongoing</span>
              </div>
              <p className="text-xs text-zinc-600 mt-0.5">
                {PROFILE.college} · Affiliated with {PROFILE.university}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#C84B31] mb-1.5">
                Technical Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {SKILLS.map((s) => (
                  <span
                    key={s.name}
                    className="font-mono text-[11px] px-2 py-0.5 bg-zinc-100 border border-zinc-300 text-[#1A1410]"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#C84B31] mb-1.5">
                Featured Projects
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-700">
                {projects.map((p) => (
                  <li key={p.id}>
                    <span className="font-semibold text-[#1A1410]">{p.title}</span>{" "}
                    <span className="font-mono text-[10px] text-zinc-500">({p.framework})</span> —{" "}
                    {p.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Perforated Tear Edge */}
        <div className="w-[94%] h-3 fax-tear-edge" />

        {/* Controls below fax sheet */}
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#1A1410] text-[#FAF3E3] font-mono text-xs tracking-widest px-5 py-2.5 border border-white/20 hover:bg-[#C84B31] transition-colors cursor-pointer"
          >
            CLOSE
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-[#FAF3E3] text-[#1A1410] font-mono text-xs font-bold tracking-widest px-5 py-2.5 border border-[#1A1410] hover:bg-[#D6BE96] transition-colors cursor-pointer"
          >
            PRINT ↗
          </button>
        </div>
      </div>
    </div>
  );
}
