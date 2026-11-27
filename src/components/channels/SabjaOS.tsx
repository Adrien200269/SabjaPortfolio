"use client";

import React, { useEffect, useState } from "react";
import {
  OS_THEMES,
  OsThemeId,
  PROFILE,
  SKETCHES,
  SKILLS,
} from "@/data/portfolio";
import { useLiveProjects } from "@/hooks/use-live-projects";
import { ExternalLink, Code2 } from "lucide-react";

type OsWindowId =
  | "about"
  | "resume"
  | "projects"
  | "sketches"
  | "contact"
  | "settings";

export function SabjaOS({
  onExit,
  onOpenArcade,
  onOpenHelp,
}: {
  onExit: () => void;
  onOpenArcade: () => void;
  onOpenHelp: () => void;
}) {
  const [themeId, setThemeId] = useState<OsThemeId>("cream");
  const [openWindows, setOpenWindows] = useState<OsWindowId[]>(["about"]);
  const [activeWin, setActiveWin] = useState<OsWindowId>("about");
  const [clock, setClock] = useState("");
  const [selectedSketchIdx, setSelectedSketchIdx] = useState(0);
  const { projects, loading: projectsLoading, refresh: refreshProjects } = useLiveProjects();

  const theme = OS_THEMES.find((t) => t.id === themeId) || OS_THEMES[0];

  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString("en-US", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const openWindow = (id: OsWindowId) => {
    setOpenWindows((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveWin(id);
  };

  const closeWindow = (id: OsWindowId) => {
    setOpenWindows((prev) => {
      const next = prev.filter((w) => w !== id);
      if (activeWin === id && next.length > 0) {
        setActiveWin(next[next.length - 1]);
      }
      return next;
    });
  };

  const desktopIcons: { id: OsWindowId; label: string; icon: string }[] = [
    { id: "about", label: "About.txt", icon: "👤" },
    { id: "resume", label: "Resume.exe", icon: "📄" },
    { id: "projects", label: "Projects.dir", icon: "💻" },
    { id: "sketches", label: "Sketches.dir", icon: "✏️" },
    { id: "contact", label: "Contact.eml", icon: "✉️" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: theme.desktopBg, color: theme.text }}
    >
      {/* Subtle CRT scanlines */}
      <div className="crt-scanlines pointer-events-none fixed inset-0 opacity-35 z-40" />

      {/* Top Menu Bar */}
      <header
        className="relative z-30 flex items-center justify-between px-4 py-1.5 font-mono text-xs text-[#FAF3E3] border-b border-black/30"
        style={{ backgroundColor: theme.barBg }}
      >
        <div className="flex items-center gap-5">
          <span className="font-bold tracking-wider">◉ SabjaOS</span>
          <button
            type="button"
            onClick={() => openWindow("about")}
            className="hidden sm:inline hover:underline cursor-pointer opacity-85 hover:opacity-100"
          >
            File
          </button>
          <button
            type="button"
            onClick={() => openWindow("projects")}
            className="hidden sm:inline hover:underline cursor-pointer opacity-85 hover:opacity-100"
          >
            View
          </button>
          <button
            type="button"
            onClick={onOpenHelp}
            className="hidden sm:inline hover:underline cursor-pointer opacity-85 hover:opacity-100"
          >
            Help
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[11px] opacity-90">
            NPT {clock || "12:00:00 PM"}
          </span>
          <button
            type="button"
            onClick={onExit}
            className="border border-[#FAF3E3]/60 px-2.5 py-0.5 text-[11px] hover:bg-[#C84B31] hover:border-[#C84B31] transition-colors cursor-pointer"
          >
            POWER OFF
          </button>
        </div>
      </header>

      {/* Desktop Workspace */}
      <div className="relative flex-1 p-5 overflow-hidden">
        {/* Left Column Desktop Icons */}
        <div className="relative z-10 flex flex-col gap-4 w-20">
          {desktopIcons.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openWindow(item.id)}
              className="group flex flex-col items-center gap-1.5 text-center cursor-pointer"
            >
              <div
                className="w-12 h-12 flex items-center justify-center text-xl border border-[#1A1410] shadow-[3px_3px_0_#1A1410] group-hover:-translate-y-0.5 transition-transform"
                style={{ backgroundColor: theme.windowBg }}
              >
                {item.icon}
              </div>
              <span
                className="font-mono text-[10px] px-1.5 py-0.5 leading-tight"
                style={{
                  backgroundColor:
                    activeWin === item.id ? theme.barBg : "transparent",
                  color: activeWin === item.id ? "#FAF3E3" : theme.text,
                }}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Top-Right Camera Roll / Sketchbook Widget */}
        <button
          type="button"
          onClick={() => openWindow("sketches")}
          className="hidden sm:flex flex-col items-center gap-1.5 absolute top-5 right-5 z-10 cursor-pointer group"
        >
          <div
            className="w-20 h-20 border border-[#1A1410] shadow-[4px_4px_0_#1A1410] p-1.5 flex flex-col items-center justify-center group-hover:-translate-y-0.5 transition-transform"
            style={{ backgroundColor: theme.windowBg }}
          >
            <span className="text-2xl">📷</span>
            <span className="font-mono text-[9px] font-bold tracking-wider mt-1">
              CAMERA
            </span>
            <span className="font-mono text-[9px] tracking-wider">ROLL</span>
          </div>
        </button>

        {/* Active Window Area */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-4 sm:pl-28 sm:pr-28 pb-20">
          {openWindows.includes(activeWin) && (
            <div
              className="pointer-events-auto w-full max-w-2xl max-h-[74vh] flex flex-col border border-[#1A1410] shadow-[6px_6px_0_#1A1410]"
              style={{ backgroundColor: theme.windowBg, color: theme.text }}
            >
              {/* Title Bar */}
              <div
                className="flex items-center justify-between px-3 py-1.5 border-b border-[#1A1410] font-mono text-xs font-bold"
                style={{ backgroundColor: theme.titleBarBg, color: "#1A1410" }}
              >
                <div className="flex items-center gap-2">
                  <span>◉</span>
                  <span>
                    {desktopIcons.find((d) => d.id === activeWin)?.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => closeWindow(activeWin)}
                  className="w-6 h-5 flex items-center justify-center border border-[#1A1410] bg-[#FAF3E3] text-[#1A1410] hover:bg-[#C84B31] hover:text-white cursor-pointer"
                >
                  ×
                </button>
              </div>

              {/* Window Tabs if multiple open */}
              {openWindows.length > 1 && (
                <div className="flex flex-wrap gap-1 px-3 py-1.5 border-b border-[#1A1410]/20 font-mono text-[10px]">
                  {openWindows.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setActiveWin(w)}
                      className="px-2 py-0.5 border border-[#1A1410]/30 cursor-pointer"
                      style={{
                        backgroundColor:
                          w === activeWin ? theme.accent : "transparent",
                        color: w === activeWin ? "#FFFFFF" : theme.text,
                      }}
                    >
                      {w}.os
                    </button>
                  ))}
                </div>
              )}

              {/* Window Content */}
              <div className="flex-1 overflow-y-auto p-6 lined-paper">
                {activeWin === "about" && (
                  <div className="space-y-4">
                    <div
                      className="font-mono text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: theme.accent }}
                    >
                      PERSONAL DOSSIER · {PROFILE.location}
                    </div>
                    <h2 className="font-serif italic font-bold text-3xl">
                      {PROFILE.name}
                    </h2>
                    <p className="text-sm leading-relaxed">{PROFILE.bio}</p>
                    <div className="border-l-2 pl-4 italic text-sm opacity-85" style={{ borderColor: theme.accent }}>
                      &ldquo;{PROFILE.quote}&rdquo;
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 pt-2 font-mono text-xs">
                      <div className="border border-current/20 p-3">
                        <div className="opacity-60 text-[10px]">EXPERIENCE</div>
                        <div className="font-bold mt-0.5">
                          {PROFILE.internshipRole} @ {PROFILE.internshipCompany}
                        </div>
                      </div>
                      <div className="border border-current/20 p-3">
                        <div className="opacity-60 text-[10px]">EDUCATION</div>
                        <div className="font-bold mt-0.5">
                          BCsIT · Softwarica College
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeWin === "resume" && (
                  <div className="space-y-4 text-sm">
                    <div
                      className="font-mono text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: theme.accent }}
                    >
                      CURRICULUM VITAE · 2026
                    </div>
                    <h2 className="font-serif font-bold text-2xl">
                      {PROFILE.name} — {PROFILE.role}
                    </h2>
                    <div>
                      <h3 className="font-mono text-xs font-bold uppercase mb-1">
                        Role
                      </h3>
                      <p className="text-xs opacity-85">
                        {PROFILE.internshipRole} at {PROFILE.internshipCompany}. Building modern web apps with Next.js, React, TypeScript &amp; Three.js.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-mono text-xs font-bold uppercase mb-2">
                        Core Stack
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {SKILLS.map((s) => (
                          <span
                            key={s.name}
                            className="font-mono text-[11px] px-2 py-0.5 border border-current/30"
                          >
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeWin === "projects" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="font-mono text-[10px] tracking-[0.2em] uppercase"
                        style={{ color: theme.accent }}
                      >
                        AUTO-SYNCED FROM VERCEL ({projects.length})
                      </div>
                      <button
                        type="button"
                        onClick={refreshProjects}
                        disabled={projectsLoading}
                        className="font-mono text-[10px] border border-current/35 px-2 py-0.5 hover:bg-black/10 cursor-pointer disabled:opacity-50"
                      >
                        {projectsLoading ? "SYNCING..." : "↻ SYNC"}
                      </button>
                    </div>
                    <div className="space-y-3">
                      {projects.map((p) => (
                        <div
                          key={p.id}
                          className="border border-current/25 p-4 bg-black/[0.03]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-serif italic font-bold text-xl">
                              {p.title}
                            </h3>
                            <span className="font-mono text-[10px] opacity-70">
                              {p.framework}
                            </span>
                          </div>
                          <p className="text-xs opacity-85 mt-1 mb-3">
                            {p.description}
                          </p>
                          <div className="flex gap-3 font-mono text-[11px]">
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline"
                            >
                              <ExternalLink className="w-3 h-3" /> Live Demo
                            </a>
                            <a
                              href={p.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline"
                            >
                              <Code2 className="w-3 h-3" /> GitHub
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeWin === "sketches" && (
                  <div className="space-y-4">
                    <div
                      className="font-mono text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: theme.accent }}
                    >
                      CAMERA ROLL · DOT-GRID SKETCHBOOK
                    </div>
                    <div className="grid sm:grid-cols-12 gap-4 items-start">
                      <div className="sm:col-span-6 border border-[#1A1410] bg-black/5 p-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={SKETCHES[selectedSketchIdx].imageUrl}
                          alt={SKETCHES[selectedSketchIdx].title}
                          className="w-full h-56 object-cover"
                        />
                      </div>
                      <div className="sm:col-span-6 space-y-2">
                        <div className="font-mono text-[10px] opacity-65">
                          {SKETCHES[selectedSketchIdx].anime} ·{" "}
                          {SKETCHES[selectedSketchIdx].date}
                        </div>
                        <h3 className="font-serif italic font-bold text-2xl">
                          {SKETCHES[selectedSketchIdx].title}
                        </h3>
                        <p className="text-xs leading-relaxed opacity-85">
                          {SKETCHES[selectedSketchIdx].notes}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {SKETCHES.map((sk, idx) => (
                            <button
                              key={sk.id}
                              type="button"
                              onClick={() => setSelectedSketchIdx(idx)}
                              className="font-mono text-[10px] px-2 py-1 border border-current/30 cursor-pointer"
                              style={{
                                backgroundColor:
                                  idx === selectedSketchIdx
                                    ? theme.accent
                                    : "transparent",
                                color:
                                  idx === selectedSketchIdx
                                    ? "#FFFFFF"
                                    : theme.text,
                              }}
                            >
                              0{idx + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeWin === "contact" && (
                  <div className="space-y-4 font-mono text-xs">
                    <div
                      className="text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: theme.accent }}
                    >
                      DIRECT CHANNELS
                    </div>
                    <h2 className="font-serif italic font-bold text-2xl font-sans">
                      Let&apos;s Connect
                    </h2>
                    <div className="space-y-2">
                      <div>
                        EMAIL:{" "}
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="underline"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                      <div>PHONE: {PROFILE.phone}</div>
                      <div>
                        GITHUB:{" "}
                        <a
                          href={PROFILE.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          @Adrien200269
                        </a>
                      </div>
                      <div>
                        LINKEDIN:{" "}
                        <a
                          href={PROFILE.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          Sabja Shrestha
                        </a>
                      </div>
                      <div>
                        INSTAGRAM:{" "}
                        <a
                          href={PROFILE.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          @adrien.stha
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {activeWin === "settings" && (
                  <div className="space-y-4">
                    <div
                      className="font-mono text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: theme.accent }}
                    >
                      CONTROL PANEL · WALLPAPER &amp; THEME
                    </div>
                    <h2 className="font-serif italic font-bold text-2xl">
                      Desktop Appearance
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {OS_THEMES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setThemeId(t.id)}
                          className={`p-3 border text-left font-mono text-xs cursor-pointer transition-transform ${
                            themeId === t.id
                              ? "border-[#1A1410] -translate-y-0.5 shadow-[3px_3px_0_#1A1410]"
                              : "border-current/25 opacity-80 hover:opacity-100"
                          }`}
                          style={{
                            backgroundColor: t.desktopBg,
                            color: t.text,
                          }}
                        >
                          <div
                            className="h-3 w-full mb-2 border border-black/20"
                            style={{ backgroundColor: t.accent }}
                          />
                          {t.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom-Center 3-Icon Dock */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 border border-[#1A1410] p-1 shadow-[4px_4px_0_#1A1410]"
          style={{ backgroundColor: theme.windowBg }}
        >
          <button
            type="button"
            onClick={onOpenHelp}
            title="Guide"
            className="w-9 h-9 flex items-center justify-center font-mono text-sm font-bold border border-[#1A1410]/20 hover:bg-[#1A1410] hover:text-white cursor-pointer"
          >
            ?
          </button>
          <button
            type="button"
            onClick={onOpenArcade}
            title="Arcade"
            className="w-9 h-9 flex items-center justify-center text-base border border-[#1A1410]/20 hover:bg-[#1A1410] hover:text-white cursor-pointer"
          >
            🎮
          </button>
          <button
            type="button"
            onClick={() => openWindow("settings")}
            title="Settings"
            className="w-9 h-9 flex items-center justify-center text-base border border-[#1A1410]/20 hover:bg-[#1A1410] hover:text-white cursor-pointer"
          >
            ⚙️
          </button>
        </div>
      </div>
    </div>
  );
}
