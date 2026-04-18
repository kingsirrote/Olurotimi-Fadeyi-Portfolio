import Link from "next/link";
import { CaseStudy } from "@/types/database";
import { format } from "date-fns";

export default function CaseStudiesPreview({ items }: { items: CaseStudy[] }) {
  return (
    <section id="casestudies" className="px-[5vw] py-24 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="section-tag">In-Depth Work</div>
            <h2 className="font-serif text-[clamp(28px,5vw,56px)] font-semibold leading-[1.1] text-off-white">
              Case <em className="italic" style={{ color: "var(--gold-light)" }}>Studies</em>
            </h2>
          </div>
          <Link href="/case-studies" className="text-[11px] font-bold tracking-[0.16em] uppercase px-5 py-2.5 rounded-sm border transition-all hover:-translate-y-0.5"
            style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
            View All →
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20 text-muted">
            <div className="font-serif text-[44px] font-light opacity-20 mb-4">◈</div>
            <p className="font-serif text-[21px] font-light">Case studies coming soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map(cs => (
              <Link key={cs.id} href={`/case-studies/${cs.slug}`}
                className="group border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-yellow-700/30 block"
                style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
                <div className="aspect-video relative overflow-hidden" style={{ background: "var(--surface2,#181716)" }}>
                  {cs.cover_image_url
                    ? <img src={cs.cover_image_url} alt={cs.title} className="w-full h-full object-cover"/>
                    : <div className="w-full h-full flex items-center justify-center font-serif text-[50px] font-light" style={{ color: "var(--gold)", opacity: 0.18 }}>{cs.title.charAt(0)}</div>
                  }
                  <span className="absolute top-3 left-3 text-[10px] font-bold tracking-[0.13em] uppercase px-2.5 py-1 rounded-sm" style={{ background: "var(--gold)", color: "#0a0908" }}>{cs.category}</span>
                </div>
                <div className="p-6">
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--gold)" }}>{cs.category.toUpperCase()}</div>
                  <h3 className="font-serif text-[23px] font-semibold text-off-white mb-2.5 leading-[1.2]">{cs.title}</h3>
                  <p className="text-[13.5px] text-muted leading-[1.7] mb-4">{cs.excerpt}</p>
                  <div className="flex gap-5 pt-3.5 border-t" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
                    {cs.client && <div className="text-[12px] text-muted-dark"><strong className="block text-[13px] text-off-white mb-0.5">{cs.client}</strong>Client</div>}
                    {cs.year && <div className="text-[12px] text-muted-dark"><strong className="block text-[13px] text-off-white mb-0.5">{cs.year}</strong>Year</div>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
