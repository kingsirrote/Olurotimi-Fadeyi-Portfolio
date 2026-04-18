import Link from "next/link";

const navLinks = ["About", "Services", "Portfolio", "Case Studies", "Blog", "GDH"];
const socialLinks = ["LinkedIn", "Twitter / X", "Behance", "Instagram", "Dribbble"];
const ventures = ["GDH — Hangout", "GDH — Hub", "Ozioma Platform"];

export default function Footer() {
  return (
    <footer className="bg-black border-t px-[5vw] pt-14 pb-9" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
        <div>
          <div className="font-serif text-[26px] font-semibold text-off-white mb-1">Olurotimi Fadeyi</div>
          <div className="text-[11px] font-bold tracking-[0.11em] uppercase text-muted mb-4">
            Creative Director · Brand Strategist · GDH Founder
          </div>
          <p className="text-[13px] text-muted leading-relaxed">
            Crafting visual systems and brand campaigns that don't just look remarkable — they convert, resonate, and endure. Lagos, Nigeria.
          </p>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] uppercase pb-2.5 mb-4 border-b" style={{ color: "var(--gold)", borderColor: "rgba(245,240,232,0.08)" }}>
            Navigate
          </div>
          <ul className="flex flex-col gap-2.5">
            {navLinks.map((l) => (
              <li key={l}>
                <Link href={l === "Case Studies" ? "/case-studies" : l === "Blog" ? "/blog" : `/#${l.toLowerCase()}`}
                  className="text-[13px] text-muted hover:text-off-white transition-colors">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] uppercase pb-2.5 mb-4 border-b" style={{ color: "var(--gold)", borderColor: "rgba(245,240,232,0.08)" }}>
            Connect
          </div>
          <ul className="flex flex-col gap-2.5">
            {socialLinks.map((l) => (
              <li key={l}><a href="#" className="text-[13px] text-muted hover:text-off-white transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] uppercase pb-2.5 mb-4 border-b" style={{ color: "var(--gold)", borderColor: "rgba(245,240,232,0.08)" }}>
            Ventures
          </div>
          <ul className="flex flex-col gap-2.5">
            {ventures.map((l) => (
              <li key={l}><a href="#" className="text-[13px] text-muted hover:text-off-white transition-colors">{l}</a></li>
            ))}
            <li><Link href="/#contact" className="text-[13px] hover:text-off-white transition-colors" style={{ color: "var(--gold)" }}>Hire Me</Link></li>
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3 pt-7 border-t text-[12px] text-muted-dark" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
        <span>© {new Date().getFullYear()} Olurotimi Fadeyi. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors" style={{ color: "inherit" }}>Privacy</a>
          <a href="#" className="hover:text-gold transition-colors" style={{ color: "inherit" }}>Terms</a>
          <Link href="/#contact" className="hover:text-gold transition-colors" style={{ color: "inherit" }}>Contact</Link>
        </div>
      </div>
    </footer>
  );
}
