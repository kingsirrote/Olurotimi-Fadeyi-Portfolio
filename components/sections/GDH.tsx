const feats = [
  "Mentoring emerging designers across Africa and beyond",
  "Twitter Spaces with design leads from Cowrywise, Ninthgrid, Obiex & more",
  "Peer learning, professional development, and industry access",
  "Real pathways for collaboration, visibility, and career growth",
  "Bridging designers with brands, agencies, and global opportunities",
  "Shaping the next generation of African creative leaders",
];

export default function GDH() {
  return (
    <section id="gdh" className="px-[5vw] py-24 bg-black">
      <div className="max-w-6xl mx-auto border relative overflow-hidden p-10 sm:p-16" style={{ borderColor: "var(--border-gold)", background: "rgba(196,154,60,0.025)" }}>
        <div className="absolute top-[-60px] right-[-60px] w-[280px] h-[280px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(196,154,60,0.07) 0%,transparent 70%)" }}/>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-9 items-start mb-10">
          <div>
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-3.5" style={{ color: "var(--gold)" }}>Community · Founded by Olurotimi Fadeyi</div>
            <h2 className="font-serif font-semibold leading-[1.1] text-off-white" style={{ fontSize: "clamp(26px,4vw,48px)" }}>
              Graphic Designers<br/><em className="italic" style={{ color: "var(--gold-light)" }}>Hangout &amp; Hub</em>
            </h2>
            <p className="font-body text-[18px] text-muted mt-3 leading-[1.65] max-w-xl">Two names. One mission. GDH is Nigeria's most active creative community for design professionals — where talent meets opportunity, and mentorship becomes movement.</p>
          </div>
          <div className="text-center py-5 px-7 border min-w-[150px]" style={{ borderColor: "var(--border-gold)" }}>
            <div className="font-serif text-[44px] font-semibold leading-none" style={{ color: "var(--gold)" }}>GDH</div>
            <div className="text-[11px] text-muted mt-1.5 tracking-[0.07em]">Hangout &amp; Hub</div>
          </div>
        </div>

        {/* Dual identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px mb-9" style={{ background: "var(--border-gold)" }}>
          {[
            { tag:"The Hangout", title:"Where Designers Belong", desc:"An open, energetic gathering of creative minds — the informal space where designers share work, exchange raw industry insights, and build the kind of peer relationships that transform careers. No hierarchy. Just craft and community." },
            { tag:"The Hub", title:"Where Designers Grow", desc:"The structured side of GDH — mentorship programmes, professional development resources, Twitter Spaces with industry leaders, and direct pathways to brand collaborations, agency opportunities, and global visibility." },
          ].map(h => (
            <div key={h.tag} className="p-7" style={{ background: "rgba(10,9,8,0.92)" }}>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--gold)" }}>{h.tag}</div>
              <div className="font-serif text-[21px] font-semibold text-off-white mb-2.5">{h.title}</div>
              <p className="text-[13.5px] text-muted leading-[1.75]">{h.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {feats.map(f => (
            <div key={f} className="flex gap-3 items-start">
              <div className="w-2 h-2 min-w-[8px] rounded-full mt-1.5" style={{ background: "var(--gold)" }}/>
              <span className="text-[13.5px] text-muted leading-[1.65]">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
