"use client";

import React, { useEffect, useRef, useState } from "react";

type GameMode = "menu" | "snake" | "pong" | "doodle";

export function ArcadeModal({ onClose }: { onClose: () => void }) {
  const [game, setGame] = useState<GameMode>("menu");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-[#070B08] text-[#3BFF88] border-2 border-[#3F3F46] shadow-[0_0_40px_rgba(59,255,136,0.18)] p-5 sm:p-7 font-mono"
      >
        {/* Top bar — clean separation so CLOSE never overlaps MAIN MENU */}
        <div className="flex items-center justify-between border-b border-[#3BFF88]/25 pb-3 mb-5">
          <div className="text-xs tracking-[0.22em] text-[#3BFF88]/80">
            ARCADE.SYS {game !== "menu" ? `// ${game.toUpperCase()}` : ""}
          </div>
          <div className="flex items-center gap-3">
            {game !== "menu" && (
              <button
                type="button"
                onClick={() => setGame("menu")}
                className="text-[11px] border border-[#3BFF88]/40 px-2.5 py-1 hover:bg-[#3BFF88] hover:text-[#070B08] cursor-pointer"
              >
                MAIN MENU
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="text-xs border border-[#FBBF24]/50 text-[#FBBF24] px-2.5 py-1 hover:bg-[#FBBF24] hover:text-[#070B08] cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {game === "menu" && (
          <div className="text-center py-4">
            <h2 className="text-4xl font-bold tracking-[0.25em] text-[#3BFF88] drop-shadow-[0_0_12px_rgba(59,255,136,0.55)] mb-2">
              ARCADE
            </h2>
            <p className="text-xs tracking-[0.22em] text-[#FBBF24] mb-7">
              ▸ INSERT COIN ◂
            </p>

            <div className="space-y-3 text-left max-w-sm mx-auto">
              {[
                {
                  id: "snake" as const,
                  icon: "🐍",
                  title: "SNAKE",
                  desc: "Arrow keys or WASD to eat & grow",
                },
                {
                  id: "pong" as const,
                  icon: "🏓",
                  title: "PONG",
                  desc: "Move mouse / W-S to beat the CPU",
                },
                {
                  id: "doodle" as const,
                  icon: "🎨",
                  title: "DOODLE PAD",
                  desc: "Freehand neon CRT sketch canvas",
                },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGame(item.id)}
                  className="w-full flex items-center gap-4 border border-[#3BFF88]/30 bg-[#0D1610] px-4 py-3.5 hover:border-[#3BFF88] hover:bg-[#132218] transition-colors cursor-pointer"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1">
                    <div className="text-sm font-bold tracking-widest text-[#3BFF88]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#3BFF88]/65">
                      {item.desc}
                    </div>
                  </div>
                  <span className="text-xs text-[#FBBF24]">PLAY ▸</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {game === "snake" && <SnakeGame />}
        {game === "pong" && <PongGame />}
        {game === "doodle" && <DoodlePad />}
      </div>
    </div>
  );
}

function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grid = 16;
    const cells = 20;
    let snake = [{ x: 10, y: 10 }];
    let dir = { x: 1, y: 0 };
    let food = { x: 15, y: 10 };
    let localScore = 0;
    let alive = true;

    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "ArrowUp" || e.key === "w") && dir.y === 0) dir = { x: 0, y: -1 };
      if ((e.key === "ArrowDown" || e.key === "s") && dir.y === 0) dir = { x: 0, y: 1 };
      if ((e.key === "ArrowLeft" || e.key === "a") && dir.x === 0) dir = { x: -1, y: 0 };
      if ((e.key === "ArrowRight" || e.key === "d") && dir.x === 0) dir = { x: 1, y: 0 };
    };
    window.addEventListener("keydown", onKey);

    const timer = setInterval(() => {
      if (!alive) return;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      if (
        head.x < 0 ||
        head.x >= cells ||
        head.y < 0 ||
        head.y >= cells ||
        snake.some((s) => s.x === head.x && s.y === head.y)
      ) {
        alive = false;
        setGameOver(true);
        return;
      }

      snake = [head, ...snake];
      if (head.x === food.x && head.y === food.y) {
        localScore += 10;
        setScore(localScore);
        food = {
          x: Math.floor(Math.random() * cells),
          y: Math.floor(Math.random() * cells),
        };
      } else {
        snake.pop();
      }

      ctx.fillStyle = "#040805";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#FBBF24";
      ctx.fillRect(food.x * grid + 2, food.y * grid + 2, grid - 4, grid - 4);

      ctx.fillStyle = "#3BFF88";
      snake.forEach((seg, idx) => {
        ctx.globalAlpha = idx === 0 ? 1 : 0.78;
        ctx.fillRect(seg.x * grid + 1, seg.y * grid + 1, grid - 2, grid - 2);
      });
      ctx.globalAlpha = 1;
    }, 115);

    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [runId]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex w-[320px] justify-between text-xs">
        <span>SCORE: {score}</span>
        {gameOver && <span className="text-[#EF4444]">GAME OVER</span>}
      </div>
      <canvas
        ref={canvasRef}
        width={320}
        height={320}
        className="border border-[#3BFF88]/40 bg-[#040805]"
      />
      {gameOver && (
        <button
          type="button"
          onClick={() => {
            setScore(0);
            setGameOver(false);
            setRunId((r) => r + 1);
          }}
          className="border border-[#3BFF88] px-4 py-1.5 text-xs hover:bg-[#3BFF88] hover:text-[#040805] cursor-pointer"
        >
          PLAY AGAIN ▸
        </button>
      )}
    </div>
  );
}

function PongGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scores, setScores] = useState({ player: 0, cpu: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let playerY = 110;
    let cpuY = 110;
    let bx = 180;
    let by = 130;
    let vx = 3.2;
    let vy = 2.4;
    let pScore = 0;
    let cScore = 0;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      playerY = Math.max(0, Math.min(200, e.clientY - rect.top - 30));
    };
    canvas.addEventListener("mousemove", onMove);

    let raf = 0;
    const tick = () => {
      bx += vx;
      by += vy;

      if (by <= 6 || by >= 254) vy *= -1;

      // CPU tracks ball
      cpuY += (by - (cpuY + 30)) * 0.08;
      cpuY = Math.max(0, Math.min(200, cpuY));

      // Paddle collisions
      if (bx <= 18 && by >= playerY && by <= playerY + 60) {
        vx = Math.abs(vx) * 1.03;
      }
      if (bx >= 342 && by >= cpuY && by <= cpuY + 60) {
        vx = -Math.abs(vx) * 1.03;
      }

      if (bx < 0) {
        cScore += 1;
        setScores({ player: pScore, cpu: cScore });
        bx = 180;
        by = 130;
        vx = 3.2;
      }
      if (bx > 360) {
        pScore += 1;
        setScores({ player: pScore, cpu: cScore });
        bx = 180;
        by = 130;
        vx = -3.2;
      }

      ctx.fillStyle = "#040805";
      ctx.fillRect(0, 0, 360, 260);
      ctx.fillStyle = "#3BFF88";
      ctx.fillRect(8, playerY, 8, 60);
      ctx.fillStyle = "#FBBF24";
      ctx.fillRect(344, cpuY, 8, 60);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(bx - 4, by - 4, 8, 8);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex w-[360px] justify-between text-xs">
        <span>YOU: {scores.player}</span>
        <span className="text-[#FBBF24]">CPU: {scores.cpu}</span>
      </div>
      <canvas
        ref={canvasRef}
        width={360}
        height={260}
        className="border border-[#3BFF88]/40 bg-[#040805] cursor-none"
      />
      <p className="text-[10px] text-[#3BFF88]/65">
        Move cursor over screen to control left paddle
      </p>
    </div>
  );
}

function DoodlePad() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [color, setColor] = useState("#3BFF88");
  const drawing = useRef(false);

  const getPos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e: React.MouseEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const move = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        {["#3BFF88", "#FBBF24", "#E61E8C", "#60A5FA", "#FFFFFF"].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setColor(c)}
            className={`h-5 w-5 rounded-full border-2 cursor-pointer ${
              color === c ? "border-white scale-110" : "border-transparent"
            }`}
            style={{ backgroundColor: c }}
          />
        ))}
        <button
          type="button"
          onClick={clear}
          className="ml-3 border border-[#3BFF88]/40 px-2.5 py-0.5 text-[11px] hover:bg-[#3BFF88] hover:text-[#040805] cursor-pointer"
        >
          CLEAR
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={380}
        height={250}
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={() => {
          drawing.current = false;
        }}
        onMouseLeave={() => {
          drawing.current = false;
        }}
        className="border border-[#3BFF88]/40 bg-[#040805] cursor-crosshair"
      />
    </div>
  );
}
