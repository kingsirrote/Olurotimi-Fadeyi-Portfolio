import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PortfolioAdminClient from "./PortfolioAdminClient";

export default async function AdminPortfolioPage() {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== process.env.ADMIN_PASSWORD) redirect("/admin");

  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
  const { data } = await db.from("portfolio_items").select("*").order("sort_order", { ascending: true });

  return (
    <div className="px-8 py-10 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] uppercase mb-1" style={{ color: "var(--gold)" }}>Content</div>
          <h1 className="font-serif text-[36px] font-semibold" style={{ color: "#f5f0e8" }}>Portfolio Items</h1>
          <p className="text-[13px] mt-1" style={{ color: "#8a8278" }}>Drag to reorder. Toggle to show/hide on the site.</p>
        </div>
        <Link href="/admin/portfolio/new"
          className="px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase rounded-sm"
          style={{ background: "var(--gold)", color: "#0a0908" }}>
          + Add Item
        </Link>
      </div>
      <PortfolioAdminClient initialItems={(data || []) as PortfolioItem[]} />
    </div>
  );
}

export type PortfolioItem = {
  id: string; title: string; category: string;
  description: string | null; image_url: string | null;
  sort_order: number; published: boolean;
};
