import { supabaseAdmin } from "@/lib/supabase";
import { BlogPost } from "@/types/database";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { format } from "date-fns";

export default async function AdminBlogPage() {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== process.env.ADMIN_PASSWORD) redirect("/admin");

  const { data } = await supabaseAdmin()
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });

  const posts = (data || []) as BlogPost[];

  return (
    <div className="px-8 py-10 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-1" style={{ color: "var(--gold)" }}>Content</div>
          <h1 className="font-serif text-[36px] font-semibold text-off-white">Blog Posts</h1>
        </div>
        <Link href="/admin/blog/new"
          className="px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase rounded-sm transition-colors"
          style={{ background: "var(--gold)", color: "#0a0908" }}>
          + Write New Post
        </Link>
      </div>

      <div className="border overflow-x-auto" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
              {["Title", "Category", "Status", "Date", "Actions"].map(h => (
                <th key={h} className="px-5 py-3.5 text-left text-[10px] font-bold tracking-[0.16em] uppercase" style={{ color: "#8a8278" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-b transition-colors" style={{ borderColor: "rgba(245,240,232,0.06)", background: "rgba(10,9,8,0.3)" }}>
                <td className="px-5 py-4">
                  <div className="text-[14px] font-medium" style={{ color: "#f5f0e8" }}>{p.title}</div>
                  <div className="text-[12px] mt-0.5" style={{ color: "#5c574f" }}>/blog/{p.slug}</div>
                </td>
                <td className="px-5 py-4 text-[13px]" style={{ color: "#8a8278" }}>{p.category}</td>
                <td className="px-5 py-4">
                  <span className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded-sm ${p.published ? "text-green-400 bg-green-400/10" : "text-yellow-400 bg-yellow-400/10"}`}>
                    {p.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-5 py-4 text-[13px]" style={{ color: "#8a8278" }}>
                  {format(new Date(p.created_at), "d MMM yyyy")}
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-4">
                    <Link href={`/admin/blog/${p.id}`} className="text-[11px] font-bold tracking-[0.1em] uppercase transition-colors hover:text-gold" style={{ color: "#5c574f" }}>Edit</Link>
                    <Link href={`/blog/${p.slug}`} target="_blank" className="text-[11px] font-bold tracking-[0.1em] uppercase transition-colors hover:text-gold" style={{ color: "#5c574f" }}>View ↗</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!posts.length && (
          <div className="text-center py-16" style={{ color: "#8a8278" }}>
            <p className="font-serif text-xl font-light">No posts yet. Write your first one.</p>
          </div>
        )}
      </div>
    </div>
  );
}
