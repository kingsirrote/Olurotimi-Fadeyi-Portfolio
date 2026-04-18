import Link from "next/link";
import { BlogPost } from "@/types/database";
import { format } from "date-fns";

export default function BlogPreview({ posts }: { posts: BlogPost[] }) {
  const [featured, ...rest] = posts;
  return (
    <section id="blog" className="px-[5vw] py-24" style={{ background: "var(--surface,#111010)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="section-tag">Thoughts &amp; Insights</div>
            <h2 className="font-serif text-[clamp(28px,5vw,56px)] font-semibold leading-[1.1] text-off-white">
              The <em className="italic" style={{ color: "var(--gold-light)" }}>Blog</em>
            </h2>
          </div>
          <Link href="/blog" className="text-[11px] font-bold tracking-[0.16em] uppercase px-5 py-2.5 rounded-sm border transition-all hover:-translate-y-0.5"
            style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
            All Posts →
          </Link>
        </div>

        {!featured ? (
          <div className="text-center py-20 text-muted">
            <div className="text-[44px] opacity-20 mb-4">✍</div>
            <p className="font-serif text-[21px] font-light">No posts yet. Check back soon.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5 mb-5">
              {/* Featured */}
              <Link href={`/blog/${featured.slug}`}
                className="group border overflow-hidden transition-all duration-300 hover:border-yellow-700/30 block"
                style={{ background: "var(--surface2,#181716)", borderColor: "rgba(245,240,232,0.08)" }}>
                <div className="aspect-[16/7] overflow-hidden relative" style={{ background: "var(--black,#0a0908)" }}>
                  {featured.cover_image_url
                    ? <img src={featured.cover_image_url} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                    : <div className="w-full h-full flex items-center justify-center font-serif text-[72px] font-light" style={{ color: "var(--gold)", opacity: 0.1 }}>✍</div>
                  }
                </div>
                <div className="p-8">
                  <div className="text-[10px] font-bold tracking-[0.18em] uppercase mb-3" style={{ color: "var(--gold)" }}>{featured.category}</div>
                  <h3 className="font-serif font-semibold leading-[1.2] text-off-white mb-3.5" style={{ fontSize: "clamp(22px,3vw,36px)" }}>{featured.title}</h3>
                  <p className="font-body text-[17px] text-muted leading-[1.75] mb-5">{featured.excerpt}</p>
                  <div className="text-[12px] tracking-[0.06em]" style={{ color: "#5c574f" }}>
                    {format(new Date(featured.created_at), "d MMMM yyyy")} · {featured.read_time}
                  </div>
                </div>
              </Link>

              {/* Sidebar */}
              <div className="flex flex-col gap-px" style={{ background: "rgba(245,240,232,0.08)" }}>
                {rest.slice(0,3).map(p => (
                  <Link key={p.id} href={`/blog/${p.slug}`}
                    className="flex-1 p-5 transition-colors hover:border-yellow-700/30 block"
                    style={{ background: "var(--surface2,#181716)", borderColor: "rgba(245,240,232,0.08)", border: "1px solid rgba(245,240,232,0.08)" }}>
                    <div className="text-[10px] font-bold tracking-[0.16em] uppercase mb-1.5" style={{ color: "var(--gold)" }}>{p.category}</div>
                    <div className="font-serif text-[17px] font-semibold text-off-white leading-[1.3] mb-1.5">{p.title}</div>
                    <div className="text-[11px]" style={{ color: "#5c574f" }}>{format(new Date(p.created_at), "d MMM yyyy")} · {p.read_time}</div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
