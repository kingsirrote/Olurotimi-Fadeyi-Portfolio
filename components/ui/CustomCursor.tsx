"use client";
import { useEffect, useRef, useState } from "react";

interface Particle {
  id: number; x: number; y: number;
  opacity: number; scale: number; age: number;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const mouseRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const particleIdRef = useRef(0);
  const lastParticleRef = useRef(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Only show on desktop
    setIsMobile(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    let lx = -100, ly = -100;

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";

      // Spawn particle every 40ms
      const now = Date.now();
      if (now - lastParticleRef.current > 40) {
        lastParticleRef.current = now;
        const id = particleIdRef.current++;
        setParticles(prev => [...prev.slice(-18), { id, x: e.clientX, y: e.clientY, opacity: 1, scale: 1, age: 0 }]);
      }
    };

    const onEnterLink = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest("a,button,[data-cursor]")) setIsHovering(true);
    };
    const onLeaveLink = () => setIsHovering(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnterLink);
    document.addEventListener("mouseout", onLeaveLink);

    const animate = () => {
      lx += (mouseRef.current.x - lx) * 0.12;
      ly += (mouseRef.current.y - ly) * 0.12;
      if (cursor) {
        cursor.style.left = lx + "px";
        cursor.style.top = ly + "px";
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    // Age particles
    const aging = setInterval(() => {
      setParticles(prev =>
        prev
          .map(p => ({ ...p, age: p.age + 1, opacity: p.opacity - 0.1, scale: p.scale - 0.04 }))
          .filter(p => p.opacity > 0)
      );
    }, 50);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnterLink);
      document.removeEventListener("mouseout", onLeaveLink);
      cancelAnimationFrame(rafRef.current);
      clearInterval(aging);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      {/* Trail particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position: "fixed", left: p.x, top: p.y,
          width: 6, height: 6, borderRadius: "50%",
          background: "#c49a3c",
          transform: `translate(-50%,-50%) scale(${Math.max(0, p.scale)})`,
          opacity: p.opacity, pointerEvents: "none", zIndex: 9998,
          transition: "none",
        }}/>
      ))}
      {/* Outer ring — lags behind */}
      <div ref={cursorRef} style={{
        position: "fixed", pointerEvents: "none", zIndex: 9999,
        transform: "translate(-50%,-50%)",
        width: isHovering ? 52 : 36, height: isHovering ? 52 : 36,
        border: `1.5px solid ${isHovering ? "#e8c46a" : "#c49a3c"}`,
        borderRadius: "50%",
        transition: "width 0.2s, height 0.2s, border-color 0.2s",
        mixBlendMode: "difference",
      }}/>
      {/* Inner dot — snaps to mouse */}
      <div ref={dotRef} style={{
        position: "fixed", pointerEvents: "none", zIndex: 9999,
        transform: "translate(-50%,-50%)",
        width: isHovering ? 10 : 5, height: isHovering ? 10 : 5,
        background: "#c49a3c", borderRadius: "50%",
        transition: "width 0.15s, height 0.15s",
      }}/>
    </>
  );
}
