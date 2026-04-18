import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export const metadata = { title: "Admin — Olurotimi Fadeyi Portfolio" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const auth = cookieStore.get("admin_auth")?.value;
  const isAdmin = auth === process.env.ADMIN_PASSWORD;

  // Show login if not authenticated (but not on the login page itself)
  return (
    <div className="min-h-screen" style={{ background: "var(--black,#0a0908)" }}>
      {isAdmin && (
        <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-14 border-b"
          style={{ background: "rgba(10,9,8,0.95)", backdropFilter: "blur(18px)", borderColor: "rgba(245,240,232,0.08)" }}>
          <div className="flex items-center gap-6">
            <Link href="/admin" className="font-serif text-[18px] font-semibold" style={{ color: "var(--gold)" }}>Admin</Link>
            <div className="flex gap-4">
              {[["Dashboard","/admin"],["Blog","/admin/blog"],["Case Studies","/admin/case-studies"],["Portfolio","/admin/portfolio"]].map(([l,h])=>(
                <Link key={h} href={h} className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted hover:text-off-white transition-colors">{l}</Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" target="_blank" className="text-[11px] text-muted hover:text-gold transition-colors">View Site ↗</Link>
            <form action="/api/admin/logout" method="POST">
              <button type="submit" className="text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1.5 border rounded-sm text-muted hover:text-off-white transition-colors"
                style={{ borderColor: "rgba(245,240,232,0.08)" }}>Log Out</button>
            </form>
          </div>
        </div>
      )}
      <div className={isAdmin ? "pt-14" : ""}>{children}</div>
    </div>
  );
}
