"use client";

import React, { useState } from "react";

const SLIDES = [
  {
    icon: "📺",
    title: "Welcome to the Collective",
    body: "Step into Sabja Shrestha's interactive broadcast studio — a retro living-room portfolio built from Kathmandu, Nepal.",
  },
  {
    icon: "🔌",
    title: "Power On the Wall",
    body: "Start by pressing the orange TURN ON button on the TV Remote to light up all seven vintage television sets.",
  },
  {
    icon: "🖱️",
    title: "Tune Into Any Channel",
    body: "Click any TV to explore a different room: SabjaOS desktop, live Vercel projects, faxed resume, retro arcade, and more.",
  },
  {
    icon: "☎️",
    title: "Pick Up the Phone",
    body: "Click the wall telephone for Sabja's corkboard, Chiya kudos counter, and a playable iPod Nano playing Daniel Caesar.",
  },
];

export function OnboardingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);

  if (!open) return null;

  const slide = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md bg-[#FAF3E3] border-2 border-[#1A1410] shadow-[8px_8px_0_#1A1410] p-7 text-center">
        {/* Top Skip */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-4 font-mono text-[11px] tracking-wider text-[#5C4528] hover:text-[#C84B31] cursor-pointer"
        >
          SKIP ✕
        </button>

        {/* Emoji */}
        <div className="text-4xl mb-3 mt-1">{slide.icon}</div>

        {/* Heading */}
        <h2 className="font-serif italic font-bold text-2xl text-[#1A1410] mb-3">
          {slide.title}
        </h2>

        {/* Body */}
        <p className="text-sm text-[#3E2E1E] leading-relaxed mb-6">
          {slide.body}
        </p>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === step
                  ? "w-6 bg-[#C84B31]"
                  : "w-2 bg-[#D6BE96] hover:bg-[#B89B6A]"
              }`}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="font-mono text-xs tracking-wider text-[#5C4528] hover:text-[#1A1410] disabled:opacity-30 cursor-pointer disabled:cursor-default px-2 py-2"
          >
            ← BACK
          </button>

          <button
            type="button"
            onClick={() => {
              if (isLast) {
                setStep(0);
                onClose();
              } else {
                setStep((s) => s + 1);
              }
            }}
            className="bg-[#1A1410] text-[#FAF3E3] font-mono text-xs font-semibold tracking-wider px-5 py-2.5 hover:bg-[#C84B31] transition-colors cursor-pointer"
          >
            {isLast ? "▸ START EXPLORING" : "NEXT →"}
          </button>
        </div>
      </div>
    </div>
  );
}
