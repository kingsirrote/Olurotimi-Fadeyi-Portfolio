"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const CLIENTS = ["PalmPay","Domino's Pizza","inDrive","Glovo","SourceMFB","Tango","Subify","Waves Luxury","Peakpro","Jos Creative","CVS Ltd","Fingle","Plito.io"];

export default function AboutV2() {
  const tickerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="about" className="px-[5vw] py-20" style={{ background: "#0a0908" }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left — Photo + stat */}
        <div className="relative">
          {/* Main image frame */}
          <div className="relative aspect-[4/5] border overflow-hidden"
            style={{ background: "#111010", borderColor: "rgba(245,240,232,0.07)" }}>
            <div className="w-full h-full flex items-center justify-center flex-col gap-3">
              <div className="font-serif text-[100px] font-semibold leading-none" style={{ color: "var(--gold)", opacity: 0.18 }}>OF</div>
              <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "#3a3530" }}>Profile Photo</div>
            </div>
            {/* Gold accent bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: "var(--gold)" }}/>
          </div>

          {/* Floating stat card — overlaps the image */}
          <div className="absolute -bottom-6 -right-6 border p-5 z-10"
            style={{ background: "#0a0908", borderColor: "rgba(196,154,60,0.25)", minWidth: 160 }}>
            <div className="text-[9px] font-bold tracking-[0.2em] uppercase mb-1" style={{ color: "#5c574f" }}>Founder of</div>
            <div className="font-serif text-[22px] font-semibold" style={{ color: "var(--gold)" }}>GDH</div>
            <div className="text-[11px] mt-0.5" style={{ color: "#8a8278" }}>Graphic Designers<br/>Hangout &amp; Hub</div>
          </div>
        </div>

        {/* Right — Copy */}
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-4 flex items-center gap-3" style={{ color: "var(--gold)" }}>
            <span className="w-6 h-px" style={{ background: "var(--gold)" }}/>
            The Person
          </div>

          <h2 className="font-serif font-semibold leading-[1.05] mb-6"
            style={{ fontSize: "clamp(30px, 4vw, 52px)", color: "#f5f0e8" }}>
            I design brands<br/>that lead,<br/>
            <em className="italic" style={{ color: "var(--gold-light, #e8c46a)" }}>not follow.</em>
          </h2>

          <p className="font-body text-[17px] leading-[1.9] mb-4" style={{ color: "#c0b9af" }}>
            I&apos;m Olurotimi Fadeyi — <strong style={{ color: "#f5f0e8" }}>Rotimi Grafix</strong> — Creative Director and Design Team Lead at <strong style={{ color: "#f5f0e8" }}>Adlantique Global Marketing Agency</strong>, Lagos. 12+ years of brand identity, motion, and campaign work across fintech, QSR, logistics, and luxury.
          </p>
          <p className="font-body text-[17px] leading-[1.9] mb-8" style={{ color: "#c0b9af" }}>
            I&apos;m also the founder of <strong style={{ color: "#f5f0e8" }}>GDH</strong> — Nigeria&apos;s most active design community — and the visionary behind <strong style={{ color: "#f5f0e8" }}>Ozioma</strong>, a digital platform for Nigeria&apos;s fashion industry.
          </p>

          {/* Stats row */}
          <div className="flex gap-8 mb-8 pb-8 border-b" style={{ borderColor: "rgba(245,240,232,0.07)" }}>
            {[["12+","Years"], ["50+","Projects"], ["GDH","Community"]].map(([n, l]) => (
              <div key={l}>
                <div className="font-serif text-[38px] font-semibold leading-none" style={{ color: "#f5f0e8" }}>{n}</div>
                <div className="text-[11px] tracking-[0.08em] mt-1" style={{ color: "#8a8278" }}>{l}</div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 flex-wrap">
            <Link href="/#contact"
              className="px-7 py-3 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm transition-all hover:-translate-y-0.5"
              style={{ background: "var(--gold)", color: "#0a0908" }}>
              Work With Me
            </Link>
            <Link href="/case-studies"
              className="px-7 py-3 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm border transition-all hover:-translate-y-0.5"
              style={{ borderColor: "rgba(196,154,60,0.3)", color: "var(--gold)" }}>
              View Case Studies
            </Link>
          </div>
        </div>
      </div>

      {/* Client ticker */}
      <div className="mt-20 border-t pt-8 overflow-hidden" style={{ borderColor: "rgba(245,240,232,0.06)" }}>
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "#3a3530" }}>Brands I&apos;ve worked with</p>
        <div className="flex gap-10 whitespace-nowrap" style={{ animation: "marquee 20s linear infinite" }}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-10 items-center flex-shrink-0">
              {CLIENTS.map(c => (
                <span key={c} className="text-[13px] font-bold tracking-[0.06em] uppercase flex items-center gap-6"
                  style={{ color: "#3a3530" }}>
                  {c}
                  <span style={{ color: "rgba(196,154,60,0.2)" }}>·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
