"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

type MachineMode = 1 | 2 | 3 | 4;

export function AnsweringMachineModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<MachineMode>(1);
  const [copied, setCopied] = useState(false);
  const [msgText, setMsgText] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "1") setMode(1);
      if (e.key === "2") setMode(2);
      if (e.key === "3") setMode(3);
      if (e.key === "4") setMode(4);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyText = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-xl bg-gradient-to-b from-[#3A3028] to-[#221B16] text-[#FAF3E3] border-2 border-[#120E0B] shadow-[0_24px_50px_rgba(0,0,0,0.6)] p-6"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 font-mono text-[11px] text-[#D6BE96] hover:text-white cursor-pointer"
        >
          CLOSE ✕
        </button>

        {/* Top Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#EF4444]">
            <span className="h-2 w-2 rounded-full bg-[#EF4444] animate-pulse" />
            REC
          </span>
          <h2 className="font-mono text-xs tracking-[0.22em] text-[#D6BE96] uppercase">
            SHRESTHA-MATIC 3000
          </h2>
        </div>

        {/* Cassette Tape Window */}
        <div className="bg-[#15110E] border border-white/10 rounded-lg p-3 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full border-2 border-[#D6BE96]/50 flex items-center justify-center animate-spin-slow">
              <div className="w-3 h-3 rounded-full border border-dashed border-[#D6BE96]" />
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-[#D6BE96]/50 flex items-center justify-center animate-spin-slow">
              <div className="w-3 h-3 rounded-full border border-dashed border-[#D6BE96]" />
            </div>
          </div>
          <span className="font-mono text-[10px] tracking-widest text-[#D6BE96]">
            ▸ TAPE A · SIDE 1
          </span>
        </div>

        {/* Green Phosphor LCD */}
        <div className="bg-[#07160C] border-2 border-[#1B3A24] rounded p-4 mb-5 min-h-[126px] font-mono text-xs text-[#3BFF88] shadow-inner">
          <div className="text-[10px] text-[#3BFF88]/65 mb-2">
            ▸ SABJA&apos;S MACHINE · PRESS 1-4 OR CLICK
          </div>

          {mode === 1 && (
            <div className="space-y-2">
              <div>DIRECT EMAIL: {PROFILE.email}</div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email)}
                  className="border border-[#3BFF88]/50 px-2.5 py-1 text-[11px] hover:bg-[#3BFF88] hover:text-[#07160C] cursor-pointer"
                >
                  {copied ? "COPIED ✓" : "COPY EMAIL"}
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="border border-[#3BFF88]/50 px-2.5 py-1 text-[11px] hover:bg-[#3BFF88] hover:text-[#07160C]"
                >
                  MAILTO ↗
                </a>
              </div>
            </div>
          )}

          {mode === 2 && (
            <div className="space-y-2">
              <div>LINKEDIN: /in/sabja-shrestha-a8104b340</div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-[#3BFF88]/50 px-2.5 py-1 text-[11px] hover:bg-[#3BFF88] hover:text-[#07160C]"
              >
                OPEN LINKEDIN ↗
              </a>
            </div>
          )}

          {mode === 3 && (
            <div className="space-y-2">
              <div>PHONE / WHATSAPP: {PROFILE.phone}</div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.phoneRaw)}
                  className="border border-[#3BFF88]/50 px-2.5 py-1 text-[11px] hover:bg-[#3BFF88] hover:text-[#07160C] cursor-pointer"
                >
                  {copied ? "COPIED ✓" : "COPY NUMBER"}
                </button>
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="border border-[#3BFF88]/50 px-2.5 py-1 text-[11px] hover:bg-[#3BFF88] hover:text-[#07160C]"
                >
                  CALL ↗
                </a>
              </div>
            </div>
          )}

          {mode === 4 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!msgText.trim()) return;
                setSent(true);
                setMsgText("");
                setTimeout(() => setSent(false), 3000);
              }}
              className="space-y-2"
            >
              <input
                type="text"
                value={msgText}
                onChange={(e) => setMsgText(e.target.value)}
                placeholder="LEAVE A VOICE NOTE / MESSAGE..."
                className="w-full bg-[#040D07] border border-[#3BFF88]/40 px-2.5 py-1.5 text-xs text-[#3BFF88] placeholder:text-[#3BFF88]/40 focus:outline-none"
              />
              <button
                type="submit"
                className="border border-[#3BFF88]/60 px-3 py-1 text-[11px] hover:bg-[#3BFF88] hover:text-[#07160C] cursor-pointer"
              >
                {sent ? "RECORDED ON TAPE ✓" : "RECORD MESSAGE ▸"}
              </button>
            </form>
          )}
        </div>

        {/* Tactile 1-4 Keypad */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(
            [
              { id: 1, label: "1 EMAIL" },
              { id: 2, label: "2 LINKEDIN" },
              { id: 3, label: "3 PHONE" },
              { id: 4, label: "4 MESSAGE" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id)}
              className={`py-2.5 px-2 rounded font-mono text-[11px] font-bold tracking-wider transition-all cursor-pointer border ${
                mode === btn.id
                  ? "bg-[#C84B31] text-white border-[#FDBA74]/50 shadow-inner"
                  : "bg-[#EFE7DA] text-[#1A1410] border-[#120E0B] hover:bg-[#D6BE96]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
