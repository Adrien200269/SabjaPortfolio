"use client";

import React from "react";
import { NOW_ITEMS, PROFILE } from "@/data/portfolio";

export function NowModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#F5ECD9] text-[#1A1410] border-2 border-[#1A1410] shadow-[10px_10px_0_#1A1410] p-6 sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 font-mono text-xs border border-[#1A1410] px-2.5 py-1 hover:bg-[#1A1410] hover:text-[#F5ECD9] transition-colors cursor-pointer"
        >
          CLOSE ✕
        </button>

        {/* Double hairline masthead */}
        <div className="border-t-2 border-b border-[#1A1410] py-2 mb-5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#5C4528]">
            <span>VOL. 01 · ISSUE 03</span>
            <span>{PROFILE.name.toUpperCase()} · KATHMANDU · 2026</span>
          </div>
        </div>

        <h2 className="font-serif italic font-bold text-5xl sm:text-6xl text-[#1A1410] mb-4">
          Now
        </h2>

        {/* Dark espresso status banner */}
        <div className="bg-[#1A1410] text-[#FAF3E3] font-mono text-[11px] tracking-[0.16em] px-4 py-2.5 mb-7">
          ● {NOW_ITEMS.status}
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#C84B31] border-b border-[#1A1410]/20 pb-1.5 mb-3">
              Working on
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[#2C2016]">
              {NOW_ITEMS.workingOn.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="font-mono text-[#C84B31]">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#C84B31] border-b border-[#1A1410]/20 pb-1.5 mb-3">
              Studying &amp; Building
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[#2C2016]">
              {NOW_ITEMS.studying.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="font-mono text-[#C84B31]">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#C84B31] border-b border-[#1A1410]/20 pb-1.5 mb-3">
              Listening &amp; Sketching
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[#2C2016]">
              {NOW_ITEMS.listeningAndSketching.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="font-mono text-[#C84B31]">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-8 pt-4 border-t border-b-2 border-[#1A1410] flex items-center justify-between font-mono text-[10px] tracking-widest text-[#5C4528] uppercase">
          <span>{PROFILE.college}</span>
          <span>{PROFILE.email}</span>
        </div>
      </div>
    </div>
  );
}
