"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";


// ─── Animated Atom Logo ───────────────────────────────────────
function AtomIcon() {
  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <div
        className="atom-ring-1 absolute rounded-full"
        style={{
          width: 36, height: 14,
          border: "2px solid var(--accent)",
        }}
      />
      <div
        className="atom-ring-2 absolute rounded-full"
        style={{
          width: 36, height: 14,
          border: "2px solid var(--accent)",
        }}
      />
      <div
        className="atom-ring-3 absolute rounded-full"
        style={{
          width: 36, height: 14,
          border: "2px solid var(--accent)",
        }}
      />
      {/* Nucleus */}
      <div
        className="relative z-10 w-2.5 h-2.5 rounded-full glow-accent"
        style={{ background: "var(--accent)" }}
      />
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-[6%] py-4 flex items-center justify-between"
        style={{
          background: scrolled ? "var(--nav-bg)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.12)" : "none",
          transition: "background 0.3s, backdrop-filter 0.3s, border-color 0.3s, box-shadow 0.3s",
        }}
      >
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3">
          <AtomIcon />
          <div className="leading-tight">
            <p
              className="text-sm font-bold font-bangla"
              style={{ color: "var(--text)" }}
            >
              {SITE_INFO.name}
            </p>
            <p
              className="text-[10px] tracking-[2px] uppercase font-mono"
              style={{ color: "var(--accent)" }}
            >
              Physics Learning Platform
            </p>
          </div>
        </Link>

        {/* ── Desktop Links + Toggle ── */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8 list-none">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-mono tracking-wide transition-colors duration-200"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--text)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--muted)")
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Sun/Moon toggle */}
          <ThemeToggle />

          <Link
            href="#contact"
            className="text-sm font-semibold text-white px-5 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, var(--secondary), var(--violet))",
              boxShadow: "0 8px 24px var(--glow)",
            }}
          >
            যোগাযোগ
          </Link>
        </div>

        {/* ── Mobile: toggle + hamburger ── */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 transition-colors"
            style={{ color: "var(--muted)" }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 backdrop-blur-xl"
          style={{ background: "rgba(6,4,15,0.7)" }}
          onClick={() => setMobileOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-72 p-8 pt-24 flex flex-col gap-6 transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{
            background: "var(--surface)",
            borderLeft: "1px solid var(--border)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-lg font-semibold font-bangla transition-colors"
              style={{ color: "var(--muted)" }}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 text-center font-semibold text-white px-5 py-3 rounded-xl font-bangla"
            style={{
              background: "linear-gradient(135deg, var(--secondary), var(--violet))",
            }}
          >
            যোগাযোগ করো
          </Link>

          <div
            className="mt-auto pt-6 flex gap-4"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <a
              href={SITE_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono transition-colors hover:text-blue-500"
              style={{ color: "var(--muted)" }}
            >
              Facebook ↗
            </a>
            <a
              href={SITE_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono transition-colors hover:text-red-500"
              style={{ color: "var(--muted)" }}
            >
              YouTube ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
