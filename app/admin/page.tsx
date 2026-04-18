import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const auth = cookieStore.get("admin_auth")?.value;
  const isAdmin = auth === process.env.ADMIN_PASSWORD;

  if (!isAdmin) return <AdminLogin />;
  return <AdminDashboard />;
}
