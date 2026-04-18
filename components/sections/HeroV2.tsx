"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const WORDS = ["remarkable.", "intentional.", "strategic.", "enduring.", "distinct."];

export default function HeroV2() {
  const wordRef = useRef<HTMLSpanElement>(null);
  const idxRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);
  const pauseRef = useRef(false);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;
    el.textContent = "";

    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      const word = WORDS[idxRef.current];
      if (pauseRef.current) {
        pauseRef.current = false;
        deletingRef.current = true;
        timer = setTimeout(type, 1200);
        return;
      }
      if (!deletingRef.current) {
        el.textContent = word.slice(0, ++charRef.current);
        if (charRef.current === word.length) { pauseRef.current = true; timer = setTimeout(type, 80); return; }
        timer = setTimeout(type, 80);
      } else {
        el.textContent = word.slice(0, --charRef.current);
        if (charRef.current === 0) {
          deletingRef.current = false;
          idxRef.current = (idxRef.current + 1) % WORDS.length;
          timer = setTimeout(type, 300);
          return;
        }
        timer = setTimeout(type, 42);
      }
    };
    timer = setTimeout(type, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-between px-[5vw] pt-28 pb-10 relative overflow-hidden"
      style={{ background: "#0a0908" }}>

      {/* Subtle dot grid */}
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: "radial-gradient(circle, rgba(196,154,60,0.18) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}/>
      {/* Gold radial glow top-right */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vh] z-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse at 80% 10%, rgba(196,154,60,0.07) 0%, transparent 65%)"
      }}/>

      {/* TOP — eyebrow */}
      <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
        <p className="text-[11px] font-bold tracking-[0.22em] uppercase flex items-center gap-3" style={{ color: "var(--gold)" }}>
          <span className="inline-block w-8 h-px" style={{ background: "var(--gold)" }}/>
          Creative Director · Brand Strategist · Lagos, Nigeria
        </p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
          <span className="text-[11px] tracking-[0.14em] uppercase" style={{ color: "#8a8278" }}>Available for projects</span>
        </div>
      </div>

      {/* MIDDLE — headline */}
      <div className="relative z-10 py-8">
        <h1 className="font-serif font-semibold leading-[0.9] tracking-[-0.03em]"
          style={{ fontSize: "clamp(56px, 12vw, 160px)", color: "#f5f0e8" }}>
          Design<br/>
          <span style={{ color: "#f5f0e8" }}>that&apos;s </span>
          <em className="italic" style={{ color: "var(--gold-light, #e8c46a)" }}>
            <span ref={wordRef}/>
            <span className="animate-pulse" style={{ color: "var(--gold)" }}>|</span>
          </em>
        </h1>
        <p className="font-body mt-6 max-w-xl leading-[1.8]"
          style={{ fontSize: "clamp(16px, 1.8vw, 20px)", color: "#8a8278" }}>
          Olurotimi Fadeyi — 12+ years crafting visual systems, campaigns, and brand identities
          that move people and drive measurable results for brands across Africa and beyond.
        </p>
        <div className="flex items-center gap-4 mt-8 flex-wrap">
          <a href="#work"
            className="px-7 py-3.5 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm transition-all hover:-translate-y-1"
            style={{ background: "var(--gold)", color: "#0a0908" }}>
            See the Work ↓
          </a>
          <Link href="/#contact"
            className="px-7 py-3.5 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm border transition-all hover:-translate-y-1"
            style={{ borderColor: "rgba(196,154,60,0.35)", color: "var(--gold)" }}>
            Start a Project
          </Link>
        </div>
      </div>

      {/* BOTTOM — marquee ticker */}
      <div className="relative z-10 border-t overflow-hidden py-4" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="flex gap-12 whitespace-nowrap" style={{
          animation: "marquee 28s linear infinite",
        }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center flex-shrink-0">
              {["Brand Identity", "Motion Graphics", "Campaign Design", "Creative Direction",
                "Fintech Brands", "Design Leadership", "GDH Founder", "Visual Systems",
                "Adlantique Global", "Lagos · Nigeria"].map(item => (
                <span key={item} className="text-[11px] font-bold tracking-[0.16em] uppercase flex items-center gap-4"
                  style={{ color: "#5c574f" }}>
                  {item}
                  <span style={{ color: "var(--gold)", fontSize: 16 }}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>
    </section>
  );
}
