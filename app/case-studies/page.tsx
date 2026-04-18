import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { CaseStudy } from "@/types/database";

export const revalidate = 60;
export const metadata = {
  title: "Case Studies — Olurotimi Fadeyi",
  description: "In-depth looks at brand campaigns, identity projects, and motion work by Olurotimi Fadeyi.",
};

const categories = ["All","Brand Identity","Motion Graphics","Campaign Design","Digital Advertising","Creative Direction"];

export default async function CaseStudiesPage({ searchParams }: { searchParams: { cat?: string } }) {
  const cat = searchParams.cat || "All";
  let query = supabase.from("case_studies").select("*").eq("published", true).order("created_at", { ascending: false });
  if (cat !== "All") query = query.eq("category", cat);
  const { data: items } = await query;

  return (
    <div className="min-h-screen pt-16" style={{ background: "var(--black,#0a0908)" }}>
      {/* Header */}
      <div className="px-[5vw] py-20 border-b" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="section-tag">In-Depth Work</div>
          <h1 className="font-serif text-[clamp(40px,8vw,100px)] font-semibold leading-[0.95] text-off-white">
            Case <em className="italic" style={{ color: "var(--gold-light)" }}>Studies</em>
          </h1>
          <p className="font-body text-[18px] text-muted mt-5 max-w-lg leading-relaxed">
            A deeper look at the strategy, process, and outcomes behind selected projects — the thinking that sits behind the work.
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="px-[5vw] py-5 border-b sticky top-16 z-20" style={{ background: "rgba(10,9,8,0.92)", backdropFilter: "blur(18px)", borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="max-w-6xl mx-auto flex gap-2 flex-wrap">
          {categories.map(c => (
            <Link key={c} href={c === "All" ? "/case-studies" : `/case-studies?cat=${encodeURIComponent(c)}`}
              className="px-3.5 py-1.5 text-[11px] font-bold tracking-[0.13em] uppercase rounded-sm border transition-all"
              style={cat === c
                ? { background: "var(--gold)", borderColor: "var(--gold)", color: "#0a0908" }
                : { background: "transparent", borderColor: "rgba(245,240,232,0.08)", color: "#8a8278" }}>
              {c}
            </Link>
          ))}
        </div>
      </div>

      <div className="px-[5vw] py-14 max-w-6xl mx-auto">
        {!items?.length ? (
          <div className="text-center py-24 text-muted">
            <div className="font-serif text-5xl opacity-20 mb-4">◈</div>
            <p className="font-serif text-2xl font-light">No case studies here yet.</p>
            <p className="text-[14px] mt-2">Check back soon, or explore the portfolio.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(items as CaseStudy[]).map(cs => (
              <Link key={cs.id} href={`/case-studies/${cs.slug}`}
                className="group border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-yellow-700/30 block"
                style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
                <div className="aspect-video relative overflow-hidden" style={{ background: "#181716" }}>
                  {cs.cover_image_url
                    ? <img src={cs.cover_image_url} alt={cs.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                    : <div className="w-full h-full flex items-center justify-center font-serif text-[52px] font-light" style={{ color: "var(--gold)", opacity: 0.18 }}>{cs.title.charAt(0)}</div>
                  }
                  <span className="absolute top-3 left-3 text-[10px] font-bold tracking-[0.13em] uppercase px-2.5 py-1 rounded-sm" style={{ background: "var(--gold)", color: "#0a0908" }}>{cs.category}</span>
                  {cs.featured && <span className="absolute top-3 right-3 text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded-sm border" style={{ borderColor: "var(--border-gold)", color: "var(--gold)", background: "rgba(10,9,8,0.8)" }}>Featured</span>}
                </div>
                <div className="p-6">
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--gold)" }}>{cs.category.toUpperCase()}</div>
                  <h3 className="font-serif text-[22px] font-semibold text-off-white mb-2.5 leading-[1.2]">{cs.title}</h3>
                  <p className="text-[13.5px] text-muted leading-[1.7] mb-4 line-clamp-3">{cs.excerpt}</p>
                  {(cs.result_1_num || cs.result_2_num || cs.result_3_num) && (
                    <div className="flex gap-4 py-3.5 border-t mb-4" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
                      {[[cs.result_1_num, cs.result_1_label],[cs.result_2_num, cs.result_2_label],[cs.result_3_num, cs.result_3_label]]
                        .filter(([n]) => n)
                        .map(([n,l], i) => (
                          <div key={i}>
                            <div className="font-serif text-[22px] font-semibold leading-none" style={{ color: "var(--gold)" }}>{n}</div>
                            <div className="text-[11px] text-muted mt-0.5">{l}</div>
                          </div>
                        ))}
                    </div>
                  )}
                  <div className="flex gap-4 border-t pt-3.5" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
                    {cs.client && <div className="text-[12px] text-muted-dark"><strong className="block text-[13px] text-off-white mb-0.5">{cs.client}</strong>Client</div>}
                    {cs.year && <div className="text-[12px] text-muted-dark"><strong className="block text-[13px] text-off-white mb-0.5">{cs.year}</strong>Year</div>}
                    {cs.duration && <div className="text-[12px] text-muted-dark"><strong className="block text-[13px] text-off-white mb-0.5">{cs.duration}</strong>Duration</div>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
