import { supabase } from "@/lib/supabase";
import { BlogPost } from "@/types/database";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import Link from "next/link";

export const revalidate = 60;

export async function generateStaticParams() {
  const { data } = await supabase.from("blog_posts").select("slug").eq("published", true);
  return ((data || []) as { slug: string }[]).map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { data } = await supabase.from("blog_posts").select("title,excerpt").eq("slug", params.slug).single();
  const post = data as { title: string; excerpt: string | null } | null;
  if (!post) return {};
  return { title: `${post.title} — Olurotimi Fadeyi`, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { data } = await supabase.from("blog_posts").select("*").eq("slug", params.slug).eq("published", true).single();
  const post = data as BlogPost | null;
  if (!post) notFound();

  const { data: relatedRaw } = await supabase
    .from("blog_posts")
    .select("id,title,slug,category,created_at,read_time")
    .eq("published", true)
    .eq("category", post.category)
    .neq("slug", params.slug)
    .limit(3);

  type RelatedPost = { id: string; title: string; slug: string; category: string; created_at: string; read_time: string };
  const related = (relatedRaw || []) as RelatedPost[];

  return (
    <article className="min-h-screen pt-16" style={{ background: "var(--black,#0a0908)" }}>
      {post.cover_image_url && (
        <div className="w-full aspect-[16/6] overflow-hidden" style={{ background: "#181716" }}>
          <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover"/>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-[5vw] py-14">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] mb-8 tracking-wide" style={{ color: "#8a8278" }}>
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-gold transition-colors">Blog</Link>
          <span>/</span>
          <span style={{ color: "var(--gold)" }}>{post.category}</span>
        </div>

        <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "var(--gold)" }}>{post.category}</div>
        <h1 className="font-serif text-[clamp(30px,5vw,60px)] font-semibold leading-[1.1] mb-6" style={{ color: "#f5f0e8" }}>{post.title}</h1>

        <div className="flex items-center gap-4 text-[12px] pb-8 border-b flex-wrap" style={{ color: "#5c574f", borderColor: "rgba(245,240,232,0.08)" }}>
          <span>By Olurotimi Fadeyi</span>
          <span>·</span>
          <span>{format(new Date(post.created_at), "d MMMM yyyy")}</span>
          <span>·</span>
          <span>{post.read_time}</span>
          <span className="text-[10px] font-bold tracking-[0.14em] uppercase px-2 py-0.5 rounded-sm" style={{ background: "rgba(196,154,60,0.12)", color: "var(--gold)" }}>{post.category}</span>
        </div>

        <div className="prose-of mt-10">
          {post.content?.split('\n').map((para, i) =>
            para.trim() ? <p key={i}>{para}</p> : <br key={i}/>
          )}
        </div>

        {/* Author card */}
        <div className="mt-14 p-7 border flex gap-5 items-start" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
          <div className="w-14 h-14 min-w-[56px] rounded-sm flex items-center justify-center font-serif text-xl font-semibold" style={{ background: "rgba(196,154,60,0.12)", color: "var(--gold)" }}>OF</div>
          <div>
            <div className="font-semibold mb-0.5" style={{ color: "#f5f0e8" }}>Olurotimi Fadeyi</div>
            <div className="text-[12px] mb-2" style={{ color: "#8a8278" }}>Creative Director · Brand Strategist · GDH Founder · Lagos, Nigeria</div>
            <p className="text-[13px] leading-relaxed" style={{ color: "#8a8278" }}>12+ years crafting visual systems and brand campaigns that convert, resonate, and endure. Founder of GDH — Nigeria's most active creative community for design professionals.</p>
          </div>
        </div>

        <div className="mt-10">
          <Link href="/blog"
            className="text-[11px] font-bold tracking-[0.16em] uppercase px-5 py-2.5 border rounded-sm transition-all hover:-translate-y-0.5 inline-block"
            style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
            ← Back to Blog
          </Link>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="border-t px-[5vw] py-14" style={{ borderColor: "rgba(245,240,232,0.08)", background: "var(--surface,#111010)" }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-6" style={{ color: "var(--gold)" }}>More from {post.category}</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map(r => (
                <Link key={r.id} href={`/blog/${r.slug}`}
                  className="p-5 border block transition-all hover:border-yellow-700/30 hover:-translate-y-0.5"
                  style={{ background: "#0a0908", borderColor: "rgba(245,240,232,0.08)" }}>
                  <div className="text-[10px] font-bold tracking-[0.16em] uppercase mb-1.5" style={{ color: "var(--gold)" }}>{r.category}</div>
                  <div className="font-serif text-[17px] font-semibold leading-[1.3] mb-1.5" style={{ color: "#f5f0e8" }}>{r.title}</div>
                  <div className="text-[11px]" style={{ color: "#5c574f" }}>
                    {format(new Date(r.created_at), "d MMM yyyy")} · {r.read_time}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
