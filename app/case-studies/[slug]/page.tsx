import { supabase } from "@/lib/supabase";
import { CaseStudy } from "@/types/database";
import { notFound } from "next/navigation";
import Link from "next/link";

export const revalidate = 60;

export async function generateStaticParams() {
  const { data } = await supabase.from("case_studies").select("slug").eq("published", true);
  return ((data || []) as { slug: string }[]).map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { data } = await supabase.from("case_studies").select("title,excerpt").eq("slug", params.slug).single();
  const cs = data as { title: string; excerpt: string | null } | null;
  if (!cs) return {};
  return { title: `${cs.title} — Case Study`, description: cs.excerpt };
}

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  const { data } = await supabase.from("case_studies").select("*").eq("slug", params.slug).eq("published", true).single();
  const cs = data as CaseStudy | null;
  if (!cs) notFound();

  const results = [
    { n: cs.result_1_num, l: cs.result_1_label },
    { n: cs.result_2_num, l: cs.result_2_label },
    { n: cs.result_3_num, l: cs.result_3_label },
  ].filter(r => r.n);

  const { data: relatedRaw } = await supabase
    .from("case_studies")
    .select("id,title,slug,category,client")
    .eq("published", true)
    .neq("slug", params.slug)
    .limit(3);

  type RelatedCS = { id: string; title: string; slug: string; category: string; client: string | null };
  const related = (relatedRaw || []) as RelatedCS[];

  const metaRows = [
    ["Client", cs.client],
    ["Year", cs.year],
    ["Duration", cs.duration],
    ["Discipline", cs.category],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <div className="min-h-screen pt-16" style={{ background: "var(--black,#0a0908)" }}>
      {/* Cover */}
      {cs.cover_image_url && (
        <div className="w-full aspect-[21/7] overflow-hidden" style={{ background: "#181716" }}>
          <img src={cs.cover_image_url} alt={cs.title} className="w-full h-full object-cover"/>
        </div>
      )}

      {/* Hero */}
      <div className="px-[5vw] py-14 border-b" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-[11px] mb-6 tracking-wide" style={{ color: "#8a8278" }}>
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link href="/case-studies" className="hover:text-gold transition-colors">Case Studies</Link>
            <span>/</span>
            <span style={{ color: "var(--gold)" }}>{cs.category}</span>
          </div>
          <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: "var(--gold)" }}>{cs.category}</div>
          <h1 className="font-serif text-[clamp(30px,5vw,64px)] font-semibold leading-[1.05] mb-8" style={{ color: "#f5f0e8" }}>{cs.title}</h1>

          <div className="flex gap-8 flex-wrap py-6 border-t border-b" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
            {metaRows.map(([l, v]) => (
              <div key={l}>
                <div className="text-[10px] font-bold tracking-[0.16em] uppercase mb-1" style={{ color: "#8a8278" }}>{l}</div>
                <div className="text-[15px] font-medium" style={{ color: "#f5f0e8" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content + sidebar */}
      <div className="px-[5vw] py-14 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12">
        <div>
          {cs.excerpt && (
            <div className="border-l-[3px] pl-6 mb-10 py-1" style={{ borderColor: "var(--gold)" }}>
              <p className="font-body text-[20px] italic leading-[1.7]" style={{ color: "#ede8dc" }}>{cs.excerpt}</p>
            </div>
          )}

          <div className="prose-of">
            {cs.content?.split('\n').map((para, i) =>
              para.trim() ? <p key={i}>{para}</p> : <br key={i}/>
            )}
          </div>

          {results.length > 0 && (
            <div className="mt-12">
              <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-5" style={{ color: "var(--gold)" }}>Key Results</div>
              <div className="grid grid-cols-3 gap-3">
                {results.map((r, i) => (
                  <div key={i} className="border p-5 text-center" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
                    <div className="font-serif text-[36px] font-semibold leading-none mb-2" style={{ color: "var(--gold)" }}>{r.n}</div>
                    <div className="text-[12px]" style={{ color: "#8a8278" }}>{r.l}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <Link href="/case-studies"
              className="text-[11px] font-bold tracking-[0.16em] uppercase px-5 py-2.5 border rounded-sm transition-all hover:-translate-y-0.5 inline-block"
              style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
              ← All Case Studies
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="border p-6" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 pb-3 border-b" style={{ color: "var(--gold)", borderColor: "rgba(245,240,232,0.08)" }}>Project Details</div>
            {metaRows.map(([l, v]) => (
              <div key={l} className="py-3 border-b last:border-0" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
                <div className="text-[10px] font-bold tracking-[0.14em] uppercase mb-1" style={{ color: "#8a8278" }}>{l}</div>
                <div className="text-[14px]" style={{ color: "#f5f0e8" }}>{v}</div>
              </div>
            ))}
          </div>

          <div className="border p-6" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3 pb-3 border-b" style={{ color: "var(--gold)", borderColor: "rgba(245,240,232,0.08)" }}>Want Similar Work?</div>
            <p className="text-[13px] leading-relaxed mb-4" style={{ color: "#8a8278" }}>Let's discuss what we can build together for your brand.</p>
            <Link href="/#contact"
              className="block w-full text-center py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase rounded-sm"
              style={{ background: "var(--gold)", color: "#0a0908" }}>
              Start a Project
            </Link>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="border-t px-[5vw] py-12" style={{ borderColor: "rgba(245,240,232,0.08)", background: "var(--surface,#111010)" }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-6" style={{ color: "var(--gold)" }}>More Case Studies</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map(r => (
                <Link key={r.id} href={`/case-studies/${r.slug}`}
                  className="p-5 border block transition-all hover:border-yellow-700/30 hover:-translate-y-0.5"
                  style={{ background: "#0a0908", borderColor: "rgba(245,240,232,0.08)" }}>
                  <div className="text-[10px] font-bold tracking-[0.16em] uppercase mb-1.5" style={{ color: "var(--gold)" }}>{r.category}</div>
                  <div className="font-serif text-[17px] font-semibold leading-[1.3] mb-1" style={{ color: "#f5f0e8" }}>{r.title}</div>
                  {r.client && <div className="text-[12px]" style={{ color: "#8a8278" }}>{r.client}</div>}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
