export default function ServicesCompact() {
  const services = [
    { n: "01", title: "Brand Identity & Design Systems", tags: ["Logo", "Guidelines", "Visual Systems"] },
    { n: "02", title: "Motion Graphics & Animation", tags: ["2D Animation", "Social Motion", "Brand Films"] },
    { n: "03", title: "Campaign Design", tags: ["Digital", "OOH", "Social"] },
    { n: "04", title: "Creative Direction", tags: ["Art Direction", "Strategy", "Team Leadership"] },
    { n: "05", title: "Fintech Brand Campaigns", tags: ["Fintech", "Financial Services", "Launch"] },
    { n: "06", title: "Consulting & Mentorship", tags: ["Workshops", "Brand Audits", "Mentorship"] },
  ];

  return (
    <section id="services" className="px-[5vw] py-20" style={{ background: "#111010" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-3 flex items-center gap-3" style={{ color: "var(--gold)" }}>
              <span className="w-6 h-px" style={{ background: "var(--gold)" }}/>
              What I Do
            </div>
            <h2 className="font-serif font-semibold leading-[1.1]" style={{ fontSize: "clamp(28px, 4vw, 52px)", color: "#f5f0e8" }}>
              Services
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: "rgba(245,240,232,0.06)", border: "1px solid rgba(245,240,232,0.06)" }}>
          {services.map((s, i) => (
            <div key={s.n} className="group p-8 relative overflow-hidden transition-colors duration-300"
              style={{ background: "#111010" }}>
              {/* Hover gold line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                style={{ background: "var(--gold)" }}/>
              <div className="font-serif text-[44px] font-light leading-none mb-5"
                style={{ color: "var(--gold)", opacity: 0.25 }}>{s.n}</div>
              <div className="text-[12px] font-bold tracking-[0.08em] uppercase mb-4" style={{ color: "#f5f0e8" }}>
                {s.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(t => (
                  <span key={t} className="text-[10px] font-semibold tracking-[0.07em] px-2 py-1 rounded-sm border"
                    style={{ color: "#5c574f", borderColor: "rgba(245,240,232,0.07)" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
