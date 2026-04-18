const services = [
  { n:"01", title:"Brand Identity & Design Systems", desc:"Comprehensive brand identity — logo systems, visual guidelines, typography, colour, and design systems that scale and remain coherent under pressure.", tags:["Logo Design","Brand Guidelines","Visual Systems"] },
  { n:"02", title:"Motion Graphics & Animation", desc:"Motion-led storytelling for social media, broadcast, product launches, and campaigns. Animation that captures attention and converts passive viewers into active audiences.", tags:["2D Animation","Social Motion","Brand Films"] },
  { n:"03", title:"Campaign Design", desc:"End-to-end campaign creative for multi-platform rollouts — concept, strategy, and final deliverables across digital, OOH, print, and social channels.", tags:["Digital Ads","Social Media","OOH"] },
  { n:"04", title:"Creative Direction", desc:"Strategic creative leadership for brands, campaigns, and product launches — defining the visual language, briefing teams, and maintaining creative integrity throughout execution.", tags:["Art Direction","Creative Strategy","Team Leadership"] },
  { n:"05", title:"Fintech Brand Campaigns", desc:"Specialist experience in financial services brand communication — translating complex products into clear, compelling visual narratives that build trust and drive adoption.", tags:["Fintech","Financial Services","Launch Campaigns"] },
  { n:"06", title:"Consulting & Mentorship", desc:"Design consulting for agencies, startups, and creative teams. Brand audits, visual strategy workshops, team mentorship, and design thinking frameworks for sustainable creative growth.", tags:["Consulting","Workshops","Mentorship"] },
];

export default function Services() {
  return (
    <section id="services" className="px-[5vw] py-24 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <div className="section-tag">What I Do</div>
          <h2 className="font-serif text-[clamp(28px,5vw,56px)] font-semibold leading-[1.1] text-off-white">
            Services &amp; <em className="italic" style={{ color: "var(--gold-light)" }}>Expertise</em>
          </h2>
          <p className="font-body text-[18px] text-muted mt-3 max-w-xl leading-relaxed">
            From full brand identity systems to high-impact motion campaigns — strategic creative work that delivers results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px mt-6 border" style={{ background: "rgba(245,240,232,0.08)", borderColor: "rgba(245,240,232,0.08)" }}>
          {services.map((s) => (
            <div key={s.n} className="group bg-black p-8 relative overflow-hidden transition-colors duration-300 hover:bg-surface">
              <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" style={{ background: "var(--gold)" }}/>
              <div className="font-serif text-[44px] font-light leading-none mb-5" style={{ color: "var(--gold)", opacity: 0.32 }}>{s.n}</div>
              <div className="text-[13px] font-bold tracking-[0.08em] uppercase text-off-white mb-3">{s.title}</div>
              <p className="text-[13.5px] text-muted leading-[1.75]">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {s.tags.map(t => (
                  <span key={t} className="text-[10px] font-semibold tracking-[0.07em] px-2 py-1 rounded-sm border" style={{ color: "#5c574f", borderColor: "rgba(245,240,232,0.08)" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
