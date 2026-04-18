import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 bg-black text-center">
      <div className="font-serif text-[120px] font-semibold leading-none" style={{ color: "var(--gold)", opacity: 0.15 }}>404</div>
      <h1 className="font-serif text-[36px] font-semibold text-off-white -mt-4 mb-4">Page Not Found</h1>
      <p className="font-body text-[17px] text-muted max-w-md leading-relaxed mb-8">This page doesn't exist — but there's plenty of intentional design work waiting for you.</p>
      <div className="flex gap-3">
        <Link href="/" className="px-6 py-3 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm transition-colors" style={{ background: "var(--gold)", color: "#0a0908" }}>Go Home</Link>
        <Link href="/portfolio" className="px-6 py-3 text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm border transition-all" style={{ borderColor: "var(--border-gold)", color: "var(--gold)" }}>View Work</Link>
      </div>
    </div>
  );
}
