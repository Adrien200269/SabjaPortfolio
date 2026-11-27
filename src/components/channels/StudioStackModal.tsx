"use client";

import React, { useState } from "react";
import { PROFILE, SKILLS } from "@/data/portfolio";

type FilterCat = "all" | "frontend" | "3d" | "mobile" | "design";

export function StudioStackModal({ onClose }: { onClose: () => void }) {
  const [filter, setFilter] = useState<FilterCat>("all");
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0].name);

  const visible =
    filter === "all" ? SKILLS : SKILLS.filter((s) => s.category === filter);

  const activeObj = SKILLS.find((s) => s.name === selectedSkill) || SKILLS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#F6F5F2] text-[#1A1410] border-2 border-[#1A1410] shadow-[10px_10px_0_#1A1410] p-6 sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 font-mono text-xs border border-[#1A1410] px-2.5 py-1 hover:bg-[#1A1410] hover:text-[#F6F5F2] transition-colors cursor-pointer"
        >
          CLOSE ✕
        </button>

        {/* Gallery header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1410]/15 pb-4 mb-6 pr-20">
          <div>
            <h2 className="font-serif font-bold text-3xl text-[#1A1410]">
              sabja.dev
            </h2>
            <p className="font-mono text-[11px] text-[#5C4528]">
              {PROFILE.internshipRole} @ {PROFILE.internshipCompany}
            </p>
          </div>

          {/* Color-coded pill nav */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", label: "all", bg: "#1A1410" },
                { id: "frontend", label: "frontend", bg: "#2563EB" },
                { id: "3d", label: "3d & motion", bg: "#7C3AED" },
                { id: "mobile", label: "mobile & api", bg: "#15803D" },
                { id: "design", label: "design", bg: "#C84B31" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className="font-mono text-[11px] px-3 py-1 rounded-full transition-all cursor-pointer border"
                style={{
                  backgroundColor: filter === tab.id ? tab.bg : "transparent",
                  color: filter === tab.id ? "#FFFFFF" : "#1A1410",
                  borderColor: filter === tab.id ? tab.bg : "#D6D3CD",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Perspective floor grid & interactive stack cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {visible.map((skill) => {
            const isSelected = skill.name === activeObj.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkill(skill.name)}
                className={`p-4 text-left border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#1A1410] text-[#FAF3E3] border-[#1A1410] -translate-y-0.5 shadow-[4px_4px_0_#C84B31]"
                    : "bg-white text-[#1A1410] border-[#1A1410]/20 hover:border-[#1A1410]"
                }`}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full mb-2"
                  style={{ backgroundColor: skill.pillColor }}
                />
                <div className="font-serif font-bold text-lg">{skill.name}</div>
                <div className="font-mono text-[10px] uppercase opacity-70 mt-0.5">
                  {skill.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active detail showcase */}
        <div className="bg-white border border-[#1A1410]/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#C84B31] mb-1">
              SELECTED TOOL · {activeObj.category}
            </div>
            <h3 className="font-serif italic font-bold text-2xl text-[#1A1410]">
              {activeObj.name}
            </h3>
            <p className="text-sm text-[#3E2E1E] mt-1">{activeObj.description}</p>
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#1A1410] text-[#FAF3E3] font-mono text-xs px-4 py-2.5 hover:bg-[#C84B31] transition-colors text-center"
          >
            GITHUB ↗
          </a>
        </div>
      </div>
    </div>
  );
}
