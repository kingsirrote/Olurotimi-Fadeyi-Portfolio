import { supabase } from "@/lib/supabase";
import Link from "next/link";

type RecentItem = {
  id: string;
  title: string;
  published: boolean;
  created_at: string;
  category: string;
  slug?: string;
};

export default async function AdminDashboard() {
  const [
    { count: postCount },
    { count: csCount },
    { count: pfCount },
    { data: recentPostsRaw },
    { data: recentCSRaw },
  ] = await Promise.all([
    supabase.from("blog_posts").select("*", { count: "exact", head: true }),
    supabase.from("case_studies").select("*", { count: "exact", head: true }),
    supabase.from("portfolio_items").select("*", { count: "exact", head: true }),
    supabase.from("blog_posts").select("id,title,published,created_at,category,slug").order("created_at", { ascending: false }).limit(5),
    supabase.from("case_studies").select("id,title,published,created_at,category,slug").order("created_at", { ascending: false }).limit(5),
  ]);

  const recentPosts = (recentPostsRaw || []) as RecentItem[];
  const recentCS = (recentCSRaw || []) as RecentItem[];

  const stats = [
    { label: "Blog Posts", value: postCount ?? 0, href: "/admin/blog" },
    { label: "Case Studies", value: csCount ?? 0, href: "/admin/case-studies" },
    { label: "Portfolio Items", value: pfCount ?? 0, href: "/admin/portfolio" },
  ];

  return (
    <div className="px-8 py-10 max-w-6xl mx-auto">
      <div className="mb-10">
        <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-2" style={{ color: "var(--gold)" }}>Welcome Back</div>
        <h1 className="font-serif text-[clamp(28px,4vw,48px)] font-semibold" style={{ color: "#f5f0e8" }}>Dashboard</h1>
        <p className="text-[14px] mt-1" style={{ color: "#8a8278" }}>Manage your portfolio content from here.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {stats.map(s => (
          <div key={s.label} className="border p-6" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
            <div className="font-serif text-[48px] font-semibold leading-none mb-2" style={{ color: "var(--gold)" }}>{s.value}</div>
            <div className="text-[13px] mb-5" style={{ color: "#8a8278" }}>{s.label}</div>
            <Link href={s.href}
              className="text-[11px] font-bold tracking-[0.13em] uppercase px-4 py-2 border rounded-sm inline-block transition-all hover:-translate-y-0.5"
              style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
              Manage →
            </Link>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent blog posts */}
        <ContentTable
          title="Recent Blog Posts"
          href="/admin/blog"
          items={recentPosts}
          baseUrl="/blog"
        />
        {/* Recent case studies */}
        <ContentTable
          title="Recent Case Studies"
          href="/admin/case-studies"
          items={recentCS}
          baseUrl="/case-studies"
        />
      </div>

      {/* Quick actions */}
      <div className="mt-8 border p-6" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-5" style={{ color: "var(--gold)" }}>Quick Actions</div>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "+ New Blog Post", href: "/admin/blog/new" },
            { label: "+ New Case Study", href: "/admin/case-studies/new" },
            { label: "View Live Site ↗", href: "/" },
          ].map(a => (
            <Link key={a.label} href={a.href}
              className="px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase border rounded-sm transition-all hover:-translate-y-0.5"
              style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>
              {a.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContentTable({ title, href, items, baseUrl }: { title: string; href: string; items: RecentItem[]; baseUrl: string }) {
  return (
    <div className="border" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
      <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
        <div className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: "var(--gold)" }}>{title}</div>
        <Link href={href} className="text-[11px] transition-colors" style={{ color: "#8a8278" }}>View All →</Link>
      </div>
      <div>
        {items.length === 0 && (
          <div className="px-6 py-8 text-center text-[13px]" style={{ color: "#8a8278" }}>Nothing here yet.</div>
        )}
        {items.map(p => (
          <div key={p.id} className="px-6 py-4 flex items-center justify-between gap-4 border-b last:border-0" style={{ borderColor: "rgba(245,240,232,0.06)" }}>
            <div className="min-w-0">
              <div className="text-[14px] font-medium truncate" style={{ color: "#f5f0e8" }}>{p.title}</div>
              <div className="text-[11px] mt-0.5" style={{ color: "#8a8278" }}>{p.category}</div>
            </div>
            <span className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-0.5 rounded-sm flex-shrink-0 ${p.published ? "text-green-400 bg-green-400/10" : "text-yellow-400 bg-yellow-400/10"}`}>
              {p.published ? "Live" : "Draft"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
