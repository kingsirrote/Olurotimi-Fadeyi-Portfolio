import { supabaseAdmin } from "@/lib/supabase";
import { CaseStudy } from "@/types/database";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminCaseStudiesPage() {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== process.env.ADMIN_PASSWORD) redirect("/admin");

  const { data } = await supabaseAdmin()
    .from("case_studies")
    .select("*")
    .order("created_at", { ascending: false });

  const items = (data || []) as CaseStudy[];

  return (
    <div className="px-8 py-10 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-1" style={{ color: "var(--gold)" }}>Content</div>
          <h1 className="font-serif text-[36px] font-semibold" style={{ color: "#f5f0e8" }}>Case Studies</h1>
        </div>
        <Link href="/admin/case-studies/new"
          className="px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase rounded-sm"
          style={{ background: "var(--gold)", color: "#0a0908" }}>
          + New Case Study
        </Link>
      </div>

      <div className="border overflow-x-auto" style={{ borderColor: "rgba(245,240,232,0.08)" }}>
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b" style={{ background: "var(--surface,#111010)", borderColor: "rgba(245,240,232,0.08)" }}>
              {["Title", "Client", "Category", "Status", "Actions"].map(h => (
                <th key={h} className="px-5 py-3.5 text-left text-[10px] font-bold tracking-[0.16em] uppercase" style={{ color: "#8a8278" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map(cs => (
              <tr key={cs.id} className="border-b transition-colors" style={{ borderColor: "rgba(245,240,232,0.06)", background: "rgba(10,9,8,0.3)" }}>
                <td className="px-5 py-4">
                  <div className="text-[14px] font-medium" style={{ color: "#f5f0e8" }}>{cs.title}</div>
                  <div className="text-[12px] mt-0.5" style={{ color: "#5c574f" }}>/case-studies/{cs.slug}</div>
                </td>
                <td className="px-5 py-4 text-[13px]" style={{ color: "#8a8278" }}>{cs.client || "—"}</td>
                <td className="px-5 py-4 text-[13px]" style={{ color: "#8a8278" }}>{cs.category}</td>
                <td className="px-5 py-4">
                  <span className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded-sm ${cs.published ? "text-green-400 bg-green-400/10" : "text-yellow-400 bg-yellow-400/10"}`}>
                    {cs.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-4">
                    <Link href={`/admin/case-studies/${cs.id}`} className="text-[11px] font-bold tracking-[0.1em] uppercase transition-colors" style={{ color: "#5c574f" }}>Edit</Link>
                    <Link href={`/case-studies/${cs.slug}`} target="_blank" className="text-[11px] font-bold tracking-[0.1em] uppercase transition-colors" style={{ color: "#5c574f" }}>View ↗</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!items.length && (
          <div className="text-center py-16 font-serif text-xl font-light" style={{ color: "#8a8278" }}>
            No case studies yet.
          </div>
        )}
      </div>
    </div>
  );
}
