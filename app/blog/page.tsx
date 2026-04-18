import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { format } from "date-fns";
import { BlogPost } from "@/types/database";

export const revalidate = 60;

export const metadata = {
  title: "Blog — Olurotimi Fadeyi",
  description: "Thoughts on design, brand strategy, motion, leadership, and the Nigerian creative industry.",
};

const categories = ["All","Design","Brand Strategy","Motion","Leadership","Community","Nigeria Creative","Career"];

export default async function BlogPage({ searchParams }: { searchParams: { cat?: string } }) {
  const cat = searchParams.cat || "All";
  let query = supabase.from("blog_posts").select("*").eq("published", true).order("created_at", { ascending: false });
  if (cat !== "All") query = query.eq("category", cat);
  const { data: posts } = await query;

  const [featured, ...rest] = (posts || []) as BlogPost[];

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Header */}
      <div className="px-[5vw] py-20 border-b" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="section-tag">Thoughts &amp; Insights</div>
          <h1 className="font-serif text-[clamp(40px,8vw,100px)] font-semibold leading-[0.95] text-off-white">
            The <em className="italic" style={{ color: "var(--gold-light)" }}>Blog</em>
          </h1>
          <p className="font-body text-[18px] text-muted mt-5 max-w-lg leading-relaxed">
            Design, strategy, motion, leadership, and what's happening in Nigeria's creative industry — in my own words.
          </p>
        </div>
      </div>

      {/* Category filter */}
      <div className="px-[5vw] py-6 border-b sticky top-16 z-20" style={{ background: "rgba(10,9,8,0.92)", backdropFilter: "blur(18px)", borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="max-w-6xl mx-auto flex gap-2 flex-wrap">
          {categories.map(c => (
            <Link key={c} href={c === "All" ? "/blog" : `/blog?cat=${encodeURIComponent(c)}`}
              className="px-4 py-1.5 text-[11px] font-bold tracking-[0.13em] uppercase rounded-sm border transition-all"
              style={cat === c
                ? { background: "var(--gold)", borderColor: "var(--gold)", color: "#0a0908" }
                : { background: "transparent", borderColor: "rgba(245,240,232,0.08)", color: "#8a8278" }}>
              {c}
            </Link>
          ))}
        </div>
      </div>

      <div className="px-[5vw] py-14 max-w-6xl mx-auto">
        {!posts?.length ? (
          <div className="text-center py-24 text-muted">
            <div className="text-5xl mb-4 opacity-20">✍</div>
            <p className="font-serif text-2xl font-light">No posts in this category yet.</p>
          </div>
        ) : (
          <>
            {/* Featured */}
            {featured && cat === "All" && (
              <Link href={`/blog/${featured.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border mb-6 overflow-hidden transition-all hover:border-yellow-700/30 block"
                style={{ borderColor: "rgba(245,240,232,0.08)", background: "var(--surface,#111010)" }}>
                <div className="aspect-video lg:aspect-auto overflow-hidden relative" style={{ background: "#181716" }}>
                  {featured.cover_image_url
                    ? <img src={featured.cover_image_url} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                    : <div className="w-full h-full flex items-center justify-center font-serif text-[80px] font-light" style={{ color: "var(--gold)", opacity: 0.1 }}>✍</div>
                  }
                  <span className="absolute top-4 left-4 text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm" style={{ background: "var(--gold)", color: "#0a0908" }}>Featured</span>
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: "var(--gold)" }}>{featured.category}</div>
                  <h2 className="font-serif text-[clamp(22px,3vw,38px)] font-semibold leading-[1.15] text-off-white mb-4">{featured.title}</h2>
                  <p className="font-body text-[17px] text-muted leading-[1.75] mb-6">{featured.excerpt}</p>
                  <div className="text-[12px] tracking-wide" style={{ color: "#5c574f" }}>
                    {format(new Date(featured.created_at), "d MMMM yyyy")} · {featured.read_time}
                  </div>
                </div>
              </Link>
            )}

            {/* Rest of posts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px border" style={{ background: "rgba(245,240,232,0.08)", borderColor: "rgba(245,240,232,0.08)" }}>
              {(cat === "All" ? rest : posts as BlogPost[]).map(post => (
                <Link key={post.id} href={`/blog/${post.slug}`}
                  className="group block p-7 transition-colors hover:bg-surface"
                  style={{ background: "var(--surface,#111010)" }}>
                  {post.cover_image_url && (
                    <div className="aspect-video overflow-hidden mb-5" style={{ background: "#181716" }}>
                      <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                    </div>
                  )}
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--gold)" }}>{post.category}</div>
                  <h3 className="font-serif text-[20px] font-semibold text-off-white leading-[1.25] mb-2.5">{post.title}</h3>
                  <p className="text-[13.5px] text-muted leading-[1.7] mb-4">{post.excerpt}</p>
                  <div className="text-[11px]" style={{ color: "#5c574f" }}>
                    {format(new Date(post.created_at), "d MMM yyyy")} · {post.read_time}
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
