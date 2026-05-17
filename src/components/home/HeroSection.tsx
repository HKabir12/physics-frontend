"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SITE_INFO, HERO_STATS } from "@/lib/data";

// ─── Animated background orbs ────────────────────────────────
function HeroBg() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Grid */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
            linear-gradient(var(--grid-color) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)
          `,
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Orb 1 — top right */}
            <div
                className="absolute rounded-full animate-pulse"
                style={{
                    width: 600, height: 600,
                    top: -100, right: -100,
                    background: `radial-gradient(circle, var(--orb-1) 0%, transparent 70%)`,
                    filter: "blur(80px)",
                    animationDuration: "6s",
                }}
            />

            {/* Orb 2 — bottom left */}
            <div
                className="absolute rounded-full animate-pulse"
                style={{
                    width: 400, height: 400,
                    bottom: 0, left: "10%",
                    background: `radial-gradient(circle, var(--orb-2) 0%, transparent 70%)`,
                    filter: "blur(80px)",
                    animationDuration: "8s",
                    animationDelay: "2s",
                }}
            />

            {/* Orb 3 — center */}
            <div
                className="absolute rounded-full animate-pulse"
                style={{
                    width: 300, height: 300,
                    top: "30%", left: "40%",
                    background: `radial-gradient(circle, var(--orb-3) 0%, transparent 70%)`,
                    filter: "blur(80px)",
                    animationDuration: "7s",
                    animationDelay: "4s",
                }}
            />
        </div>
    );
}

// ─── Floating formula card ────────────────────────────────────
function FormulaCard() {
    return (
        <div
            className="glass-card rounded-2xl p-6 w-72 shadow-2xl"
            style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.35)" }}
        >
            {/* Formula */}
            <div
                className="rounded-xl p-5 mb-4 text-center font-mono text-3xl font-bold tracking-wide"
                style={{
                    background: "linear-gradient(135deg, rgba(59,47,204,0.15), rgba(109,40,217,0.15))",
                    border: "1px solid var(--border)",
                    color: "#A78BFA",
                }}
            >
                E = mc²
            </div>

            <p className="text-center text-xs mb-5" style={{ color: "var(--muted)" }}>
                Einstein&apos;s Mass-Energy Equivalence
            </p>

            {/* Divider */}
            <div style={{ height: 1, background: "var(--border)" }} />

            {/* Stats */}
            <div className="flex justify-between pt-4">
                {HERO_STATS.map((s) => (
                    <div key={s.label} className="text-center">
                        <p
                            className="text-xl font-bold font-mono"
                            style={{ color: "var(--accent)" }}
                        >
                            {s.num}
                        </p>
                        <p className="text-[11px] mt-0.5" style={{ color: "var(--muted)" }}>
                            {s.label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── Floating badge ───────────────────────────────────────────
function LiveBadge() {
    return (
        <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono tracking-widest uppercase mb-7"
            style={{
                background: "rgba(245,158,11,0.08)",
                border: "1px solid rgba(245,158,11,0.3)",
                color: "var(--accent)",
            }}
        >
            <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "var(--accent)" }}
            />
            {SITE_INFO.badge}
        </div>
    );
}

// ─── Hero Section ─────────────────────────────────────────────
export default function HeroSection() {
    // Simple entrance animation via ref + class toggle
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = contentRef.current;
        if (!el) return;
        el.style.opacity = "0";
        el.style.transform = "translateY(24px)";
        const raf = requestAnimationFrame(() => {
            el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        });
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center px-[6%] pt-28 pb-20 overflow-hidden"
        >
            <HeroBg />

            {/* ── Main content ── */}
            <div ref={contentRef} className="relative z-10 max-w-2xl">
                <LiveBadge />

                {/* Headline */}
                <h1
                    className="font-bangla font-bold leading-[1.1] mb-4"
                    style={{
                        fontSize: "clamp(44px, 6vw, 80px)",
                        color: "var(--text)",
                    }}
                >
                    ফিজিক্স শেখো
                    <br />
                    <span className="gradient-text">স্মার্টভাবে</span>
                </h1>

                {/* Tagline */}
                <p
                    className="font-bangla mb-4 font-medium leading-relaxed"
                    style={{
                        fontSize: "clamp(16px, 2vw, 22px)",
                        color: "var(--muted)",
                    }}
                >
                    <span style={{ color: "var(--accent)", fontWeight: 600 }}>
                        একাডেমিক ও অ্যাডমিশন ফিজিক্স
                    </span>{" "}
                    শেখার নির্ভরযোগ্য প্ল্যাটফর্ম
                </p>

                {/* Description */}
                <p
                    className="font-bangla text-base leading-[1.9] mb-10 max-w-lg"
                    style={{ color: "var(--muted)" }}
                >
                    HSC, ভর্তি পরীক্ষা ও প্রতিযোগিতামূলক পরীক্ষার শিক্ষার্থীদের জন্য
                    কনসেপ্টভিত্তিক, বাস্তবধর্মী ও স্মার্ট ফিজিক্স শিক্ষা।
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap gap-4">
                    {/* Primary */}
                    <Link
                        href="#offerings"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white font-bangla transition-all duration-300 hover:-translate-y-1"
                        style={{
                            background: "linear-gradient(135deg, var(--secondary), var(--violet))",
                            boxShadow: "0 8px 32px var(--glow)",
                        }}
                        onMouseEnter={(e) =>
                        (e.currentTarget.style.boxShadow =
                            "0 14px 40px rgba(109,40,217,0.6)")
                        }
                        onMouseLeave={(e) =>
                            (e.currentTarget.style.boxShadow = "0 8px 32px var(--glow)")
                        }
                    >
                        ক্লাস শুরু করো ⚡
                    </Link>

                    {/* Secondary */}
                    <a
                        href={SITE_INFO.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold font-bangla transition-all duration-300 hover:-translate-y-1"
                        style={{
                            background: "transparent",
                            border: "1px solid var(--border)",
                            color: "var(--text)",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.borderColor = "var(--border)";
                        }}
                    >
                        <svg
                            width="18" height="18" fill="currentColor" viewBox="0 0 24 24"
                            style={{ color: "#FF0000" }}
                        >
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                        ফ্রি ভিডিও দেখো
                    </a>
                </div>

                {/* Trust strip */}
                <div className="flex flex-wrap items-center gap-6 mt-10">
                    {[
                        { icon: "✅", text: "HSC ও ভর্তি পরীক্ষা" },
                        { icon: "📍", text: "পাবনা ও কুষ্টিয়া" },
                        { icon: "🎯", text: "Concept-based Teaching" },
                    ].map((item) => (
                        <div
                            key={item.text}
                            className="flex items-center gap-2 text-sm font-bangla"
                            style={{ color: "var(--muted)" }}
                        >
                            <span>{item.icon}</span>
                            <span>{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Floating formula card (desktop only) ── */}
            <div
                className="absolute right-[6%] top-1/2 -translate-y-1/2 z-10 hidden lg:block"
                style={{
                    animation: "float 4s ease-in-out infinite",
                }}
            >
                <FormulaCard />
            </div>

            {/* Float keyframe injected inline */}
            <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(-50%); }
          50%       { transform: translateY(calc(-50% - 12px)); }
        }
      `}</style>

            {/* Scroll indicator */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                style={{ color: "var(--muted)" }}
            >
                <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
                <div
                    className="w-px h-10 animate-pulse"
                    style={{ background: "linear-gradient(to bottom, var(--muted), transparent)" }}
                />
            </div>
        </section>
    );
}
