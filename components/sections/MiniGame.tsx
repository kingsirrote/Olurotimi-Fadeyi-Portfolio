"use client";
import { useState, useEffect, useRef, useCallback } from "react";

type Brief = {
  id: number; x: number; y: number;
  vx: number; vy: number;
  text: string; points: number;
  color: string; caught: boolean; missed: boolean;
  lifetime: number; age: number;
};

const BRIEFS = [
  { text: "Rebrand a fintech", points: 10 },
  { text: "Brand a restaurant", points: 8 },
  { text: "Design a logo", points: 6 },
  { text: "Launch campaign", points: 12 },
  { text: "Motion package", points: 14 },
  { text: "Design system", points: 16 },
  { text: "Pitch deck", points: 10 },
  { text: "Social campaign", points: 8 },
  { text: "Visual identity", points: 12 },
  { text: "Brand guidelines", points: 10 },
  { text: "Startup rebrand", points: 14 },
  { text: "App icon set", points: 8 },
];

const COLORS = [
  "rgba(196,154,60,0.15)", "rgba(196,154,60,0.2)",
  "rgba(245,240,232,0.06)", "rgba(180,120,30,0.18)",
];

const GAME_DURATION = 30;
const W = 700, H = 360;

const messages: Record<string, string> = {
  low: "Not bad — but a real CD catches more than that. Try again?",
  mid: "Solid. You've got the instincts. Ready for the real thing?",
  high: "That's the energy. Rotimi catches every brief. Legend.",
  perfect: "PERFECT RUN. You're basically a Creative Director now.",
};

export default function MiniGame() {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [score, setScore] = useState(0);
  const [caught, setCaught] = useState(0);
  const [missed, setMissed] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [briefs, setBriefs] = useState<Brief[]>([]);
  const [floaters, setFloaters] = useState<{ id: number; x: number; y: number; text: string; color: string }[]>([]);
  const [highScore, setHighScore] = useState(0);
  const briefIdRef = useRef(0);
  const floaterIdRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastSpawnRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load high score
  useEffect(() => {
    try { setHighScore(parseInt(localStorage.getItem("of_game_hs") || "0")); } catch {}
  }, []);

  const spawnBrief = useCallback(() => {
    const template = BRIEFS[Math.floor(Math.random() * BRIEFS.length)];
    const side = Math.floor(Math.random() * 4);
    let x = 0, y = 0, vx = 0, vy = 0;
    const speed = 0.8 + Math.random() * 1.2;
    if (side === 0) { x = Math.random() * W; y = -40; vx = (Math.random() - 0.5) * speed; vy = speed; }
    else if (side === 1) { x = W + 40; y = Math.random() * H; vx = -speed; vy = (Math.random() - 0.5) * speed; }
    else if (side === 2) { x = Math.random() * W; y = H + 40; vx = (Math.random() - 0.5) * speed; vy = -speed; }
    else { x = -40; y = Math.random() * H; vx = speed; vy = (Math.random() - 0.5) * speed; }
    const id = briefIdRef.current++;
    return { id, x, y, vx, vy, text: template.text, points: template.points, color: COLORS[Math.floor(Math.random() * COLORS.length)], caught: false, missed: false, lifetime: 220 + Math.random() * 80, age: 0 };
  }, []);

  const gameLoop = useCallback(() => {
    setBriefs(prev => {
      const now = Date.now();
      // Spawn every 900ms
      const shouldSpawn = now - lastSpawnRef.current > 900;
      if (shouldSpawn) { lastSpawnRef.current = now; }
      const updated = prev
        .filter(b => !b.caught && !b.missed)
        .map(b => ({ ...b, x: b.x + b.vx, y: b.y + b.vy, age: b.age + 1 }))
        .filter(b => {
          const out = b.x < -100 || b.x > W + 100 || b.y < -100 || b.y > H + 100;
          return !out && b.age < b.lifetime;
        });
      if (shouldSpawn) updated.push(spawnBrief());
      return updated;
    });
    rafRef.current = requestAnimationFrame(gameLoop);
  }, [spawnBrief]);

  const startGame = () => {
    setBriefs([]);
    setScore(0);
    setCaught(0);
    setMissed(0);
    setTimeLeft(GAME_DURATION);
    lastSpawnRef.current = Date.now();
    setPhase("playing");
    rafRef.current = requestAnimationFrame(gameLoop);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          cancelAnimationFrame(rafRef.current);
          setPhase("done");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const catchBrief = (b: Brief) => {
    if (b.caught) return;
    setBriefs(prev => prev.filter(p => p.id !== b.id));
    setScore(s => s + b.points);
    setCaught(c => c + 1);
    // Spawn floater
    const fid = floaterIdRef.current++;
    setFloaters(prev => [...prev, { id: fid, x: b.x, y: b.y, text: `+${b.points}`, color: "#c49a3c" }]);
    setTimeout(() => setFloaters(prev => prev.filter(f => f.id !== fid)), 900);
  };

  useEffect(() => {
    if (phase === "done") {
      try {
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem("of_game_hs", String(score));
        }
      } catch {}
    }
  }, [phase, score, highScore]);

  useEffect(() => () => {
    cancelAnimationFrame(rafRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const getMsg = () => {
    if (score === 0) return messages.low;
    if (score < 40) return messages.low;
    if (score < 90) return messages.mid;
    if (score < 160) return messages.high;
    return messages.perfect;
  };

  // Timer colour
  const timerColor = timeLeft > 15 ? "#c49a3c" : timeLeft > 7 ? "#ef9f27" : "#E24B4A";

  return (
    <section className="px-[5vw] py-20" style={{ background: "#111010" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
          <div>
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-3 flex items-center gap-3" style={{ color: "var(--gold)" }}>
              <span className="w-6 h-px" style={{ background: "var(--gold)" }}/>
              Take a Break
            </div>
            <h2 className="font-serif font-semibold leading-[1.1]" style={{ fontSize: "clamp(28px, 4vw, 52px)", color: "#f5f0e8" }}>
              Catch the <em className="italic" style={{ color: "var(--gold-light, #e8c46a)" }}>Brief</em>
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "#8a8278", maxWidth: 460 }}>
              Briefs fly across the screen. Click them before they escape. A CD&apos;s reflexes are everything.
            </p>
          </div>
          {highScore > 0 && (
            <div className="text-right border px-5 py-3 rounded-sm" style={{ borderColor: "rgba(196,154,60,0.2)" }}>
              <div className="text-[10px] font-bold tracking-[0.16em] uppercase mb-1" style={{ color: "#5c574f" }}>Best Score</div>
              <div className="font-serif text-[32px] font-semibold leading-none" style={{ color: "var(--gold)" }}>{highScore}</div>
            </div>
          )}
        </div>

        {/* Game canvas */}
        <div ref={containerRef}
          className="relative overflow-hidden rounded-sm border select-none"
          style={{
            width: "100%", aspectRatio: `${W}/${H}`,
            background: "#0a0908",
            borderColor: phase === "playing" ? "rgba(196,154,60,0.3)" : "rgba(245,240,232,0.07)",
            boxShadow: phase === "playing" ? "0 0 0 1px rgba(196,154,60,0.1) inset" : "none",
            transition: "border-color 0.3s",
          }}>

          {/* Subtle grid */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "linear-gradient(rgba(245,240,232,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(245,240,232,0.015) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}/>

          {/* IDLE STATE */}
          {phase === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-10">
              <div className="text-center">
                <div className="font-serif text-[20px] font-semibold mb-2" style={{ color: "#f5f0e8" }}>
                  How fast are your instincts?
                </div>
                <p className="text-[13px]" style={{ color: "#8a8278" }}>
                  {GAME_DURATION} seconds · Click briefs to catch them · Miss = lost client
                </p>
              </div>
              <button onClick={startGame}
                className="px-8 py-3.5 text-[12px] font-bold tracking-[0.16em] uppercase rounded-sm transition-all hover:-translate-y-1 hover:brightness-110"
                style={{ background: "var(--gold)", color: "#0a0908" }}>
                Start Catching →
              </button>
              <div className="flex items-center gap-6 text-[11px] tracking-wide" style={{ color: "#5c574f" }}>
                {BRIEFS.slice(0, 3).map(b => (
                  <span key={b.text} className="px-3 py-1 border rounded-sm" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
                    {b.text} <span style={{ color: "var(--gold)" }}>+{b.points}</span>
                  </span>
                ))}
                <span style={{ color: "#3a3530" }}>...</span>
              </div>
            </div>
          )}

          {/* PLAYING STATE */}
          {phase === "playing" && (
            <>
              {/* HUD */}
              <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-2.5 border-b"
                style={{ background: "rgba(10,9,8,0.85)", borderColor: "rgba(245,240,232,0.06)", backdropFilter: "blur(8px)" }}>
                <div className="flex items-center gap-5">
                  <div>
                    <div className="text-[9px] font-bold tracking-[0.16em] uppercase" style={{ color: "#5c574f" }}>Score</div>
                    <div className="font-serif text-[22px] font-semibold leading-none" style={{ color: "#f5f0e8" }}>{score}</div>
                  </div>
                  <div>
                    <div className="text-[9px] font-bold tracking-[0.16em] uppercase" style={{ color: "#5c574f" }}>Caught</div>
                    <div className="font-serif text-[22px] font-semibold leading-none" style={{ color: "#4ade80" }}>{caught}</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-[9px] font-bold tracking-[0.16em] uppercase mb-0.5" style={{ color: "#5c574f" }}>Time</div>
                  <div className="font-serif text-[28px] font-bold leading-none transition-colors" style={{ color: timerColor }}>
                    {timeLeft}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-bold tracking-[0.16em] uppercase" style={{ color: "#5c574f" }}>Best</div>
                  <div className="font-serif text-[22px] font-semibold leading-none" style={{ color: "#8a8278" }}>{highScore}</div>
                </div>
              </div>

              {/* Briefs */}
              <div className="absolute inset-0" style={{ top: 44 }}>
                {briefs.map(b => {
                  const pct = b.age / b.lifetime;
                  const opacity = pct < 0.15 ? pct / 0.15 : pct > 0.75 ? 1 - (pct - 0.75) / 0.25 : 1;
                  return (
                    <button key={b.id}
                      onClick={() => catchBrief(b)}
                      className="absolute transition-none hover:brightness-150 active:scale-90"
                      style={{
                        left: `${(b.x / W) * 100}%`,
                        top: `${((b.y - 44) / (H - 44)) * 100}%`,
                        transform: "translate(-50%,-50%)",
                        background: b.color,
                        border: "1px solid rgba(196,154,60,0.3)",
                        borderRadius: 2,
                        padding: "7px 14px",
                        backdropFilter: "blur(4px)",
                        opacity,
                        cursor: "none",
                        whiteSpace: "nowrap",
                        color: "#f5f0e8",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        zIndex: 10,
                      }}>
                      {b.text}
                      <span style={{ color: "var(--gold)", marginLeft: 6 }}>+{b.points}</span>
                    </button>
                  );
                })}
              </div>

              {/* Score floaters */}
              {floaters.map(f => (
                <div key={f.id} className="absolute pointer-events-none z-30 font-serif font-semibold text-[22px]"
                  style={{
                    left: `${(f.x / W) * 100}%`,
                    top: `${(f.y / H) * 100}%`,
                    transform: "translate(-50%,-50%)",
                    color: f.color,
                    animation: "floatUp 0.9s ease-out forwards",
                  }}>
                  {f.text}
                </div>
              ))}
              <style>{`@keyframes floatUp { from { opacity: 1; transform: translate(-50%,-50%) translateY(0); } to { opacity: 0; transform: translate(-50%,-50%) translateY(-40px); } }`}</style>
            </>
          )}

          {/* DONE STATE */}
          {phase === "done" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 z-10 text-center px-8"
              style={{ background: "rgba(10,9,8,0.92)" }}>
              <div>
                <div className="font-serif text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "#5c574f" }}>
                  Time&apos;s up
                </div>
                <div className="font-serif font-semibold leading-none mb-1" style={{ fontSize: "clamp(48px, 8vw, 96px)", color: "var(--gold)" }}>
                  {score}
                </div>
                <div className="text-[13px] mb-1" style={{ color: "#8a8278" }}>
                  {caught} briefs caught
                </div>
                {score >= highScore && score > 0 && (
                  <div className="text-[11px] font-bold tracking-[0.14em] uppercase mt-1" style={{ color: "#4ade80" }}>
                    ✦ New Personal Best
                  </div>
                )}
              </div>
              <p className="max-w-sm text-[14px] leading-relaxed" style={{ color: "#c0b9af" }}>
                {getMsg()}
              </p>
              <div className="flex gap-3 flex-wrap justify-center">
                <button onClick={startGame}
                  className="px-6 py-3 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm transition-all hover:-translate-y-0.5"
                  style={{ background: "var(--gold)", color: "#0a0908" }}>
                  Play Again
                </button>
                <a href="#contact"
                  className="px-6 py-3 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm border transition-all hover:-translate-y-0.5"
                  style={{ borderColor: "rgba(196,154,60,0.3)", color: "var(--gold)" }}>
                  Let&apos;s Work Together
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Below game note */}
        <p className="text-center mt-4 text-[12px]" style={{ color: "#3a3530" }}>
          Inspired by real brief deadlines. No CDs were harmed in the making of this game.
        </p>
      </div>
    </section>
  );
}
