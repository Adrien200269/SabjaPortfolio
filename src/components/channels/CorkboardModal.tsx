"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { PROFILE } from "@/data/portfolio";

const PLAYLIST = [
  {
    title: "Who Knows",
    artist: "Daniel Caesar",
    src: "/audio/daniel-caesar-who-knows.m4a",
  },
  {
    title: "Kathmandu Late Night",
    artist: "Sabja Acoustic",
    src: "/audio/daniel-caesar-who-knows.m4a",
  },
];

export function CorkboardModal({ onClose }: { onClose: () => void }) {
  const [chiyaCount, setChiyaCount] = useState(() => {
    if (typeof window === "undefined") return 48;
    const saved = localStorage.getItem("sabja_chiya_count");
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!Number.isNaN(parsed)) return parsed;
    }
    return 48;
  });
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  const buyChiya = () => {
    const next = chiyaCount + 1;
    setChiyaCount(next);
    localStorage.setItem("sabja_chiya_count", String(next));
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#C84B31", "#E61E8C", "#F59E0B"],
    });
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => {});
      setPlaying(true);
    }
  };

  const switchTrack = (dir: 1 | -1) => {
    const next = (trackIdx + dir + PLAYLIST.length) % PLAYLIST.length;
    setTrackIdx(next);
    setPlaying(true);
    setTimeout(() => {
      audioRef.current?.play().catch(() => {});
    }, 50);
  };

  const track = PLAYLIST[trackIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg border-[10px] border-[#6E4927] corkboard-bg p-6 sm:p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 bg-[#1A1410] text-[#FAF3E3] font-mono text-xs px-3 py-1.5 hover:bg-[#C84B31] transition-colors cursor-pointer z-10"
        >
          HANG UP ✕
        </button>

        <audio
          ref={audioRef}
          src={track.src}
          onEnded={() => switchTrack(1)}
          preload="metadata"
        />

        <div className="grid md:grid-cols-12 gap-6 items-start pt-10">
          {/* Pinned Receipt Card */}
          <div className="md:col-span-5 bg-[#FAF7F0] text-[#1A1410] p-5 shadow-[4px_6px_14px_rgba(0,0,0,0.3)] -rotate-1 relative font-mono text-xs">
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#C84B31] border-2 border-[#7F1D1D] shadow" />
            <div className="text-center border-b border-dashed border-[#1A1410]/40 pb-3 mb-3">
              <div className="text-[10px] tracking-[0.22em] text-zinc-500">
                EST 2026 · KATHMANDU
              </div>
              <div className="font-serif font-bold text-xl mt-1">
                {PROFILE.name}
              </div>
              <div className="text-[11px] text-[#C84B31]">{PROFILE.role}</div>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between">
                <span>INTERNSHIP</span>
                <span className="font-bold">{PROFILE.internshipCompany}</span>
              </div>
              <div className="flex justify-between">
                <span>COLLEGE</span>
                <span className="font-bold">Softwarica (BCsIT)</span>
              </div>
              <div className="flex justify-between">
                <span>EMAIL</span>
                <span className="truncate ml-2">{PROFILE.email}</span>
              </div>
              <div className="flex justify-between">
                <span>PHONE</span>
                <span>{PROFILE.phone}</span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-dashed border-[#1A1410]/40 flex justify-between items-center">
              <span className="text-[10px] text-zinc-500">THANKS FOR VISITING</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="bg-[#1A1410] text-white px-2.5 py-1 text-[10px] hover:bg-[#C84B31]"
              >
                EMAIL ↗
              </a>
            </div>
          </div>

          {/* Middle Notes + Chiya Kudos */}
          <div className="md:col-span-4 space-y-5">
            {/* Pushpin Note */}
            <div className="bg-[#FEF08A] text-[#1A1410] p-4 shadow-[4px_6px_12px_rgba(0,0,0,0.28)] rotate-2 relative">
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#EF4444] border-2 border-[#991B1B] shadow" />
              <div className="font-serif italic font-bold text-lg mb-1">
                TEXT ME!
              </div>
              <p className="font-mono text-xs">{PROFILE.phone}</p>
              <a
                href={`tel:${PROFILE.phoneRaw}`}
                className="inline-block mt-2 font-mono text-[10px] underline text-[#C84B31]"
              >
                Call / WhatsApp ↗
              </a>
            </div>

            {/* Cutout Motto */}
            <div className="bg-[#1A1410] text-[#FAF3E3] p-4 -rotate-1 shadow-lg">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#F59E0B] mb-1">
                STUDIO MANIFESTO
              </div>
              <div className="font-serif italic font-bold text-xl leading-snug">
                CODE · SKETCH · GUITAR
              </div>
            </div>

            {/* Fuel with Chiya */}
            <div className="bg-[#FAF3E3] text-[#1A1410] p-4 border-2 border-[#1A1410] shadow-[4px_4px_0_#1A1410]">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#C84B31] mb-1">
                ☕ FUEL WITH CHIYA
              </div>
              <p className="text-xs text-[#3E2E1E] mb-3">
                Nepali milk tea keeps the late-night coding &amp; sketching alive.
              </p>
              <button
                type="button"
                onClick={buyChiya}
                className="w-full bg-[#C84B31] text-white font-mono text-xs font-bold py-2 hover:bg-[#1A1410] transition-colors cursor-pointer"
              >
                ♥ BUY CHIYA · {chiyaCount}
              </button>
            </div>
          </div>

          {/* Hot-Pink Playable iPod Nano */}
          <div className="md:col-span-3 flex justify-center">
            <div className="w-[186px] rounded-[24px] bg-gradient-to-b from-[#EC4899] via-[#DB2777] to-[#BE185D] p-3.5 shadow-[0_18px_32px_rgba(0,0,0,0.4)] border-2 border-[#9D174D] flex flex-col items-center gap-4">
              {/* iPod Screen */}
              <div className="w-full h-28 rounded-lg bg-[#E4F0E2] border-2 border-[#1F2937] p-2.5 flex flex-col justify-between text-[#1A1410] font-mono">
                <div className="flex items-center justify-between text-[9px] border-b border-black/15 pb-1">
                  <span>my music</span>
                  <span>{playing ? "▶" : "⏸"}</span>
                </div>
                <div className="text-center my-auto">
                  <div className="text-[11px] font-bold truncate">
                    {track.title}
                  </div>
                  <div className="text-[9px] text-zinc-600 truncate">
                    {track.artist}
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-black/15 overflow-hidden">
                  <div
                    className={`h-full bg-[#DB2777] transition-all ${
                      playing ? "w-2/3 animate-pulse" : "w-1/4"
                    }`}
                  />
                </div>
              </div>

              {/* Click Wheel */}
              <div className="relative w-32 h-32 rounded-full bg-[#FAF3E3] border border-[#9D174D]/40 shadow-inner flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => switchTrack(1)}
                  className="absolute top-2.5 font-mono text-[9px] font-bold text-[#52525B] hover:text-[#1A1410] cursor-pointer"
                >
                  MENU
                </button>
                <button
                  type="button"
                  onClick={() => switchTrack(-1)}
                  className="absolute left-3 font-mono text-[10px] font-bold text-[#52525B] hover:text-[#1A1410] cursor-pointer"
                >
                  ◀◀
                </button>
                <button
                  type="button"
                  onClick={() => switchTrack(1)}
                  className="absolute right-3 font-mono text-[10px] font-bold text-[#52525B] hover:text-[#1A1410] cursor-pointer"
                >
                  ▶▶
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="absolute bottom-2.5 font-mono text-[10px] font-bold text-[#52525B] hover:text-[#1A1410] cursor-pointer"
                >
                  ▶⏸
                </button>
                {/* Center select */}
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play or Pause"
                  className="w-11 h-11 rounded-full bg-gradient-to-b from-[#F472B6] to-[#DB2777] border border-[#9D174D]/40 shadow cursor-pointer hover:brightness-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
