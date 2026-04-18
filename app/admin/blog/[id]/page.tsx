import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import PostEditor from "@/components/admin/PostEditor";

export default async function EditBlogPost({ params }: { params: { id: string } }) {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== process.env.ADMIN_PASSWORD) redirect("/admin");
  const { data } = await supabaseAdmin().from("blog_posts").select("*").eq("id", params.id).single();
  if (!data) redirect("/admin/blog");
  return <PostEditor type="blog" initialData={data as Record<string, string | boolean | null>} />;
}
