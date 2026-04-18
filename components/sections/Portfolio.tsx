"use client";
import { useState } from "react";
import { PortfolioItem } from "@/types/database";

const filters = ["all","brand","motion","campaign","digital"];

export default function Portfolio({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  const filtered = active === "all" ? items : items.filter(i => i.category === active);

  return (
    <section id="portfolio" className="px-[5vw] py-24" style={{ background: "var(--surface,#111010)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="section-tag">Selected Work</div>
        <h2 className="font-serif text-[clamp(28px,5vw,56px)] font-semibold leading-[1.1] text-off-white mb-7">
          The <em className="italic" style={{ color: "var(--gold-light)" }}>Portfolio</em>
        </h2>

        <div className="flex gap-2 flex-wrap mb-8">
          {filters.map(f => (
            <button key={f} onClick={() => setActive(f)}
              className="px-4 py-2 text-[11px] font-bold tracking-[0.13em] uppercase rounded-sm border transition-all duration-200"
              style={active===f ? { background: "var(--gold)", borderColor: "var(--gold)", color: "#0a0908" } : { background: "transparent", borderColor: "rgba(245,240,232,0.08)", color: "#8a8278" }}>
              {f === "all" ? "All Work" : f === "brand" ? "Brand Identity" : f.charAt(0).toUpperCase()+f.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px border" style={{ background: "rgba(245,240,232,0.08)", borderColor: "rgba(245,240,232,0.08)" }}>
          {filtered.map(item => (
            <div key={item.id} onClick={() => setSelected(item)}
              className="group relative cursor-pointer overflow-hidden aspect-[4/3]"
              style={{ background: "var(--surface2,#181716)" }}>
              {item.image_url
                ? <img src={item.image_url} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                : <div className="w-full h-full flex items-center justify-center font-serif text-[52px] font-semibold" style={{ color: "var(--gold)", opacity: 0.18 }}>{item.title.charAt(0)}</div>
              }
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "rgba(10,9,8,0.9)" }}>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5" style={{ color: "var(--gold)" }}>{item.category}</div>
                <div className="font-serif text-[21px] font-semibold text-off-white mb-2.5">{item.title}</div>
                <div className="text-[11px] font-bold tracking-[0.13em] uppercase" style={{ color: "var(--gold)" }}>View Project →</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5" style={{ background: "rgba(5,4,3,0.93)" }} onClick={() => setSelected(null)}>
          <div className="w-full max-w-2xl border rounded-sm overflow-hidden" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-7 py-5 border-b sticky top-0" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
              <span className="font-serif text-[22px] font-semibold text-off-white">{selected.title}</span>
              <button onClick={() => setSelected(null)} className="w-8 h-8 flex items-center justify-center border rounded-sm text-muted hover:text-off-white transition-colors" style={{ borderColor: "rgba(245,240,232,0.08)" }}>✕</button>
            </div>
            <div className="p-7">
              <div className="aspect-video mb-6 flex items-center justify-center font-serif text-[72px] font-light" style={{ background: "var(--surface2,#181716)", color: "var(--gold)", opacity: 1 }}>
                {selected.image_url ? <img src={selected.image_url} alt={selected.title} className="w-full h-full object-cover"/> : <span style={{ opacity: 0.12 }}>{selected.title.charAt(0)}</span>}
              </div>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: "var(--gold)" }}>{selected.category.toUpperCase()}</div>
              <p className="font-body text-[17px] text-muted leading-[1.85]">{selected.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
