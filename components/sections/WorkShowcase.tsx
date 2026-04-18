"use client";
import { useState } from "react";
import Link from "next/link";
import { PortfolioItem } from "@/types/database";

const CATEGORY_LABELS: Record<string, string> = {
  brand: "Brand Identity",
  motion: "Motion Graphics",
  campaign: "Campaign Design",
  digital: "Digital",
};

const FILTERS = [
  { key: "all", label: "All Work" },
  { key: "brand", label: "Brand Identity" },
  { key: "motion", label: "Motion" },
  { key: "campaign", label: "Campaigns" },
  { key: "digital", label: "Digital" },
];

export default function WorkShowcase({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState("all");
  const [hovered, setHovered] = useState<string | null>(null);

  const filtered = active === "all" ? items : items.filter(i => i.category === active);

  // Layout: alternate between large (2-col) and medium (3-col)
  const buildLayout = (items: PortfolioItem[]) => {
    const rows: PortfolioItem[][] = [];
    let i = 0;
    while (i < items.length) {
      const rowSize = rows.length % 2 === 0 ? 2 : 3;
      rows.push(items.slice(i, i + rowSize));
      i += rowSize;
    }
    return rows;
  };
  const rows = buildLayout(filtered);

  return (
    <section id="work" className="pb-0" style={{ background: "#0a0908" }}>
      {/* Section header */}
      <div className="px-[5vw] pt-16 pb-8 flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-3 flex items-center gap-3"
            style={{ color: "var(--gold)" }}>
            <span className="w-6 h-px" style={{ background: "var(--gold)" }}/>
            Selected Work
          </div>
          <h2 className="font-serif font-semibold leading-[1]"
            style={{ fontSize: "clamp(36px, 5vw, 72px)", color: "#f5f0e8" }}>
            The Work.
          </h2>
        </div>
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map(f => (
            <button key={f.key} onClick={() => setActive(f.key)}
              className="px-4 py-2 text-[10px] font-bold tracking-[0.14em] uppercase rounded-sm border transition-all duration-200"
              style={active === f.key
                ? { background: "var(--gold)", borderColor: "var(--gold)", color: "#0a0908" }
                : { background: "transparent", borderColor: "rgba(245,240,232,0.1)", color: "#8a8278" }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Full-bleed grid */}
      <div className="flex flex-col gap-px" style={{ background: "rgba(245,240,232,0.06)" }}>
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-px">
            {row.map(item => (
              <div key={item.id}
                className="relative overflow-hidden group flex-1"
                style={{ minHeight: row.length === 2 ? "52vh" : "38vh", background: "#111010" }}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}>

                {/* Image or big initial placeholder */}
                {item.image_url ? (
                  <img src={item.image_url} alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ position: "absolute", inset: 0 }}/>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden"
                    style={{ background: rowIdx % 3 === 0 ? "#111010" : rowIdx % 3 === 1 ? "#151413" : "#131211" }}>
                    {/* Big decorative letter */}
                    <span className="font-serif font-semibold select-none transition-transform duration-700 group-hover:scale-110"
                      style={{
                        fontSize: "clamp(120px, 20vw, 280px)",
                        color: "rgba(196,154,60,0.08)",
                        lineHeight: 1,
                        letterSpacing: "-0.04em",
                      }}>
                      {item.title.charAt(0)}
                    </span>
                    {/* Noise texture overlay */}
                    <div className="absolute inset-0" style={{
                      backgroundImage: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 2px,
                        rgba(245,240,232,0.015) 2px,
                        rgba(245,240,232,0.015) 4px
                      )`
                    }}/>
                  </div>
                )}

                {/* Dark overlay on hover */}
                <div className="absolute inset-0 transition-opacity duration-400"
                  style={{
                    background: "linear-gradient(to top, rgba(10,9,8,0.95) 0%, rgba(10,9,8,0.4) 50%, transparent 100%)",
                    opacity: hovered === item.id ? 1 : 0.3,
                  }}/>

                {/* Always-visible category tag */}
                <div className="absolute top-5 left-5 z-10">
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 rounded-sm"
                    style={{ background: "rgba(10,9,8,0.7)", color: "var(--gold)", border: "1px solid rgba(196,154,60,0.25)" }}>
                    {CATEGORY_LABELS[item.category] || item.category}
                  </span>
                </div>

                {/* Project info — slides up on hover */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-6 transition-all duration-400"
                  style={{ transform: hovered === item.id ? "translateY(0)" : "translateY(12px)", opacity: hovered === item.id ? 1 : 0.7 }}>
                  <h3 className="font-serif font-semibold mb-2 leading-tight"
                    style={{ fontSize: "clamp(18px, 2.2vw, 28px)", color: "#f5f0e8" }}>
                    {item.title}
                  </h3>
                  {item.description && hovered === item.id && (
                    <p className="text-[13px] leading-relaxed mb-4 max-w-sm"
                      style={{ color: "#8a8278" }}>
                      {item.description}
                    </p>
                  )}
                  <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] uppercase transition-all duration-300"
                    style={{ color: "var(--gold)", opacity: hovered === item.id ? 1 : 0 }}>
                    <span className="w-6 h-px" style={{ background: "var(--gold)" }}/>
                    View Project →
                  </div>
                </div>

                {/* Clickable overlay */}
                <div className="absolute inset-0 z-20 cursor-pointer"/>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Footer of work section */}
      <div className="px-[5vw] py-8 border-t flex items-center justify-between flex-wrap gap-4"
        style={{ borderColor: "rgba(245,240,232,0.06)" }}>
        <p className="text-[13px]" style={{ color: "#5c574f" }}>
          Showing {filtered.length} of {items.length} projects
        </p>
        <Link href="/case-studies"
          className="text-[11px] font-bold tracking-[0.16em] uppercase px-5 py-2.5 border rounded-sm transition-all hover:-translate-y-0.5"
          style={{ borderColor: "rgba(196,154,60,0.3)", color: "var(--gold)" }}>
          Deep Dive: Case Studies →
        </Link>
      </div>
    </section>
  );
}
