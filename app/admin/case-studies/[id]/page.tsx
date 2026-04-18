import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import PostEditor from "@/components/admin/PostEditor";

export default async function EditCaseStudy({ params }: { params: { id: string } }) {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== process.env.ADMIN_PASSWORD) redirect("/admin");
  const { data } = await supabaseAdmin().from("case_studies").select("*").eq("id", params.id).single();
  if (!data) redirect("/admin/case-studies");
  return <PostEditor type="casestudy" initialData={data as Record<string, string | boolean | null>} />;
}
