"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/#about", label: "About" },
  { href: "/#gdh", label: "GDH" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5vw] h-16 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(10,9,8,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(245,240,232,0.07)" : "1px solid transparent",
        }}>
        <Link href="/" className="font-serif text-[22px] font-semibold tracking-tight"
          style={{ color: "#f5f0e8" }}>
          OF<span style={{ color: "var(--gold)" }}>.</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className="text-[11px] font-bold tracking-[0.16em] uppercase transition-colors hover:text-off-white"
              style={{ color: "#8a8278" }}>
              {l.label}
            </Link>
          ))}
          <Link href="/#contact"
            className="text-[11px] font-bold tracking-[0.16em] uppercase px-5 py-2.5 rounded-sm border transition-all hover:-translate-y-0.5 gold-pulse"
            style={{ borderColor: "rgba(196,154,60,0.35)", color: "var(--gold)" }}>
            Hire Me
          </Link>
        </div>

        {/* Hamburger */}
        <button className="md:hidden flex flex-col gap-[5px] p-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className="block w-6 h-[1.5px] transition-transform duration-300 origin-center"
            style={{ background: "#f5f0e8", transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none" }}/>
          <span className="block w-6 h-[1.5px] transition-opacity duration-300"
            style={{ background: "#f5f0e8", opacity: menuOpen ? 0 : 1 }}/>
          <span className="block w-6 h-[1.5px] transition-transform duration-300 origin-center"
            style={{ background: "#f5f0e8", transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none" }}/>
        </button>
      </nav>

      {/* Mobile menu */}
      <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 transition-all duration-300"
        style={{ background: "#0a0908", opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "all" : "none" }}>
        {links.map(l => (
          <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
            className="font-serif text-[36px] font-semibold transition-colors hover:text-off-white"
            style={{ color: "#8a8278" }}>
            {l.label}
          </Link>
        ))}
        <Link href="/#contact" onClick={() => setMenuOpen(false)}
          className="font-serif text-[36px] font-semibold"
          style={{ color: "var(--gold)" }}>
          Contact
        </Link>
      </div>
    </>
  );
}
