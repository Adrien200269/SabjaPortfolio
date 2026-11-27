"use client";

import React, { useEffect, useState } from "react";
import {
  TvId,
  TvRemote,
  VintageTv,
  WallPhone,
} from "@/components/hardware/VintageHardware";
import { OnboardingModal } from "@/components/modals/OnboardingModal";
import { NowModal } from "@/components/channels/NowModal";
import { ProjectsModal } from "@/components/channels/ProjectsModal";
import { ResumeFaxModal } from "@/components/channels/ResumeFaxModal";
import { ArcadeModal } from "@/components/channels/ArcadeModal";
import { StudioStackModal } from "@/components/channels/StudioStackModal";
import { AnsweringMachineModal } from "@/components/channels/AnsweringMachineModal";
import { CorkboardModal } from "@/components/channels/CorkboardModal";
import { SabjaOS } from "@/components/channels/SabjaOS";

type ActiveRoom = TvId | "phone" | null;

const TV_CYCLE: TvId[] = [
  "gold",
  "silver",
  "orange",
  "red",
  "gray",
  "brown",
  "beige",
];

export default function HomePage() {
  const [poweredOn, setPoweredOn] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [activeRoom, setActiveRoom] = useState<ActiveRoom>(null);
  const [scale, setScale] = useState(1);

  // Responsive scale so the 1060x700 TV wall fits cleanly without colliding with the right ribbon
  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const sx = (vw - 96) / 1060;
      const sy = (vh - 48) / 700;
      setScale(Math.min(1, Math.max(0.32, Math.min(sx, sy))));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const handleCycleChannel = () => {
    if (!poweredOn) {
      setPoweredOn(true);
      return;
    }
    const next = TV_CYCLE[Math.floor(Math.random() * TV_CYCLE.length)];
    setActiveRoom(next);
  };

  return (
    <main className="relative h-screen w-full overflow-hidden bg-[#C6C7C9] flex items-center justify-center">
      {/* Subtle studio vignette */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.14)_100%)]" />

      {/* Responsive scaled TV-wall collage */}
      <div
        className="relative origin-center transition-transform duration-200"
        style={{
          width: 1060,
          height: 700,
          transform: `scale(${scale})`,
        }}
      >
        {/* Top-left: Silver Portable TV perched on Gold TV */}
        <div className="absolute left-[96px] top-[14px] z-20">
          <VintageTv
            id="silver"
            poweredOn={poweredOn}
            onSelect={(id) => setActiveRoom(id)}
          />
        </div>

        {/* Middle-left: Gold Console TV (SabjaOS) */}
        <div className="absolute left-[18px] top-[152px] z-10">
          <VintageTv
            id="gold"
            poweredOn={poweredOn}
            onSelect={(id) => setActiveRoom(id)}
          />
        </div>

        {/* Top-middle: Orange Woodgrain TV (Projects) */}
        <div className="absolute left-[402px] top-[72px] z-10">
          <VintageTv
            id="orange"
            poweredOn={poweredOn}
            onSelect={(id) => setActiveRoom(id)}
          />
        </div>

        {/* Middle-right: Red Woodgrain Telefunken TV (Resume Fax) */}
        <div className="absolute left-[402px] top-[236px] z-10">
          <VintageTv
            id="red"
            poweredOn={poweredOn}
            onSelect={(id) => setActiveRoom(id)}
          />
        </div>

        {/* Bottom row: 3 wide TVs edge-to-edge */}
        <div className="absolute left-[12px] top-[418px] z-10">
          <VintageTv
            id="gray"
            poweredOn={poweredOn}
            onSelect={(id) => setActiveRoom(id)}
          />
        </div>
        <div className="absolute left-[298px] top-[418px] z-10">
          <VintageTv
            id="brown"
            poweredOn={poweredOn}
            onSelect={(id) => setActiveRoom(id)}
          />
        </div>
        <div className="absolute left-[592px] top-[418px] z-10">
          <VintageTv
            id="beige"
            poweredOn={poweredOn}
            onSelect={(id) => setActiveRoom(id)}
          />
        </div>

        {/* Right of TVs: Black Wall-Mounted Phone */}
        <div className="absolute left-[694px] top-[122px] z-20">
          <WallPhone onClick={() => setActiveRoom("phone")} />
        </div>

        {/* Far right: TV Remote */}
        <div className="absolute left-[918px] top-[200px] z-20">
          <TvRemote
            poweredOn={poweredOn}
            onTogglePower={() => setPoweredOn((p) => !p)}
            onCycleChannel={handleCycleChannel}
          />
        </div>
      </div>

      {/* Right-edge vertical teal studio ribbon */}
      <button
        type="button"
        onClick={() => {
          setPoweredOn(true);
          setActiveRoom("gold");
        }}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 bg-[#5ABDB2] text-white px-2.5 py-4 shadow-md hover:bg-[#49A89D] transition-colors cursor-pointer flex flex-col items-center gap-2"
      >
        <span className="font-serif font-bold text-sm">S.</span>
        <span className="font-mono text-[10px] tracking-widest [writing-mode:vertical-rl] rotate-180">
          Sabja · KTM
        </span>
      </button>

      {/* Bottom-right persistent Help (?) button */}
      <button
        type="button"
        onClick={() => setShowOnboarding(true)}
        aria-label="How to use this site"
        title="How to use this site"
        className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[#1A1410] text-[#FAF3E3] border-2 border-[#D4AF5A] font-serif font-bold text-lg shadow-lg hover:scale-105 transition-transform cursor-pointer flex items-center justify-center"
      >
        ?
      </button>

      {/* Onboarding Modal */}
      <OnboardingModal
        open={showOnboarding}
        onClose={() => setShowOnboarding(false)}
      />

      {/* Interactive Rooms */}
      {activeRoom === "silver" && (
        <NowModal onClose={() => setActiveRoom(null)} />
      )}
      {activeRoom === "orange" && (
        <ProjectsModal onClose={() => setActiveRoom(null)} />
      )}
      {activeRoom === "red" && (
        <ResumeFaxModal onClose={() => setActiveRoom(null)} />
      )}
      {activeRoom === "gray" && (
        <ArcadeModal onClose={() => setActiveRoom(null)} />
      )}
      {activeRoom === "brown" && (
        <StudioStackModal onClose={() => setActiveRoom(null)} />
      )}
      {activeRoom === "beige" && (
        <AnsweringMachineModal onClose={() => setActiveRoom(null)} />
      )}
      {activeRoom === "phone" && (
        <CorkboardModal onClose={() => setActiveRoom(null)} />
      )}
      {activeRoom === "gold" && (
        <SabjaOS
          onExit={() => setActiveRoom(null)}
          onOpenArcade={() => setActiveRoom("gray")}
          onOpenHelp={() => setShowOnboarding(true)}
        />
      )}
    </main>
  );
}
