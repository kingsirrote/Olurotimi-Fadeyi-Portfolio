import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PostEditor from "@/components/admin/PostEditor";

export default async function NewCaseStudy() {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== process.env.ADMIN_PASSWORD) redirect("/admin");
  return <PostEditor type="casestudy" />;
}
