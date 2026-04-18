export default function About() {
  const stats = [["12+","Years Active"],["50+","Brands Served"],["GDH","Community"]];
  const badges = ["Brand Identity","Motion Graphics","Campaign Design","Design Leadership","Visual Systems","GDH Founder"];
  return (
    <section id="about" className="px-[5vw] py-24" style={{ background: "var(--surface,#111010)" }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        {/* Image placeholder */}
        <div className="relative aspect-[3/4] border flex items-center justify-center flex-col gap-3 overflow-hidden"
          style={{ background: "var(--surface2,#181716)", borderColor: "rgba(245,240,232,0.08)" }}>
          <div className="font-serif text-[76px] font-semibold leading-none" style={{ color: "var(--gold)", opacity: 0.28 }}>OF</div>
          <div className="text-[11px] tracking-[0.2em] uppercase text-muted-dark">Profile Photo</div>
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: "var(--gold)" }}/>
        </div>

        {/* Text */}
        <div>
          <div className="section-tag">The Person Behind the Work</div>
          <h2 className="font-serif text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-off-white mb-6">
            Designing with <em className="italic" style={{ color: "var(--gold-light)" }}>Purpose,</em><br/>Leading with Vision
          </h2>
          {[
            <>I'm Olurotimi Fadeyi — also known as <strong>Rotimi Grafix</strong> — a Creative Director, Brand Strategist, and Design Team Lead at <strong>Adlantique Global Marketing Agency</strong> in Lagos. With over 12 years spanning motion graphics, brand identity, and campaign design, I've built a career at the intersection of creative ambition and measurable business impact.</>,
            <>My approach is grounded in one conviction: <strong>strategy before aesthetics.</strong> Every visual choice must earn its place. I've led campaigns for PalmPay, Domino's Pizza Nigeria, inDrive, Glovo, and a growing roster of brands — always asking what the work needs to do, then doing it exceptionally.</>,
            <>Beyond agency work, I'm the founder of <strong>GDH</strong> — Graphic Designers Hangout and Graphic Designers Hub — Nigeria's most active creative community for design professionals, and the visionary behind <strong>Ozioma</strong>, a platform for Nigeria's fashion industry.</>
          ].map((p, i) => (
            <p key={i} className="font-body text-[17px] leading-[1.9] mb-4" style={{ color: "#c0b9af" }}>{p}</p>
          ))}

          <div className="flex flex-wrap gap-2 mt-7">
            {badges.map(b => (
              <span key={b} className="text-[11px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-sm border"
                style={{ color: "var(--gold)", borderColor: "var(--border-gold)" }}>{b}</span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-px mt-10 border" style={{ background: "rgba(245,240,232,0.08)", borderColor: "rgba(245,240,232,0.08)" }}>
            {stats.map(([n,l]) => (
              <div key={l} className="text-center py-5 px-4" style={{ background: "var(--surface,#111010)" }}>
                <div className="font-serif text-[34px] font-semibold text-off-white leading-none">{n}</div>
                <div className="text-[11px] text-muted mt-1.5 tracking-[0.05em]">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
