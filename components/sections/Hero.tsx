"use client";
export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-end px-[5vw] pb-20 pt-16 relative overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 z-0" style={{
        background: "radial-gradient(ellipse 60% 50% at 80% 40%,rgba(196,154,60,0.06) 0%,transparent 65%), radial-gradient(ellipse 40% 60% at 10% 80%,rgba(196,154,60,0.04) 0%,transparent 70%)"
      }}/>
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: "linear-gradient(rgba(245,240,232,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(245,240,232,0.022) 1px,transparent 1px)",
        backgroundSize: "80px 80px"
      }}/>

      <div className="relative z-10">
        <p className="text-[11px] font-bold tracking-[0.22em] uppercase mb-6" style={{ color: "var(--gold)" }}>
          <span className="inline-block w-8 h-px align-middle mr-3" style={{ background: "var(--gold)" }}/>
          Creative Director &amp; Brand Strategist · Lagos, Nigeria
        </p>

        <h1 className="font-serif font-semibold leading-[0.93] tracking-[-0.025em] text-off-white mb-2"
          style={{ fontSize: "clamp(52px, 10vw, 136px)" }}>
          Olurotimi<br/>
          <em className="not-italic" style={{ color: "var(--gold-light)", fontStyle: "italic" }}>Fadeyi</em>
        </h1>

        <div className="flex items-center gap-4 mb-10">
          <span className="font-serif text-[clamp(15px,2vw,24px)] italic font-light text-muted">
            Visual Systems · Motion-Led Storytelling · Design Community Builder
          </span>
          <div className="flex-1 h-px max-w-[200px]" style={{ background: "rgba(245,240,232,0.08)" }}/>
        </div>

        <div className="flex items-end justify-between gap-10 flex-wrap">
          <p className="font-body text-[19px] text-cream max-w-[540px] leading-[1.78]">
            I craft visual systems and brand campaigns that don't just look remarkable — they convert, resonate, and endure. 12+ years of turning creative briefs into business results, one intentional design decision at a time.
          </p>

          <div className="flex gap-3 flex-wrap">
            <a href="#portfolio" className="px-7 py-3.5 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm transition-all hover:-translate-y-0.5"
              style={{ background: "var(--gold)", color: "#0a0908" }}>
              View My Work
            </a>
            <a href="#contact" className="px-7 py-3.5 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm border transition-all hover:-translate-y-0.5"
              style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
              Start a Project
            </a>
          </div>

          <div className="hidden lg:flex gap-8 items-end">
            {[["12+","Years Experience"],["50+","Projects Delivered"],["GDH","Community Founder"]].map(([n,l])=>(
              <div key={l}>
                <div className="font-serif text-[40px] font-semibold text-off-white leading-none">{n}</div>
                <div className="text-[11px] text-muted mt-1 tracking-[0.06em]">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--muted-dark)" }}>Scroll</span>
        <div className="w-px h-10 animate-[scrolldot_1.8s_ease-in-out_infinite]" style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }}/>
      </div>
    </section>
  );
}
