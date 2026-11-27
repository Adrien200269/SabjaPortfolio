"use client";

import React from "react";

export type TvId =
  | "silver"
  | "gold"
  | "orange"
  | "red"
  | "gray"
  | "brown"
  | "beige";

interface TvProps {
  id: TvId;
  poweredOn: boolean;
  onSelect: (id: TvId) => void;
  channelBoost?: number;
}

function StaticOrActive({
  poweredOn,
  label,
  children,
}: {
  poweredOn: boolean;
  label: string;
  children: React.ReactNode;
}) {
  if (!poweredOn) {
    return (
      <div className="relative h-full w-full overflow-hidden tv-static-noise flex items-center justify-center">
        <div className="crt-scanlines pointer-events-none absolute inset-0" />
        <span className="font-mono text-[9px] tracking-widest text-white/35 uppercase">
          NO SIGNAL
        </span>
      </div>
    );
  }
  return (
    <div
      className="relative h-full w-full overflow-hidden animate-crt-on"
      aria-label={label}
    >
      {children}
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/25" />
    </div>
  );
}

export function VintageTv({ id, poweredOn, onSelect }: TvProps) {
  const interactiveCls = poweredOn
    ? "cursor-pointer hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0"
    : "cursor-not-allowed opacity-95";

  const handleClick = () => {
    if (poweredOn) onSelect(id);
  };

  if (id === "silver") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={poweredOn ? "Open Now (Editorial)" : "Power on TV Remote first"}
        className={`group relative select-none text-left transition-all duration-200 ${interactiveCls}`}
        style={{ width: 150, height: 146 }}
      >
        {/* Rabbit-ear antennas */}
        <svg
          viewBox="0 0 150 32"
          className="w-full h-8 block -mb-1 pointer-events-none"
        >
          <line
            x1="62"
            y1="30"
            x2="34"
            y2="4"
            stroke="#52525B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="88"
            y1="30"
            x2="116"
            y2="4"
            stroke="#52525B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="34" cy="4" r="2.5" fill="#71717A" />
          <circle cx="116" cy="4" r="2.5" fill="#71717A" />
          <rect x="56" y="25" width="38" height="6" rx="2" fill="#3F3F46" />
        </svg>

        {/* Silver portable chassis */}
        <div className="relative h-[116px] w-full rounded-xl bg-gradient-to-b from-[#E4E4E7] via-[#B4B4BC] to-[#71717A] p-2 shadow-[0_10px_24px_rgba(0,0,0,0.35)] border border-[#52525B]">
          <div className="flex h-full gap-1.5 rounded-lg bg-[#27272A] p-1.5">
            {/* Screen */}
            <div className="flex-1 rounded-md overflow-hidden border-2 border-[#3F3F46] bg-[#141416]">
              <StaticOrActive poweredOn={poweredOn} label="Now Channel">
                <div className="h-full w-full bg-[radial-gradient(circle,#FB923C_0%,#EA580C_38%,#C2410C_68%,#7C2D12_100%)] flex flex-col items-center justify-center p-1 text-center">
                  <div className="rounded-full border-2 border-[#FEF3C7]/80 px-2 py-1 bg-[#1A1410]/75">
                    <div className="font-mono text-[8px] font-bold tracking-wider text-[#FAF3E3] leading-tight">
                      NOW
                    </div>
                    <div className="font-mono text-[6.5px] text-[#FDBA74] tracking-wider">
                      ISSUE 03
                    </div>
                  </div>
                </div>
              </StaticOrActive>
            </div>
            {/* Mini Dials */}
            <div className="w-5 flex flex-col items-center justify-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F4F4F5] to-[#71717A] border border-black/50 shadow-inner" />
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F4F4F5] to-[#71717A] border border-black/50 shadow-inner" />
              <div className="w-3 h-4 bg-[#18181B] rounded-sm border border-white/10" />
            </div>
          </div>
          {poweredOn && (
            <span className="pointer-events-none absolute -top-2 right-2 rounded bg-[#C84B31] px-1.5 py-0.5 font-mono text-[8px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity shadow">
              NOW
            </span>
          )}
        </div>
      </button>
    );
  }

  if (id === "gold") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={poweredOn ? "Enter SabjaOS" : "Power on TV Remote first"}
        className={`group relative select-none text-left transition-all duration-200 ${interactiveCls}`}
        style={{ width: 372, height: 252 }}
      >
        <div className="h-full w-full rounded-lg bg-gradient-to-br from-[#D4AF5A] via-[#A98234] to-[#6E5118] p-2.5 shadow-[0_16px_36px_rgba(0,0,0,0.42)] border-2 border-[#4B3610] flex gap-2">
          {/* CRT Screen Frame */}
          <div className="flex-1 rounded-md bg-gradient-to-b from-[#2A2013] to-[#1A1410] p-2.5 border border-[#EAB308]/40 shadow-inner">
            <div className="h-full w-full rounded-xl overflow-hidden border-2 border-[#4B3610] bg-[#14110E]">
              <StaticOrActive poweredOn={poweredOn} label="SabjaOS Desktop">
                <div className="h-full w-full bg-[#E8D8B9] flex flex-col items-center justify-center px-4 text-center">
                  <div className="font-mono text-[9px] tracking-[0.22em] text-[#5C4528] mb-1">
                    ◉ SABJAOS v2.6
                  </div>
                  <div className="font-mono text-xl font-bold tracking-[0.18em] text-[#1A1410] leading-none">
                    WELCOME
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.26em] text-[#5C4528] mt-1.5 mb-3">
                    TO SABJAOS
                  </div>
                  <div className="bg-[#1A1410] text-[#FAF3E3] px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] border border-[#1A1410] group-hover:bg-[#C84B31] group-hover:border-[#C84B31] transition-colors">
                    ▸ CLICK TO ENTER
                  </div>
                </div>
              </StaticOrActive>
            </div>
          </div>

          {/* Right Speaker Grille + Dials */}
          <div className="w-[74px] rounded bg-gradient-to-b from-[#C7A14A] to-[#876522] border border-[#4B3610] p-1.5 flex flex-col items-center justify-between">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FDE68A] via-[#A16207] to-[#451A03] border-2 border-[#271C09] shadow-md flex items-center justify-center">
              <div className="w-4 h-1 bg-[#1A1410] rotate-45 rounded-full" />
            </div>
            <div className="grid grid-cols-3 gap-1 w-full px-1">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-[#2A1E0B]/70 mx-auto"
                />
              ))}
            </div>
            <div className="flex flex-col gap-1.5 items-center">
              {[0, 1, 2, 3].map((k) => (
                <div
                  key={k}
                  className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FDE68A] to-[#78350F] border border-[#271C09] shadow"
                />
              ))}
            </div>
          </div>
        </div>
      </button>
    );
  }

  if (id === "orange") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={poweredOn ? "Open The Orange Channel (Projects)" : "Power on TV Remote first"}
        className={`group relative select-none text-left transition-all duration-200 ${interactiveCls}`}
        style={{ width: 244, height: 158 }}
      >
        <div className="h-full w-full rounded-md bg-gradient-to-br from-[#C85A24] via-[#9E3D12] to-[#6B2408] p-2 shadow-[0_12px_28px_rgba(0,0,0,0.38)] border border-[#4A1804] flex gap-1.5">
          <div className="flex-1 rounded bg-[#1A120E] p-1.5 border border-[#E07A48]/30">
            <div className="h-full w-full rounded overflow-hidden bg-[#120D0A]">
              <StaticOrActive poweredOn={poweredOn} label="Orange Channel Projects">
                <div className="h-full w-full bg-gradient-to-br from-[#2B1D14] via-[#1E1813] to-[#432312] flex flex-col items-center justify-center p-2 text-center">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-[#F59E0B] uppercase mb-1">
                    ORANGE CHANNEL
                  </span>
                  <span className="font-serif italic text-base font-bold text-[#FAF3E3] leading-tight">
                    Projects I Built
                  </span>
                  <span className="mt-1.5 font-mono text-[8px] text-[#D6BE96] border border-[#D6BE96]/30 px-2 py-0.5 rounded-sm">
                    LIVE ON VERCEL
                  </span>
                </div>
              </StaticOrActive>
            </div>
          </div>
          {/* Woodgrain side panel */}
          <div className="w-10 rounded-sm bg-[#7C2D12] border border-[#451A03] p-1 flex flex-col justify-between">
            <div className="space-y-1">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-0.5 w-full bg-[#2A0E05]/70" />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1">
              {[0, 1, 2, 3].map((b) => (
                <div key={b} className="h-2 rounded-xs bg-[#E5E7EB] border border-black/40" />
              ))}
            </div>
          </div>
        </div>
      </button>
    );
  }

  if (id === "red") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={poweredOn ? "Open Resume Fax Machine" : "Power on TV Remote first"}
        className={`group relative select-none text-left transition-all duration-200 ${interactiveCls}`}
        style={{ width: 256, height: 170 }}
      >
        <div className="h-full w-full rounded-md bg-gradient-to-br from-[#A62424] via-[#7F1D1D] to-[#450A0A] p-2 shadow-[0_12px_28px_rgba(0,0,0,0.4)] border border-[#3B0808] flex gap-1.5">
          <div className="flex-1 rounded bg-[#181010] p-1.5 border border-[#FCA5A5]/20">
            <div className="h-full w-full rounded overflow-hidden">
              <StaticOrActive poweredOn={poweredOn} label="Resume Fax Channel">
                <div className="relative h-full w-full flex flex-col">
                  {/* SMPTE Color Bars */}
                  <div className="flex-1 grid grid-cols-7">
                    <div className="bg-[#D4D4D8]" />
                    <div className="bg-[#EAB308]" />
                    <div className="bg-[#06B6D4]" />
                    <div className="bg-[#22C55E]" />
                    <div className="bg-[#D946EF]" />
                    <div className="bg-[#EF4444]" />
                    <div className="bg-[#2563EB]" />
                  </div>
                  <div className="h-5 grid grid-cols-4">
                    <div className="bg-[#1E3A8A]" />
                    <div className="bg-[#FFFFFF]" />
                    <div className="bg-[#4C1D95]" />
                    <div className="bg-[#18181B]" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-[#1A1410]/85 text-[#3BFF88] font-mono text-[10px] font-bold tracking-[0.2em] px-2.5 py-1 border border-[#3BFF88]/40">
                      RESUME.FAX
                    </span>
                  </div>
                </div>
              </StaticOrActive>
            </div>
          </div>
          <div className="w-9 rounded-sm bg-[#631515] border border-[#3B0808] p-1 flex flex-col justify-between items-center">
            <div className="font-mono text-[5.5px] text-white/70 tracking-wider">
              TELEFUNKEN
            </div>
            <div className="space-y-1 w-full">
              {[0, 1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className="h-2 w-full bg-[#D4D4D8] rounded-xs border border-black/50"
                />
              ))}
            </div>
            <div className="w-3 h-3 rounded-full bg-[#EF4444] border border-black/40" />
          </div>
        </div>
      </button>
    );
  }

  if (id === "gray") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={poweredOn ? "Open ARCADE.SYS" : "Power on TV Remote first"}
        className={`group relative select-none text-left transition-all duration-200 ${interactiveCls}`}
        style={{ width: 280, height: 188 }}
      >
        <div className="h-full w-full rounded-lg bg-gradient-to-b from-[#9CA3AF] via-[#6B7280] to-[#374151] p-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.4)] border border-[#1F2937] flex gap-2">
          <div className="flex-1 rounded-md bg-[#111827] p-1.5 border border-white/15">
            <div className="h-full w-full rounded overflow-hidden bg-[#060807]">
              <StaticOrActive poweredOn={poweredOn} label="Arcade System">
                <div className="h-full w-full bg-[#070B08] flex flex-col items-center justify-center p-2 text-center">
                  <div className="font-mono text-sm font-bold tracking-[0.25em] text-[#3BFF88] drop-shadow-[0_0_8px_rgba(59,255,136,0.6)]">
                    ARCADE
                  </div>
                  <div className="font-mono text-[9px] text-[#FBBF24] tracking-widest mt-1">
                    ▸ INSERT COIN ◂
                  </div>
                  <div className="mt-2 flex gap-1.5 font-mono text-[7.5px] text-[#3BFF88]/80">
                    <span className="border border-[#3BFF88]/30 px-1.5 py-0.5">
                      SNAKE
                    </span>
                    <span className="border border-[#3BFF88]/30 px-1.5 py-0.5">
                      PONG
                    </span>
                    <span className="border border-[#3BFF88]/30 px-1.5 py-0.5">
                      DOODLE
                    </span>
                  </div>
                </div>
              </StaticOrActive>
            </div>
          </div>
          <div className="w-11 rounded bg-[#27272A] border border-black/50 p-1.5 flex flex-col items-center justify-between">
            <div className="space-y-1 w-full">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-0.5 w-full bg-[#52525B]" />
              ))}
            </div>
            <div className="w-6 h-6 rounded-full bg-[#18181B] border-2 border-[#9CA3AF]" />
            <div className="w-6 h-6 rounded-full bg-[#18181B] border-2 border-[#9CA3AF]" />
          </div>
        </div>
      </button>
    );
  }

  if (id === "brown") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={poweredOn ? "Open Sabja.dev Studio & Stack" : "Power on TV Remote first"}
        className={`group relative select-none text-left transition-all duration-200 ${interactiveCls}`}
        style={{ width: 288, height: 188 }}
      >
        <div className="h-full w-full rounded-lg bg-gradient-to-b from-[#6B4F3A] via-[#4A3525] to-[#2C1E14] p-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.42)] border border-[#1E130B] flex gap-2">
          <div className="flex-1 rounded-md bg-gradient-to-b from-[#D4D4D8] to-[#9CA3AF] p-1.5 border border-[#27272A]">
            <div className="h-full w-full rounded overflow-hidden bg-[#1D283A]">
              <StaticOrActive poweredOn={poweredOn} label="Sabja Studio Stack">
                <div className="h-full w-full bg-[radial-gradient(circle_at_center,#4C6B94_0%,#25364E_65%,#141E2C_100%)] flex flex-col items-center justify-center p-2 text-center">
                  <span className="font-mono text-[9px] tracking-[0.22em] text-[#93C5FD]">
                    CH 02 · STUDIO
                  </span>
                  <span className="font-serif text-lg font-bold text-[#FAF3E3] mt-0.5">
                    sabja.dev
                  </span>
                  <span className="font-mono text-[8px] text-[#E2E8F0]/80 mt-1">
                    GOING GENIUS · TECH STACK
                  </span>
                </div>
              </StaticOrActive>
            </div>
          </div>
          <div className="w-12 rounded bg-[#3A281C] border border-[#1E130B] p-1.5 flex flex-col items-center justify-between">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E5E7EB] to-[#71717A] border-2 border-[#1C1917]" />
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E5E7EB] to-[#71717A] border-2 border-[#1C1917]" />
            <div className="w-full space-y-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-0.5 bg-[#1C1917]" />
              ))}
            </div>
          </div>
        </div>
      </button>
    );
  }

  // beige
  return (
    <button
      type="button"
      onClick={handleClick}
      title={poweredOn ? "Open Shrestha-Matic 3000 (Answering Machine)" : "Power on TV Remote first"}
      className={`group relative select-none text-left transition-all duration-200 ${interactiveCls}`}
      style={{ width: 292, height: 188 }}
    >
      <div className="h-full w-full rounded-lg bg-gradient-to-b from-[#EFE7DA] via-[#D6CBB8] to-[#A89B86] p-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.38)] border border-[#786D5C] flex gap-2">
        <div className="flex-1 rounded-md bg-[#262320] p-1.5 border border-[#786D5C]">
          <div className="h-full w-full rounded overflow-hidden bg-[#16202A]">
            <StaticOrActive poweredOn={poweredOn} label="Shrestha-Matic 3000">
              <div className="h-full w-full bg-gradient-to-br from-[#1C324A] via-[#264663] to-[#111C28] flex flex-col items-center justify-center p-2 text-center">
                <div className="font-mono text-[8px] tracking-[0.2em] text-[#5ABDB2]">
                  4N · KATHMANDU
                </div>
                <div className="font-serif italic text-base font-bold text-[#FAF3E3] mt-0.5">
                  Shrestha-Matic
                </div>
                <div className="font-mono text-[8px] text-[#FDE68A] mt-1">
                  TAPE A · SIDE 1 ▸
                </div>
              </div>
            </StaticOrActive>
          </div>
        </div>
        <div className="w-12 rounded bg-[#C7BBA7] border border-[#786D5C] p-1.5 flex flex-col items-center justify-between">
          <div className="w-6 h-6 rounded-full bg-[#27272A] border-2 border-[#F5F5F4]" />
          <div className="w-6 h-6 rounded-full bg-[#27272A] border-2 border-[#F5F5F4]" />
          <div className="w-full space-y-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-0.5 bg-[#57534E]" />
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}

export function WallPhone({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Pick up the phone — Corkboard & iPod"
      className="group relative select-none cursor-pointer transition-transform duration-200 hover:-translate-y-1 active:translate-y-0"
      style={{ width: 175, height: 265 }}
    >
      {/* Hot-pink sticker tag */}
      <div className="absolute -right-2 top-3 z-20 rotate-[7deg] bg-[#E61E8C] px-2.5 py-1 font-mono text-[10px] font-bold text-white shadow-md group-hover:scale-105 transition-transform">
        ▶ pick up!
      </div>

      {/* Glossy black wall telephone */}
      <svg viewBox="0 0 175 265" className="w-full h-full drop-shadow-[0_14px_22px_rgba(0,0,0,0.35)]">
        {/* Coiled cord */}
        <path
          d="M 42 125 C 24 140, 52 152, 34 166 C 18 178, 52 190, 34 204 C 20 216, 48 228, 36 240 C 26 250, 74 258, 92 230"
          fill="none"
          stroke="#111113"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Main phone body */}
        <rect x="64" y="34" width="84" height="148" rx="10" fill="#18181B" stroke="#09090B" strokeWidth="2" />
        <rect x="72" y="42" width="68" height="26" rx="4" fill="#27272A" />
        <rect x="78" y="48" width="56" height="14" rx="2" fill="#E4E4E7" />
        {/* Keypad */}
        <rect x="74" y="76" width="64" height="86" rx="4" fill="#09090B" />
        {[
          ["1", "2", "3"],
          ["4", "5", "6"],
          ["7", "8", "9"],
          ["*", "0", "#"],
        ].map((row, rIdx) =>
          row.map((key, cIdx) => (
            <g key={key}>
              <rect
                x={80 + cIdx * 19}
                y={82 + rIdx * 19}
                width="14"
                height="14"
                rx="2"
                fill="#E4E4E7"
              />
              <text
                x={87 + cIdx * 19}
                y={92 + rIdx * 19}
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="bold"
                fill="#18181B"
              >
                {key}
              </text>
            </g>
          ))
        )}
        {/* Handset on left cradle */}
        <path
          d="M 38 18 C 52 12, 64 20, 62 34 L 54 48 C 46 62, 46 116, 54 128 L 62 142 C 64 156, 50 164, 36 158 C 22 152, 18 136, 26 122 L 32 112 C 36 96, 36 80, 32 64 L 26 54 C 18 40, 24 24, 38 18 Z"
          fill="#09090B"
          stroke="#27272A"
          strokeWidth="1.5"
        />
      </svg>
    </button>
  );
}

export function TvRemote({
  poweredOn,
  onTogglePower,
  onCycleChannel,
}: {
  poweredOn: boolean;
  onTogglePower: () => void;
  onCycleChannel: () => void;
}) {
  return (
    <div className="w-[106px] rounded-2xl bg-gradient-to-b from-[#232327] to-[#111113] p-3.5 shadow-[0_18px_36px_rgba(0,0,0,0.45)] border border-white/10 select-none flex flex-col items-center gap-3">
      {/* Power LED */}
      <div className="w-full flex items-center justify-between px-1">
        <span className="font-mono text-[8px] tracking-widest text-zinc-400">
          OFF/ON
        </span>
        <span
          className={`h-2 w-2 rounded-full transition-all ${
            poweredOn
              ? "bg-[#3BFF88] shadow-[0_0_8px_#3BFF88]"
              : "bg-[#EF4444]/60"
          }`}
        />
      </div>

      {/* Orange Power Button */}
      <button
        type="button"
        onClick={onTogglePower}
        className={`w-full h-14 rounded-xl font-mono text-[10px] font-bold tracking-wider text-white transition-all cursor-pointer border ${
          poweredOn
            ? "bg-gradient-to-b from-[#EA580C] to-[#C2410C] border-[#FDBA74]/60 shadow-[0_0_20px_rgba(234,88,12,0.5)]"
            : "bg-gradient-to-b from-[#F97316] to-[#C2410C] border-[#FED7AA]/40 hover:brightness-110 animate-pulse"
        }`}
      >
        {poweredOn ? "TURN OFF" : "TURN ON"}
      </button>

      {/* CH & VOL rockers */}
      <div className="w-full grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={onCycleChannel}
          title="Tune random channel"
          className="h-14 rounded-lg bg-gradient-to-b from-[#3B82F6] to-[#1D4ED8] text-white font-mono text-[9px] font-bold tracking-wider shadow-inner hover:brightness-110 active:scale-95 transition-all cursor-pointer"
        >
          CH
        </button>
        <div className="h-14 rounded-lg bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white font-mono text-[9px] font-bold tracking-wider shadow-inner flex items-center justify-center opacity-90">
          VOL
        </div>
      </div>

      {/* Keypad dots */}
      <div className="grid grid-cols-3 gap-1.5 w-full pt-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-2.5 rounded-sm bg-[#27272A] border border-white/5" />
        ))}
      </div>

      <div className="font-mono text-[8.5px] tracking-[0.2em] text-zinc-400 pt-1 border-t border-white/10 w-full text-center">
        TV REMOTE
      </div>
    </div>
  );
}
